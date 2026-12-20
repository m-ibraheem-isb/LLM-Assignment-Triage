const form = document.getElementById("planForm");
const assignments = document.getElementById("assignments");
const hours = document.getElementById("hours");
const today = document.getElementById("today");
const accessCode = document.getElementById("accessCode");
const generateButton = document.getElementById("generateButton");
const exampleButton = document.getElementById("exampleButton");
const copyButton = document.getElementById("copyButton");
const status = document.getElementById("status");
const result = document.getElementById("result");

// Use the student's local date, not the server's time zone.
const date = new Date();
const year = date.getFullYear();
const month = String(date.getMonth() + 1).padStart(2, "0");
const day = String(date.getDate()).padStart(2, "0");
today.value = year + "-" + month + "-" + day;

function showStatus(message, isError = false) {
    status.textContent = message;
    status.classList.toggle("error", isError);
}

// Send form data to our backend. The API key never enters the browser.
form.addEventListener("submit", async function (event) {
    event.preventDefault();
    generateButton.disabled = true;
    exampleButton.disabled = true;
    copyButton.disabled = true;
    showStatus("Generating your plan...");
    result.textContent = "Please wait for the AI response.";

    try {
        const response = await fetch("/api/plan", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                assignments: assignments.value.trim(),
                hours: Number(hours.value),
                today: today.value,
                accessCode: accessCode.value
            })
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || "Could not generate a plan.");
        }
        // textContent displays model output as text, not executable HTML.
        result.textContent = data.plan;
        showStatus("AI-generated plan ready.");
        copyButton.disabled = false;
    } catch (error) {
        showStatus(error.message, true);
        result.textContent = "No plan was generated. Check the settings and try again.";
    } finally {
        generateButton.disabled = false;
        exampleButton.disabled = false;
    }
});

// A fixed example lets visitors preview the interface without spending API credits.
exampleButton.addEventListener("click", function () {
    assignments.value = "Data Structures assignment, due tomorrow, 2 hours, 10 marks\nCalculus quiz, due in 3 days, 3 hours\nAI lab report, due in 6 days, 4 hours";
    hours.value = 3;
    result.textContent = "PRIORITY ORDER\n1. High: Data Structures assignment. Due tomorrow; finish it first.\n2. Medium: Calculus quiz. Begin revision today.\n3. Low: AI lab report. Due later; schedule it after urgent work.\n\nTODAY'S PLAN (3 hours)\n• 2 hours: Complete and check the Data Structures assignment.\n• 1 hour: Revise Calculus concepts and solve practice questions.\n\nNEXT STEPS\n• Tomorrow: Finish the remaining 2 hours of Calculus revision.\n• Later: Reserve 4 hours for the AI lab report before its deadline.\n\nCHECK\nConfirm your deadlines and adjust estimates if the work takes longer.";
    showStatus("Example only. This plan is not an AI response.");
    copyButton.disabled = false;
});

copyButton.addEventListener("click", async function () {
    try {
        await navigator.clipboard.writeText(result.textContent);
        showStatus("Plan copied.");
    } catch (error) {
        showStatus("Clipboard unavailable. Select the plan text and copy it manually.", true);
    }
});
