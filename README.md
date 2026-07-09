# EchoEd AI

EchoEd AI is a campus support platform made up of three parts:

- `echo-ai-frontend`: the Next.js web app for students and admins.
- `echoed-ai-backend/node-serv`: the Express + TypeScript API that handles orgs, chat, PDFs, and analytics.
- `echoed-ai-backend/chatbot-ml`: the FastAPI + RAG service that powers retrieval-based answers and PDF ingestion.

## Overview

The system lets institutions upload official documents, generate API keys, and serve multilingual chatbot responses backed by document retrieval.

High level flow:

1. The frontend sends requests to the Node API.
2. The Node API validates the org, stores chat and analytics data in MongoDB, and forwards questions or PDFs to the Python service.
3. The Python service builds or loads FAISS vector stores, retrieves relevant context, and returns answers.

## Repository Layout

```text
.
├── echo-ai-frontend/
├── echoed-ai-backend/
│   ├── node-serv/
│   └── chatbot-ml/
└── LICENSE
```

## Features

- Student chat interface with Clerk-based auth in the frontend.
- Organization management and API key handling.
- Chat persistence and analytics tracking.
- PDF upload and ingestion into retrieval indexes.
- Multilingual retrieval-augmented responses.

## Tech Stack

- Frontend: Next.js 15, React 19, TypeScript, Tailwind CSS, shadcn/ui.
- Backend API: Express, TypeScript, MongoDB, Redis, Cloudinary, Multer.
- ML service: FastAPI, LangChain, FAISS, SentenceTransformers, Ollama, Redis.

## Getting Started

You can run the frontend, backend API, and ML service separately.

### 1. Frontend

```bash
cd echo-ai-frontend
npm install
npm run dev
```

The frontend expects the API base URL in `NEXT_PUBLIC_API_URL`.

Example:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

### 2. Node Backend API

```bash
cd echoed-ai-backend/node-serv
npm install
npm run dev
```

The backend listens on `PORT` and connects to MongoDB using `MONGO_URI`.

Common environment variables:

```env
PORT=4000
MONGO_URI=mongodb://localhost:27017/echoed-ai
FASTAPI_URL=http://localhost:8080
```

### 3. Python ML Service

```bash
cd echoed-ai-backend/chatbot-ml
```

Run the FastAPI app with your preferred ASGI server after installing the Python dependencies used by the service. The code expects:

- an Ollama server at `http://127.0.0.1:11434`
- access to the vector store directory under `vectorstores/`
- Redis-backed chat history support

## API Summary

### Node API

- `GET /` - health response
- `POST /api/chat` - send a chat message for an organization
- `GET /api/analytics` - fetch analytics for the authenticated org
- `GET /api/org` - get enabled services for an org
- `POST /api/org` - update enabled services for an org
- `POST /api/org/create` - create a new organization
- `POST /api/org/generate-api-key` - generate a new API key
- `GET /api/org/get-keys` - fetch the latest API key for an org
- `POST /api/pdf/upload` - upload and ingest a PDF
- `GET /api/pdf/list` - list uploaded PDFs for an org

### Auth Headers

- `email`: used by the email-based middleware for org lookup.
- `apikey`: used by the API key middleware for protected service endpoints.

## How It Works

- Chat requests are saved as conversations and messages in MongoDB.
- Analytics are incremented per session.
- PDF uploads are forwarded to the Python service for ingestion.
- The Python service stores embeddings in FAISS and answers queries with retrieved source documents.

## Notes

- The frontend README in `echo-ai-frontend/README.md` is left unchanged.
- The backend code contains service configuration that may need environment-specific adjustment before deployment.

## License

This project is licensed under the MIT License. See `LICENSE` for details.