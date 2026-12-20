const { test } = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const { createServer } = require("../server");

// A local mock provider tests the HTTP integration without a real API key.
async function start(server, t) {
    await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
    t.after(() => new Promise(resolve => server.close(resolve)));
    return "http://127.0.0.1:" + server.address().port;
}

const validInput = {
    assignments: "Calculus quiz, due tomorrow, 2 hours",
    hours: 2,
    today: "2026-12-20"
};

function post(url, data) {
    return fetch(url + "/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
}

test("serves the frontend but not secret or source files", async function (t) {
    const url = await start(createServer({}), t);
    const page = await fetch(url);
    assert.equal(page.status, 200);
    assert.match(await page.text(), /Student Assignment Triage/);
    assert.equal((await fetch(url + "/script.js")).status, 200);
    assert.equal((await fetch(url + "/style.css")).status, 200);
    assert.equal((await fetch(url + "/.env")).status, 404);
    assert.equal((await fetch(url + "/server.js")).status, 404);
});

test("rejects invalid input and reports missing API configuration", async function (t) {
    const url = await start(createServer({}), t);
    assert.equal((await post(url, { ...validInput, assignments: " " })).status, 400);
    assert.equal((await post(url, { ...validInput, hours: 30 })).status, 400);
    assert.equal((await post(url, { ...validInput, today: "2026-02-30" })).status, 400);
    assert.equal((await post(url, validInput)).status, 503);
    const malformed = await fetch(url + "/api/plan", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: "{"
    });
    assert.equal(malformed.status, 400);
});

test("calls the mock LLM, checks access code and limits requests", async function (t) {
    let captured;
    const mock = http.createServer(async function (req, res) {
        let body = "";
        for await (const chunk of req) body += chunk;
        captured = { path: req.url, key: req.headers["api-key"], body: JSON.parse(body) };
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ choices: [{ message: { content: "PRIORITY ORDER\n1. Calculus quiz." }, finish_reason: "stop" }] }));
    });
    const mockUrl = await start(mock, t);
    const url = await start(createServer({
        DEEPSEEK_ENDPOINT: mockUrl + "/openai/v1/",
        DEEPSEEK_API_KEY: "fake-test-key",
        MODEL_NAME: "test-model",
        ACCESS_CODE: "test-code",
        MAX_REQUESTS_PER_HOUR: "1"
    }), t);
    assert.equal((await post(url, validInput)).status, 403);
    const answer = await post(url, { ...validInput, accessCode: "test-code" });
    assert.equal(answer.status, 200);
    assert.match((await answer.json()).plan, /Calculus quiz/);
    assert.equal(captured.path, "/openai/v1/chat/completions");
    assert.equal(captured.key, "fake-test-key");
    assert.equal(captured.body.model, "test-model");
    assert.equal(captured.body.messages[0].role, "system");
    assert.deepEqual(JSON.parse(captured.body.messages[1].content), {
        today: validInput.today, availableHoursToday: validInput.hours, assignments: validInput.assignments
    });
    assert.equal((await post(url, { ...validInput, accessCode: "test-code" })).status, 429);
});

test("handles upstream rate limits and incomplete replies", async function (t) {
    let calls = 0;
    const mock = http.createServer(function (req, res) {
        calls++;
        res.setHeader("Content-Type", "application/json");
        if (calls === 1) {
            res.statusCode = 429;
            res.end(JSON.stringify({ error: "upstream details" }));
        } else {
            res.end(JSON.stringify({ choices: [{ message: { content: "Partial" }, finish_reason: "length" }] }));
        }
    });
    const mockUrl = await start(mock, t);
    const url = await start(createServer({ DEEPSEEK_ENDPOINT: mockUrl, DEEPSEEK_API_KEY: "fake-key" }), t);
    assert.equal((await post(url, validInput)).status, 429);
    assert.equal((await post(url, validInput)).status, 502);
});
