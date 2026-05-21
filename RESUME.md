# [Your Full Name]
[Your Email Address] | [Your LinkedIn URL] | [Your GitHub URL] | [Your Phone Number]

---

## PROFESSIONAL SUMMARY
Results-driven Software Engineer with hands-on experience designing and building enterprise-grade, distributed AI/ML applications. Proficient in Python, TypeScript, and multi-tier microservice architectures. Specialized in integrating Large Language Models (LLMs) and advanced data retrieval systems (RAG, pgvector) with secure backend orchestrators. Adept at creating modular, containerized systems with strict data validation, making me a strong fit for complex AI integration, system architecture, and robust pipeline engineering.

---

## TECHNICAL SKILLS
* **Languages:** Python 3.11+, TypeScript, JavaScript, SQL.
* **AI/ML & Data:** Retrieval-Augmented Generation (RAG), OpenAI APIs, Groq APIs, Jina AI, Vector Embeddings, Pydantic (Strict Schema Enforcement), Semantic Search.
* **Backend & Databases:** Node.js, Express 5, FastAPI, PostgreSQL, pgvector, Prisma ORM (Node & Python variants), JWT Authentication.
* **System Architecture & DevOps:** Docker, Docker Compose, Microservice Architecture, REST APIs, Concurrent/Distributed Systems, Multi-user Data Isolation (RBAC concepts).
* **Frontend Tools:** React.js 19, Vite, Tailwind CSS 4, Material UI.

---

## PROJECT EXPERIENCE

### ApertureNote | AI-Powered Project Architect (Full-Stack / AI Engineer)
*A multi-tier application leveraging RAG and LLMs to act as a project management "second brain," transforming unstructured goals into structured, actionable project roadmaps.*

* **The Problem:**
  Standard task management tools lack the intelligence to autonomously break down complex, high-level project goals into actionable steps based on historical, unstructured user notes. The architectural challenge was to securely handle sensitive user data and complex AI prompt orchestration without tightly coupling the frontend to slow, blocking AI inferences, while maintaining strict data structures.

* **The Solution:**
  Engineered a multi-tier, modular distributed architecture. Built "The Orchestrator" using Node.js/Express and JWT authentication to securely manage user sessions, data isolation, and API proxying. Developed "The Brain" using Python and FastAPI as an independent microservice strictly for AI reasoning (OpenAI/Groq). Integrated **PostgreSQL with the pgvector extension** via Prisma ORM for both Node and Python to enable high-dimensional (1024-d) vector embeddings for semantic memory and RAG workflows. Enforced strict data contracts between services and AI outputs using **Pydantic JSON schemas**. Containerized the entire infrastructure (Node, Python, Postgres, Prisma Studio) using **Docker and Docker Compose** to ensure a consistent, reproducible on-premises/cloud-ready deployment environment.

* **The Result:**
  Delivered a scalable, production-ready system with clean separation of concerns, allowing for the addition of new features (like future external system connectors) with zero core platform changes. Achieved a secure, multi-user environment where AI inferences are securely processed and validated against database schemas before insertion, ensuring zero text-format crashes and consistent database stability.

---

## EXPERIENCE
### [Previous Job Title or Internship] | [Company Name]
*[Month, Year] – [Month, Year] | [Location or Remote]*
* Developed [Feature/System] using [Technology] that improved [Metric/Performance Outcome].
* Collaborated with [Team/Stakeholders] to design and implement [Solution], resulting in [Result/Impact].
* *Add 1-2 more outcome-focused bullets.*

---

## EDUCATION
### [Your Degree, e.g., B.S. in Computer Science]
**[Your University Name]** | [Expected Graduation Month, Year]
* **Relevant Coursework:** Data Structures, Algorithms, Distributed Systems, Machine Learning, Database Management, Cloud Computing.