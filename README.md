# ApertureNote: AI-Powered Project Architect

ApertureNote is an advanced, multi-tier AI application designed to revolutionize project management by acting as a "second brain." It leverages a dual-server architecture to transform high-level goals into structured, actionable roadmaps.

By utilizing **Retrieval-Augmented Generation (RAG)**, the system maintains a "semantic memory" of user notes, allowing for context-aware decision support and autonomous task generation.

![ApertureNote project board: an AI-generated roadmap with To do, In progress and Done columns](docs/board.png)

## 🚀 Technical Infrastructure

The project is built on a modern, scalable stack designed for language-specific optimization:

* **Frontend Interface**: React.js 19 (TypeScript), Tailwind CSS 4, and dnd-kit for drag-and-drop.
* **Orchestration Backend**: Node.js (TypeScript), Express 5, JWT for authentication, and Prisma ORM 7.
* **AI Microservice**: Python 3.11+, FastAPI, Pydantic for strict JSON schema enforcement, and Groq (LLM) and Jina (embeddings) integration.
* **Persistent Storage**: PostgreSQL with the **pgvector** extension for geometric similarity search.
* **DevOps**: Fully containerized using Docker and Docker Compose.

## 🏗️ Architecture Overview

ApertureNote separates concerns across three primary services to ensure security and performance:

1.  **The Window (`apps/web`)**: A React-based frontend that handles visual rendering and complex user interactions like the Kanban UI.
2.  **The Orchestrator (`apps/server`)**: A Node.js manager that controls authentication, database access, and proxies complex AI requests to the microservice.
3.  **The Brain (`apps/agent`)**: A specialized Python service focused purely on AI prompts, vector processing, and agentic reasoning.

## ✅ Project Status & Accomplishments

This project follows a 4-phase implementation roadmap to build a fully autonomous project management architect.

### 🟢 Completed
* **Multi-Service Foundation (Phase 1)**: Established the core "Central Nervous System" with a Node.js orchestrator and a specialized Python AI agent.
* **Database Infrastructure**: Designed a relational schema using Prisma 7 and PostgreSQL, including `pgvector` for semantic storage.
* **Inter-Service Communication**: Implemented RESTful communication allowing the Node.js backend to proxy AI requests to the Python microservice.
* **Containerization**: Fully containerized the development environment using Docker and Docker Compose, including a dedicated database viewer (Prisma Studio).
* **Strict AI Validation (Phase 2)**: Integrated Pydantic models to enforce JSON schemas on AI outputs, ensuring database stability and preventing text-format crashes.
* **Autonomous Task Generation**: Successfully implemented the logic for the AI to transform high-level project goals into actionable, structured tasks.
* **Semantic Memory (Phase 3)**: 1024-dimensional note embeddings, with related past projects injected back into the AI context window for decision support.
* **Web App (Phase 4)**: Sign up and sign in, AI roadmap generation, a drag-and-drop Kanban board, task editing, and project notes.

### 🟡 Future Work
* Database migrations (the schema is currently applied with `prisma db push`).
* Automated tests.
* **Production Readiness**: Preparing the services for cloud deployment (the Compose file runs them in development mode).

## 📂 Repository Structure

```text
aperture-note/
├── apps/
│   ├── web/        # FRONTEND (React + TypeScript, Vite)
│   ├── server/     # ORCHESTRATOR (Node.js + Prisma)
│   └── agent/      # AI BRAIN (Python + FastAPI)
├── docker/         # INFRASTRUCTURE configurations
├── docker-compose.yml # System orchestration
└── init.sql        # Database initialization
```

## 🛠️ Getting Started

### Prerequisites
* Docker and Docker Compose
* API keys for Groq and Jina

### Installation
1.  Clone the repository.
2.  Copy `.env.example` to `.env` and fill in the secrets and API keys (Groq and Jina).
3.  Launch the environment:
    ```bash
    docker compose up --build
    ```
4.  Open the app at **http://localhost:3000**.

The database schema is applied automatically when the server starts. **Prisma Studio** runs on port `5555` for data inspection.

### Frontend development
With the other services running:
```bash
cd apps/web
npm install
npm run dev
```
Vite serves the app on http://localhost:5173 and forwards `/api` to the server on port 3001.
