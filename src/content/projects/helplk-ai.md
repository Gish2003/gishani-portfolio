---
order: 2
name: HelpLK AI
subtitle: Multi-Agent Citizen-Services Assistant
context: Agentrix 2026 Hackathon, Final Top 10
teamSize: 5
summary: Turns a plain-language request about a Sri Lankan government service into an ordered action plan with requirements and sources.
myPart: Built the RAG Knowledge Agent in an eight-node LangGraph workflow.
focus: [Agentic AI, RAG and hybrid retrieval, Document ingestion, Streaming to the web]
cardTags: [LangGraph, FastAPI, pgvector, Gemini, Next.js]
stack: [Python, FastAPI, LangGraph, PostgreSQL + pgvector, Groq, Gemini, Next.js]
problem: Instructions for government services are scattered. People often do not know which documents or earlier steps they need until they are turned away.
solution: A citizen describes a goal, such as replacing a lost ID before applying for a passport. The agents identify the services involved, gather requirements and sources, order the steps and stream their progress to the web interface.
teamScope: The team built the citizen web app, the agent workflow, saved cases and progress tracking, multilingual support in English, Sinhala and Tamil, and an admin knowledge base.
contributions:
  - Built the RAG Knowledge Agent, which gathers requirements and supporting sources for each detected service.
  - Designed hybrid retrieval, so JSON rules give verified requirements and vector search adds cited passages.
  - Built document ingestion for PDF, DOCX and OCR.
  - Added Gemini embeddings with a local fallback model.
diagram:
  caption: The eight-node workflow, with my Knowledge Agent expanded. It can pause to ask the citizen an eligibility question.
  steps:
    - { label: Planner, detail: Identifies the services behind the request }
    - { label: Knowledge Agent, detail: Gathers requirements and sources, mine: true }
    - branches:
        - { label: JSON procedure rules, detail: Verified requirements and official source links, mine: true }
        - { label: Vector search, detail: Cited passages from pgvector, mine: true }
    - { label: Dependency, detail: Orders prerequisite steps and locks blocked ones }
    - { label: Eligibility, detail: Pauses to ask the citizen when information is missing, pause: true }
    - { label: 'Checklist, document, form and reminder', detail: Four nodes that assemble the action plan }
    - { label: Next.js interface, detail: Receives progress over Server-Sent Events }
decisions:
  - title: Requirements never come from retrieval
    detail: For procedures with a rule file, requirements come only from the JSON rules. Retrieved text supports and cites them. This reduces the risk of the model inventing a requirement.
  - title: Never compare vectors from different models
    detail: The local fallback produces vectors in a different space from Gemini. Each stored chunk records its embedding model, and search only matches chunks from the same one.
  - title: Retrieval failures do not stop the plan
    detail: If the database or embedding service is unavailable, search returns no passages, logs why and lets the workflow continue.
outcomes:
  - Reached the Final Top 10 of the Agentrix 2026 Hackathon as a team.
  - Passport, duplicate NIC, driving licence renewal and birth certificate procedures have structured rule files.
note: HelpLK AI is a hackathon prototype. It helps people prepare and track a procedure; it does not submit applications to government departments, and its guidance should be checked against official sources.
links:
  - { label: Source code, url: 'https://github.com/Agentrix-ComES/AGENTRIX26-TEAM29-Teal_Titans' }
---
