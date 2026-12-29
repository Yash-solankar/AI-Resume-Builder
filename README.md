# 🚀 ElevateCV – AI-Powered Resume Builder

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/LangGraph-1C3C3C?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Gemini_AI-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white" />
</p>

<p align="center">
  <b>Create. Customize. Improve.</b>
  <br />
  An AI-powered resume builder that lets you manage and improve your resume through natural language conversations with an intelligent AI assistant.
</p>

<p align="center">
  <a href="https://github.com/Yash-solankar/AI-Resume-Builder">GitHub Repository</a> •
  <a href="https://elevatecv-xi-snowy.vercel.app">Live Demo</a>
</p>

---

## 📌 Table of Contents

- [About the Project](#-about-the-project)
- [Application Preview](#-application-preview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [How AI-Powered Editing Works](#-how-ai-powered-editing-works)
- [LangGraph State Management](#-langgraph-state-management)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Application Flow](#-application-flow)
- [Security](#-security)
- [Future Improvements](#-future-improvements)
- [Author](#-author)

---

## 💡 About the Project

Creating a professional resume is more than just filling out a form. Users often need to repeatedly edit sections, improve descriptions, reorganize information, and maintain multiple versions of their resumes.

**ElevateCV** simplifies this process by combining a resume builder with an interactive AI assistant.

Instead of manually editing every section, users can describe what they want in natural language.

For example:

- "Improve my project description to make it more professional."
- "Add a technical skills section to my resume."
- "Update my experience section with these details."
- "Make my project description more concise."

The AI assistant understands the instruction and interacts with the structured resume data using predefined tools.

The application uses **LangGraph** to manage the AI agent workflow and **Google Gemini 2.5 Flash** to understand user instructions and determine the appropriate actions.

The system is divided into three independent components:

- **Next.js Frontend:** Resume editor, templates, live preview, and AI chat interface.
- **Node.js Backend:** Authentication, resume management, and communication with the AI service.
- **Python AI Service:** LangGraph-based agent that processes instructions and executes resume-related tools.

The result is a more interactive way to create and maintain professional resumes.

---

## 🖥️ Application Preview

<!-- Replace these paths with your actual screenshots -->

### Dashboard
![ElevateCV Dashboard](screenshots/dashboard.png)

### AI Assistant
![AI Assistant](screenshots/ai-assistant.png)

### Live Resume Preview
![Resume Preview](screenshots/resume-preview.png)

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🔐 Authentication | Secure signup and login using JWT-based authentication. |
| 📄 Resume Management | Create, view, update, and manage multiple resumes. |
| 🤖 AI-Powered Editing | Improve resume content using natural language instructions. |
| 🧠 Agentic AI | Uses LangGraph to manage agent workflows and tool execution. |
| 🛠️ Structured Tool Calling | AI can retrieve, add, and update resume sections through predefined tools. |
| 📦 Structured Resume Data | Maintains resume information in a structured JSON format. |
| 🎨 Multiple Templates | Choose from different resume templates. |
| 👀 Live Preview | View resume changes while editing. |
| ⚙️ Custom Styling | Customize resume appearance and section settings. |
| 💾 Checkpointing | Persists LangGraph workflow state using SQLite and AsyncSqliteSaver. |

---

## 🛠️ Tech Stack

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
| State Management | Python TypedDict |
| Checkpointing | SQLite, AsyncSqliteSaver |
| Service Communication | Axios |

---

## 🏗️ System Architecture

ElevateCV follows a three-layer architecture that separates frontend interaction, backend application logic, and AI processing.

### Architecture Diagram

```mermaid
flowchart TD
    U["👤 User"]

    subgraph FRONTEND["Frontend - Next.js / React"]
        UI["Resume Editor"]
        CHAT["AI Chat Interface"]
        PREVIEW["Live Resume Preview"]
    end

    subgraph BACKEND["Backend - Node.js / Express"]
        AUTH["Authentication APIs"]
        API["Resume CRUD APIs"]
        AIROUTE["AI Chat API"]
    end

    DB[("MongoDB")]

    subgraph AI["Python AI Microservice - FastAPI"]
        FASTAPI["FastAPI Endpoint"]
        GRAPH["LangGraph Agent"]
        LLM["Gemini 2.5 Flash"]
        TOOLS["Resume Tools"]
        STATE["Resume State"]
        SQLITE[("SQLite Checkpointer")]
    end

    U --> UI
    U --> CHAT

    UI --> PREVIEW
    UI --> AUTH
    UI --> API

    AUTH --> DB
    API --> DB

    CHAT --> AIROUTE
    AIROUTE -->|"Axios POST /chat"| FASTAPI

    FASTAPI --> GRAPH
    GRAPH <--> LLM
    GRAPH --> TOOLS
    TOOLS --> STATE
    STATE --> GRAPH

    GRAPH <--> SQLITE

    GRAPH --> FASTAPI
    FASTAPI --> AIROUTE
    AIROUTE --> CHAT

    CHAT -->|"Updated resume data"| UI
    UI -->|"Save changes"| API
```

### Architecture Components

**1. Frontend – Next.js**

- Provides the user interface.
- Handles resume editing and customization.
- Displays live resume previews.
- Provides the AI chat interface.

**2. Backend – Node.js / Express**

- Handles user authentication and authorization.
- Performs resume CRUD operations.
- Communicates with MongoDB.
- Forwards AI chat requests to the Python service using Axios.
- Handles resume persistence separately from AI processing.

**3. AI Microservice – Python / FastAPI**

- Receives natural language instructions.
- Invokes the LangGraph agent.
- Communicates with Gemini.
- Executes structured resume tools.
- Maintains agent workflow state using SQLite checkpointing.
- Returns the AI response and updated resume data.

---

## 🤖 How AI-Powered Editing Works

One of the main highlights of ElevateCV is its ability to modify structured resume data through natural language instructions.

Unlike a basic chatbot that only generates text suggestions, the AI assistant can interact with the resume using predefined tools.

### AI Workflow

```mermaid
flowchart TD
    A["User sends instruction"]
    B["Next.js Frontend"]
    C["Node.js Backend"]
    D["Python FastAPI Service"]
    E["LangGraph Agent"]
    F["Gemini 2.5 Flash"]
    G{"Tool call required?"}
    H["Execute Resume Tool"]
    I["Update Resume State"]
    J["Return to Agent"]
    K["Generate Final Response"]
    L["Return Updated Resume Data"]
    M["Frontend Updates Resume"]
    N["Save through Resume API"]
    O[("MongoDB")]

    A --> B
    B --> C
    C -->|"Axios Request"| D
    D --> E
    E <--> F
    E --> G

    G -->|Yes| H
    H --> I
    I --> J
    J --> E

    G -->|No| K
    K --> L
    L --> M
    M --> N
    N --> O
```

### Step-by-Step Workflow

1. The user enters an instruction in the AI chat interface.
2. The frontend sends the instruction along with the current resume data to the Node.js backend.
3. Node.js forwards the request to the Python FastAPI service using Axios.
4. FastAPI invokes the LangGraph agent.
5. Gemini analyzes the instruction and determines whether a resume tool needs to be executed.
6. If required, the agent invokes the appropriate structured tool.
7. The tool retrieves or modifies the resume data maintained in the agent state.
8. The updated state is passed back to the agent for further processing if necessary.
9. The agent generates a final response along with the updated resume data.
10. The frontend updates the resume interface and can save the changes through the Node.js resume API.

### Available Resume Tools

| Tool | Responsibility |
|---|---|
| `get_resume_section` | Retrieves an existing resume section. |
| `add_resume_section` | Adds a missing section using a predefined template. |
| `update_resume_section` | Updates the content of an existing section. |

These tools allow the agent to perform structured operations instead of treating the resume as plain text.

---

## 🧠 LangGraph State Management

The AI service uses LangGraph to manage the agent's workflow.

A shared state is maintained using Python's `TypedDict`.

The state contains two primary fields:

**1. messages**

Maintains the conversation history, including user messages, AI responses, tool calls, and tool execution results.

**2. resume_data**

Contains the structured JSON representation of the resume currently being processed.

### Checkpointing with SQLite

ElevateCV uses LangGraph's `AsyncSqliteSaver` to persist agent workflow checkpoints.

- SQLite stores the graph's checkpoint information.
- The resume ID is used as the LangGraph `thread_id`.
- This associates the checkpointed workflow state with the corresponding resume.
- The agent can continue its workflow using previously persisted checkpoint state.

**Important:** SQLite checkpointing is used for AI workflow state persistence, while MongoDB handles the application's resume data persistence.

---

## 📂 Project Structure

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
│   │   │
│   │   └── schemas/
│   │       └── chat.py
│   │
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
│   │
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── context/
│   │   └── lib/
│   │
│   └── package.json
│
└── README.md
```

---

## 🚀 Getting Started

Follow these instructions to run ElevateCV locally.

### Prerequisites

Make sure you have installed:

- Node.js and npm
- Python 3.10+
- MongoDB Atlas account or local MongoDB
- Google Gemini API key
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Yash-solankar/AI-Resume-Builder.git

cd AI-Resume-Builder
```

### 2. Setup Frontend

Open a terminal:

```bash
cd frontend

npm install
```

Create a `.env.local` file and configure the backend API URL using the environment variable expected by `src/lib/api.js`.

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:3000
```

### 3. Setup Node.js Backend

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

# Configure the refresh-token secret
# using the variable referenced in your authentication controller.

AI_SERVICE_URL=http://localhost:8000
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5001
```

### 4. Setup Python AI Service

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

Create a `.env` file inside `ai-service-python`:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Start the FastAPI service:

```bash
uvicorn main:app --reload --port 8000
```

AI service runs at:

```text
http://localhost:8000
```

### 5. Run the Application

Make sure all three services are running:

| Service | URL |
|---|---|
| Next.js Frontend | http://localhost:3000 |
| Node.js Backend | http://localhost:5001 |
| Python AI Service | http://localhost:8000 |

Open the frontend in your browser and start using ElevateCV.

### Live Deployment URLs

| Service | Platform | URL |
|---|---|---|
| Next.js Frontend | Vercel | [Live Application](https://elevatecv-xi-snowy.vercel.app) |
| Node.js Backend | Render | [Backend Service](https://elevatecv-backend-8smx.onrender.com) |
| Python AI Service | Render | [AI Service](https://elevatecv-ai-ryvp.onrender.com) |

---

## 🔄 Application Flow

ElevateCV maintains two separate request flows.

### AI Editing Flow

The frontend sends the user's instruction and current resume data to the Node.js backend. The backend forwards the request to the Python AI service, where LangGraph and Gemini process the instruction and return the updated resume data.

### Resume Saving Flow

After receiving the updated resume data, the frontend uses the Node.js resume API to save the changes in MongoDB.

This separation keeps AI processing independent from database persistence.

---

## 🔐 Security

The application includes the following security mechanisms:

- Password hashing using bcrypt.
- JWT-based authentication for protected routes.
- Refresh tokens stored in HttpOnly cookies.
- User-scoped resume database operations.
- Environment variables for sensitive configuration.
- Backend authorization for protected resources.

---

## 🔮 Future Improvements

Some planned enhancements include:

- [ ] Job description-based resume optimization.
- [ ] ATS compatibility analysis and scoring.
- [ ] Additional resume templates.
- [ ] Improved AI response validation.
- [ ] Enhanced human approval and review workflows.
- [ ] Resume version history.
- [ ] More advanced AI-powered recommendations.

---

## 👨‍💻 Author

**Yash Solankar**

B.Tech Student | Backend Developer | Agentic AI Enthusiast

<p>
  <a href="https://github.com/Yash-solankar">
    <img src="https://img.shields.io/badge/GitHub-Yash--solankar-181717?style=for-the-badge&logo=github" />
  </a>
  <a href="https://www.linkedin.com/in/yash-solankar-14596b345/">
    <img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin" />
  </a>
</p>

---

<p align="center">
  <b>Built with ❤️ using Next.js, Node.js, FastAPI, LangGraph, and Google Gemini.</b>
  <br />
  <i>Elevate your resume. Elevate your opportunities.</i>
</p>