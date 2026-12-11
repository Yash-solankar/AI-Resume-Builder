# 🤖 AI-Powered Resume Builder

## 🚀 Overview

This is a full-stack AI-powered Resume Builder built using a **three-tier microservices architecture**. The system is designed to be scalable, secure, and modular, separating concerns between UI, business logic, and AI processing.

---

# 🏗️ Architecture Overview

## 1. Presentation Tier (Frontend)

* **Framework:** Next.js 15 (App Router)
* **Styling:** Tailwind CSS (Dark Mode UI)
* **Responsibilities:**

  * Dynamic resume forms (Education, Experience, Skills)
  * Real-time resume preview
  * Dynamic routing (`/editor/[resumeId]`)

## 2. Logic Tier (Backend)

* **Tech:** Node.js + Express.js
* **Database:** MongoDB Atlas
* **Responsibilities:**

  * Authentication & Authorization
  * Resume CRUD operations
  * API gateway between frontend and AI service

## 3. Intelligence Tier (AI Service)

* **Tech:** Python (FastAPI/Flask)
* **Responsibilities:**

  * Prompt engineering
  * LLM API communication
  * Text enhancement & resume optimization

---

# 🔐 Authentication Flow

1. User registers → password hashed using bcrypt
2. User logs in → JWT token generated
3. Token stored on frontend
4. Every protected request includes JWT
5. Backend verifies token before processing

**Why JWT?**

* Stateless authentication
* Scalable across distributed systems

---

# 🤖 AI Pipeline

1. User inputs raw text
2. Frontend sends request to Node.js
3. Node.js forwards to Python AI service
4. Python applies prompt engineering
5. AI model generates improved content
6. Response flows back to UI

---

# ⚡ Scalability & Performance

## 1. Microservices Scaling

* AI service can scale independently
* No need to scale entire backend

## 2. Deployment

* Frontend → Vercel (CDN optimized)
* Backend → Render

## 3. CORS Handling

* Backend explicitly allows frontend origin

---

# 🧠 Key Engineering Decisions

* Separation of concerns (Frontend / Backend / AI)
* NoSQL DB for flexible schema
* Environment variables for security
* Async processing for better UX

---

# 🛠️ Tech Stack

* Frontend: Next.js, Tailwind CSS
* Backend: Node.js, Express.js
* Database: MongoDB
* AI Service: Python, FastAPI
* Auth: JWT, bcrypt

---

# 📦 Setup Instructions

## 1. Clone Repo

```bash
git clone <repo-url>
```

## 2. Install Dependencies

```bash
cd backend && npm install
cd frontend && npm install
cd ai-service && pip install -r requirements.txt
```

## 3. Environment Variables

Create `.env` files:

### Backend

```
MONGO_URI=
JWT_SECRET=
AI_SERVICE_URL=
```

### AI Service

```
OPENAI_API_KEY=
```

## 4. Run Project

```bash
npm run dev (frontend)
npm start (backend)
uvicorn main:app --reload (AI)
```

---

# 📌 Interview Questions & Answers

## 1. Why did you choose a microservices architecture?

**Answer:**
Microservices allow independent scaling and separation of concerns. The AI service is compute-heavy, so isolating it prevents bottlenecks in the main backend. It also improves maintainability and fault isolation.

---

## 2. Why MongoDB over SQL?

**Answer:**
Resumes have flexible structures (variable sections like projects, experience). MongoDB handles schema-less data efficiently, avoiding complex joins and migrations.

---

## 3. How does JWT authentication work?

**Answer:**
JWT contains encoded user data signed with a secret. The client sends it with each request, and the server verifies it without storing session data, enabling stateless auth.

---

## 4. How does your system scale?

**Answer:**

* Horizontal scaling of AI service
* CDN caching via Vercel
* Stateless backend enables load balancing

---

## 5. Why use Python for AI instead of Node.js?

**Answer:**
Python has a richer ecosystem for AI/ML (NumPy, transformers). It integrates better with LLM APIs and NLP workflows.

---

## 6. How do you handle latency in AI responses?

**Answer:**

* Asynchronous API calls
* Loading states in UI
* Option to implement caching or queue systems (Redis)

---

## 7. What is CORS and why is it needed?

**Answer:**
CORS allows controlled communication between different origins (frontend and backend). Without it, browsers block requests for security.

---

## 8. How do you secure sensitive data?

**Answer:**

* Environment variables
* Password hashing (bcrypt)
* JWT validation

---

## 9. What improvements would you add?

**Answer:**

* Redis caching for AI responses
* Rate limiting
* Resume templates marketplace
* Real-time collaboration

---

## 10. Explain your AI prompt engineering strategy

**Answer:**
We wrap user input with structured prompts defining role, tone, and constraints to ensure consistent, high-quality outputs.

---

# 🎯 Conclusion

This project demonstrates:

* Full-stack development
* Microservices architecture
* AI integration
* Secure authentication
* Scalable deployment

---

🔥 Built by Mauli Dudhat
