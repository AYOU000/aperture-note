# ApertureNote: AI-Powered Project Architect

ApertureNote is an advanced, multi-tier AI application designed to revolutionize project management by acting as a "second brain." It leverages a dual-server architecture to transform high-level goals into structured, actionable roadmaps.

By utilizing **Retrieval-Augmented Generation (RAG)**, the system maintains a "semantic memory" of user notes, allowing for context-aware decision support and autonomous task generation.

## 🚀 Technical Infrastructure

The project is built on a modern, scalable stack designed for language-specific optimization:

* **Frontend Interface**: React.js 19 (TypeScript), Tailwind CSS 4, dnd-kit for drag-and-drop, and Material UI.
* **Orchestration Backend**: Node.js (TypeScript), Express 5, JWT for authentication, and Prisma ORM 7.
* **AI Microservice**: Python 3.11+, FastAPI, Pydantic for strict JSON schema enforcement, and OpenAI/Gemini integration.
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

### 🟡 In Progress / Future Work
* **Semantic Memory (Phase 3)**:
    * Implementing long-term memory via 1024-dimensional vector embeddings for user notes to allow for "semantic memory".
    * Finalizing "Context Injection" to feed retrieved data back into the AI context window for decision support.
* **User Experience (Phase 4)**:
    * Developing the Kanban UI for intuitive drag-and-drop task management using `dnd-kit`.
    * Refining frontend state management to handle complex project transitions and real-time updates.
* **Production Readiness**: Preparing the multi-tier architecture for cloud deployment on platforms like Vercel and Railway.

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
* API Keys for Gemini, Groq, or OpenAI

### Installation
1.  Clone the repository.
2.  Create a `.env` file in the root directory with the necessary credentials (refer to `docker-compose.yml` for required keys).
3.  Launch the environment:
    ```bash
    docker-compose up --build
    ```

The system will automatically synchronize the database schema and start all services, including **Prisma Studio** on port `5555` for real-time data inspection.
