<div align="center">

# LLM Assignment Triage

**Intelligent academic task prioritization and study planning using Large Language Models.**

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![LLM](https://img.shields.io/badge/LLM-Large_Language_Models-8A2BE2?style=for-the-badge)
![AI](https://img.shields.io/badge/AI-Generative_AI-blue?style=for-the-badge)
![API](https://img.shields.io/badge/API-Integration-orange?style=for-the-badge)
![Render](https://img.shields.io/badge/Render-Deployment-46E3B7?style=for-the-badge&logo=render&logoColor=black)

</div>

---

## Overview

LLM Assignment Triage is a lightweight AI-powered web application designed to help students manage academic workloads, prioritize assignments, and generate actionable study plans.

The application leverages Large Language Models (LLMs) to interpret academic tasks and transform them into organized, practical recommendations.

Rather than relying solely on conventional task lists, the system uses natural language processing to assist students in deciding what to work on and how to approach their academic responsibilities.

The project explores the practical integration of generative AI into everyday productivity applications through JavaScript and LLM APIs.

---

## Motivation

Students frequently manage multiple assignments, examinations, projects, and deadlines simultaneously. Traditional task management tools help organize responsibilities but often leave the prioritization and planning decisions entirely to the user.

This project explores how Large Language Models can assist with academic decision-making by transforming unstructured assignment information into meaningful priorities and actionable study plans.

The objective is not to complete academic work on behalf of students, but to help them approach their workload more effectively.

---

## Core Features

- LLM-powered academic task analysis.
- Natural language-based assignment input.
- Intelligent assignment prioritization.
- Academic workload organization.
- Actionable study plan generation.
- Context-aware planning recommendations.
- Lightweight web-based interface.
- Integration with external LLM APIs.

---

## Conceptual System Architecture

The application follows an LLM-assisted processing workflow in which academic information is collected, provided to a language model, and transformed into useful planning recommendations.

```mermaid
flowchart TD
    A[Student] --> B[Web Interface]
    B --> C[Assignment Information]
    C --> D[Prompt Construction]
    D --> E[LLM API]
    E --> F[Task Analysis]
    F --> G[Prioritization]
    G --> H[Study Plan Generation]
    H --> I[Generated Recommendations]
    I --> B
```

### User Interface

Provides an interaction layer through which students can submit academic tasks and view generated recommendations.

### Prompt Construction

Transforms assignment information into instructions that guide the language model toward academic task analysis and study planning.

### LLM Integration

Uses an external Large Language Model API to process natural language input and generate context-aware recommendations.

### Response Presentation

Presents generated priorities and study plans in a form that students can use to organize their academic responsibilities.

---

## How It Works

1. The student provides information about academic assignments.
2. The application prepares the input for the language model.
3. The LLM analyzes the provided academic context.
4. Assignments are organized according to relevant priorities.
5. The model generates actionable study recommendations.
6. The student reviews the generated plan and decides how to proceed.

---

## Technical Concepts

### 1. Large Language Models

Large Language Models provide the natural language understanding and generation capabilities behind the application.

They allow academic information to be processed without requiring every assignment to follow a rigid predefined format.

### 2. Prompt Engineering

Prompt engineering guides the language model toward relevant, structured, and actionable responses.

For academic planning, useful prompt considerations include:

- Assignment deadlines.
- Task complexity.
- Estimated workload.
- Academic importance.
- Available study time.
- Dependencies between tasks.

These factors provide a foundation for generating more relevant recommendations.

### 3. Task Prioritization

The application explores LLM-assisted prioritization rather than relying exclusively on conventional deadline-based sorting.

A useful academic prioritization framework considers:

| Factor | Purpose |
|---|---|
| Urgency | Identifies approaching deadlines |
| Importance | Considers academic significance |
| Complexity | Accounts for task difficulty |
| Workload | Estimates the effort required |
| Dependencies | Identifies tasks that affect other tasks |
| Available time | Supports realistic planning |

### 4. API Integration

The application communicates with an external LLM API to submit academic context and receive generated recommendations.

This approach separates application logic from language model inference, allowing the project to use pretrained language models without training a model from scratch.

---

## Illustrative Use Case

### Example Input

A student has the following academic responsibilities:

| Assignment | Deadline | Estimated Effort |
|---|---|---|
| Data Structures Assignment | Tomorrow | 3 hours |
| Linear Algebra Worksheet | In 3 days | 2 hours |
| Programming for AI Project | In 5 days | 8 hours |
| Computer Organization Quiz | In 2 days | 2 hours |

### Example Recommendation

| Priority | Task | Suggested Action |
|---|---|---|
| High | Data Structures Assignment | Complete before tomorrow's deadline |
| High | Computer Organization Quiz | Allocate a focused revision session |
| Medium | Programming for AI Project | Begin early due to the larger workload |
| Medium | Linear Algebra Worksheet | Schedule after immediate deadlines |

### Example Study Plan

| Time | Activity |
|---|---|
| 09:00 - 10:30 | Data Structures Assignment |
| 10:45 - 12:15 | Complete Data Structures Assignment |
| 13:00 - 14:00 | Computer Organization Revision |
| 14:15 - 15:15 | Programming for AI Project |

This example illustrates the type of academic planning the application is intended to support. Actual recommendations depend on the information provided and the language model's response.

---

## Technologies Used

| Technology | Application |
|---|---|
| JavaScript | Application development |
| Large Language Models | Natural language analysis and generation |
| LLM API | External model integration |
| Prompt Engineering | Guiding model responses |
| Generative AI | Academic recommendation generation |
| Render | Web application deployment platform |

---

## Getting Started

Clone the repository:

```bash
git clone https://github.com/m-ibraheem-isb/LLM-Assignment-Triage.git
```

Navigate to the project directory:

```bash
cd LLM-Assignment-Triage
```

The application requires access to an LLM API.

Provider-specific configuration, dependency installation, environment variables, and application startup instructions will be documented alongside the source code.

API credentials should be stored securely and must not be committed to the public repository.

---

## Deployment

The project is intended to support deployment through Render.

Deployment configuration depends on the application's runtime, dependencies, and LLM API provider.

A public application link and complete deployment instructions can be added once the deployment is available.

---

## Engineering Considerations

Developing reliable LLM-powered applications involves several important considerations:

- Designing effective and consistent prompts.
- Handling incomplete or ambiguous user input.
- Managing external API requests and responses.
- Protecting API credentials.
- Handling API failures and rate limits.
- Reducing irrelevant or inconsistent model responses.
- Presenting generated recommendations clearly.

These considerations are particularly important when integrating generative AI into practical applications.

---

## Limitations

- Recommendations depend on the quality of the provided information.
- LLM-generated responses may contain inaccurate assumptions.
- External API availability may affect application functionality.
- Generated priorities should be reviewed by the student.
- The application assists with planning rather than completing academic work.

---

## Potential Applications

- Academic workload management.
- Personalized study planning.
- AI-assisted productivity tools.
- Intelligent task management systems.
- Educational support applications.
- Natural language-based planning assistants.

---

## Future Scope

- Personalized planning based on student preferences.
- Calendar integration and deadline synchronization.
- Dynamic study plan adjustments.
- Progress tracking and task completion monitoring.
- Structured LLM output validation.
- Support for multiple language model providers.
- Retrieval-Augmented Generation (RAG) for course-specific context.
- Evaluation of LLM-generated prioritization strategies.
- Intelligent academic planning agents.

---

## Research and Learning Objectives

This project serves as a practical exploration of:

- Large Language Model integration.
- Prompt engineering.
- Generative AI application development.
- Natural language-based decision support.
- Human-AI interaction.
- API-driven software architecture.

The broader objective is to understand how pretrained language models can be integrated into practical systems that assist users with everyday decision-making.

---

## Project Status

The repository is currently being prepared for source code publication and complete technical documentation.

---

## Author

**Muhammad Ibrahim Raja**

BS Artificial Intelligence  
FAST-NUCES Islamabad

[![GitHub](https://img.shields.io/badge/GitHub-m--ibraheem--isb-181717?style=for-the-badge&logo=github)](https://github.com/m-ibraheem-isb)

---

<div align="center">

**LLM Assignment Triage — Turning Academic Workloads into Actionable Plans.**

</div>
