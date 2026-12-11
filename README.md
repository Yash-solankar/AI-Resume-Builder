# ElevateCV – AI-Powered Resume Builder

An AI-powered resume builder that allows users to create, manage, and improve their resumes through an interactive AI assistant.

Instead of manually editing every section, users can simply describe the changes they want, and the AI agent can interact with the resume structure to add or update content.

## Overview

Creating and maintaining a professional resume can be time-consuming. Even small changes, such as improving a project description or updating skills, often require manual editing.

**ElevateCV** simplifies this process by combining a resume editor with an AI-powered assistant. Users can interact with the assistant using natural language, while the AI agent uses structured tools to perform operations on resume sections.

The project uses a separate Python-based AI microservice powered by LangGraph and Google's Gemini model, alongside a Node.js backend for authentication and resume management.

## Key Features

- **User Authentication:** Secure signup and login using JWT-based authentication.
- **Resume Management:** Create, view, update, and manage multiple resumes.
- **AI-Powered Editing:** Improve resume content using natural language instructions.
- **Agentic AI Architecture:** Uses LangGraph to manage the agent's workflow and tool execution.
- **Tool Calling:** AI can retrieve, add, and update structured resume sections.
- **Structured Resume Data:** Maintains resume information in a structured JSON format.
- **Multiple Templates:** Choose from different resume templates.
- **Live Resume Preview:** View resume changes while editing.
- **Custom Styling:** Customize resume appearance and section settings.
- **Checkpointing:** Uses SQLite with LangGraph's AsyncSqliteSaver to persist graph state across requests.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js, React, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| AI Service | Python, FastAPI |
| AI Framework | LangChain, LangGraph |
| Language Model | Google Gemini 2.5 Flash |
| Tool Calling | LangChain Structured Tools |
| Checkpointing | SQLite, AsyncSqliteSaver |
| Service Communication | Axios |

## System Architecture

The application consists of three independently running components:

1. **Frontend:** Provides the resume editor, templates, preview, and AI chat interface.
2. **Node.js Backend:** Handles authentication, resume CRUD operations, database communication, and forwarding AI requests.
3. **Python AI Service:** Processes user instructions using Gemini and LangGraph, executes tools, and returns updated resume data.

### Architecture Diagram

```mermaid
flowchart TD
    A[User] --> B[Next.js Frontend]

    B --> C[Node.js / Express Backend]

    C --> D[Authentication & Resume APIs]
    D --> E[(MongoDB)]

    C -->|Axios POST /chat| F[Python FastAPI Service]

    F --> G[LangGraph Agent]
    G <--> H[Gemini 2.5 Flash]

    G --> I{Tool Calls Required?}
    I -->|Yes| J[Resume Tools]
    J --> K[Update Resume State]
    K --> G

    I -->|No| L[Final AI Response]

    G <--> M[(SQLite Checkpointer)]

    L --> F
    F --> C
    C --> B
```

## How AI-Powered Editing Works

The AI assistant does more than generate text suggestions. It can interact with the structured resume data through predefined tools.

The workflow is:

1. The user sends a natural language instruction through the AI chat interface.
2. The frontend sends the message and current resume data to the Node.js backend.
3. Node.js forwards the request to the Python AI service using Axios.
4. FastAPI invokes the LangGraph agent.
5. Gemini analyzes the instruction and determines whether a tool needs to be called.
6. The agent executes the appropriate resume tool.
7. The updated state is passed back to the agent for further processing if required.
8. The final response and updated resume data are returned to the frontend.
9. Resume persistence is handled separately through the Node.js resume API.

### Resume Tools

| Tool | Purpose |
|---|---|
| `get_resume_section` | Retrieves an existing resume section. |
| `add_resume_section` | Adds a missing section using a predefined template. |
| `update_resume_section` | Updates the content of an existing section. |

### LangGraph State Management

The agent maintains a shared state using Python's `TypedDict`.

The state contains two primary fields:

- `messages`: Maintains the conversation, AI responses, tool calls, and tool results.
- `resume_data`: Contains the resume JSON currently being processed.

SQLite checkpointing allows LangGraph to persist workflow state. The resume ID is used as the thread ID to associate checkpoints with a particular resume.

## Project Structure

```text
AI-Resume-Builder-Main/
│
├── ai-service-python/
│   ├── app/
│   │   ├── agent/
│   │   │   ├── handler.py
│   │   │   ├── prompts.py
│   │   │   ├── state.py
│   │   │   └── tools.py
│   │   └── schemas/
│   │       └── chat.py
│   ├── main.py
│   ├── requirements.txt
│   └── checkpoints.db
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   └── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── context/
│   │   └── lib/
│   └── package.json
│
└── README.md
```

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js and npm
- Python 3.10+
- MongoDB Atlas account or local MongoDB
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/AI-Resume-Builder.git

cd AI-Resume-Builder
```

### 2. Setup the Frontend

```bash
cd frontend
npm install
```

Create a `.env.local` file and configure the backend API URL using the environment variable expected by `src/lib/api.js`.

Start the frontend:

```bash
npm run dev
```

The frontend will run at:

```text
http://localhost:3000
```

### 3. Setup the Node.js Backend

Open another terminal:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5001
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
AI_SERVICE_URL=http://localhost:8000
```

Also configure the refresh-token secret using the environment variable referenced in your authentication controller.

Start the backend:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5001
```

### 4. Setup the Python AI Service

Open another terminal:

```bash
cd ai-service-python
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Start the FastAPI service:

```bash
uvicorn main:app --reload --port 8000
```

The AI service will run at:

```text
http://localhost:8000
```

## Application Flow

The application uses two separate request flows:

**AI Editing Flow**

The frontend sends the user's instruction and resume data to the Node.js backend. Node.js forwards the request to FastAPI, where the LangGraph agent processes it and returns the updated resume data.

**Resume Saving Flow**

After receiving updated resume data, the frontend uses the Node.js resume API to persist the changes in MongoDB.

This separation keeps AI processing independent from database persistence.

## Security

- Passwords are hashed using bcrypt.
- JWT access tokens are used for authenticated requests.
- Refresh tokens are stored in HttpOnly cookies.
- Resume database operations are scoped to the authenticated user.
- Environment variables are used for sensitive configuration.

## Future Improvements

- Job description-based resume optimization.
- ATS compatibility analysis and scoring.
- More resume templates and customization options.
- Improved AI response validation.
- Enhanced approval and review workflows.
- Resume version history.

## Author

**Yash Solankar**

B.Tech Student | Backend Developer | Agentic AI

- GitHub: (https://github.com/Yash-solankar)
- LinkedIn: (https://www.linkedin.com/in/yash-solankar-14596b345/)

---

*Built with Next.js, Node.js, FastAPI, LangGraph, and Google Gemini.*