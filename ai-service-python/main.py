import os
import re
import uvicorn
import asyncio
import copy

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from contextlib import asynccontextmanager

load_dotenv()

from app.agent import handler
from app.schemas.chat import ChatRequest, ChatResponse
from langgraph.checkpoint.sqlite.aio import AsyncSqliteSaver


# Application Lifespan
@asynccontextmanager
async def lifespan(app: FastAPI):

    print("🚀 Starting AI service...")

    async with AsyncSqliteSaver.from_conn_string(
        "checkpoints.db"
    ) as checkpointer:

        handler.checkpoint_saver = checkpointer

        graph_builder = handler.create_graph_builder()

        handler.agent_graph = graph_builder.compile(
            checkpointer=checkpointer
        )

        print("✅ Service ready")

        yield

        print("🛑 Shutting down...")


# FastAPI Application
app = FastAPI(
    title="AI Resume Builder",
    lifespan=lifespan
)


# CORS Configuration
origins = os.environ.get(
    "CORS_ORIGINS",
    "http://localhost:3000,http://localhost:5001"
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in origins],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# AI Chat Endpoint
@app.post("/chat", response_model=ChatResponse)
async def chat(chat_request: ChatRequest):

    # IMPORTANT:
    # Never use a default thread ID.

    resume_id = chat_request.resumeData.get("_id")

    legacy_id = chat_request.resumeData.get("id")

    if resume_id is not None and legacy_id is not None:
        if resume_id != legacy_id:
            raise HTTPException(
                status_code=400,
                detail="Conflicting resume IDs"
            )

    if resume_id is None:
        resume_id = legacy_id

    # MongoDB ObjectId must contain 24 hexadecimal characters.
    if (
        not isinstance(resume_id, str)
        or not re.fullmatch(r"[0-9a-fA-F]{24}", resume_id)
    ):

        raise HTTPException(
            status_code=400,
            detail="Valid resume ID is required"
        )

    # Every resume gets its own thread.
    thread_id = resume_id.lower()

    try:

        print("\n" + "=" * 60)

        print(f"📨 Thread ID: {thread_id}")

        print(
            f"📦 Sections: "
            f"{len(chat_request.resumeData.get('content', []))}"
        )

        if handler.agent_graph is None:

            raise HTTPException(
                status_code=500,
                detail="Agent not initialized"
            )

        # Preserve original data for comparison
        original_resume_data = copy.deepcopy(
            chat_request.resumeData
        )

        # Prepare LangGraph state
        graph_input = {
            "messages": [
                ("human", chat_request.message)
            ],
            "resume_data": copy.deepcopy(
                chat_request.resumeData
            )
        }

        # Resume-specific checkpoint configuration
        config = {
            "configurable": {
                "thread_id": thread_id
            },
            "recursion_limit": 10
        }

        print("🚀 Running agent...")

        try:

            graph_state = await asyncio.wait_for(

                handler.agent_graph.ainvoke(
                    graph_input,
                    config=config
                ),

                timeout=30.0
            )

            print("✅ Agent completed")

        except asyncio.TimeoutError:

            print("⏱️ Request timed out")

            return ChatResponse(
                response=(
                    "Request timed out. "
                    "Please try a simpler query."
                ),
                updatedResumeData=None
            )

        # Extract final AI response
        final_message = graph_state["messages"][-1]

        if hasattr(final_message, "content"):

            content = final_message.content

            if isinstance(content, list):

                response_text = "\n".join(
                    block.get("text", "")
                    if isinstance(block, dict)
                    else str(block)
                    for block in content
                )

            else:

                response_text = str(content)

        else:

            response_text = str(final_message)

        response_text = response_text.strip()

        # Retrieve updated resume data
        updated_resume_data = graph_state.get(
            "resume_data"
        )

        # If no resume data was returned
        if not isinstance(updated_resume_data, dict):

            return ChatResponse(
                response=response_text,
                updatedResumeData=None
            )

        # Compare original data with updated data
        original_content = original_resume_data.get(
            "content",
            []
        )

        updated_content = updated_resume_data.get(
            "content",
            []
        )

        original_settings = original_resume_data.get(
            "settings",
            {}
        )

        updated_settings = updated_resume_data.get(
            "settings",
            {}
        )

        changes_detected = (
            original_content != updated_content
            or original_settings != updated_settings
        )

        if changes_detected:

            print("✅ Resume changes detected")

            return ChatResponse(
                response=response_text,
                updatedResumeData=updated_resume_data
            )

        print("ℹ️ No resume changes detected")

        return ChatResponse(
            response=response_text,
            updatedResumeData=None
        )

    except HTTPException:

        raise

    except Exception as e:

        import traceback

        print(f"❌ Error type: {type(e).__name__}")

        traceback.print_exc()

        raise HTTPException(
            status_code=500,
            detail="AI service could not complete the request"
        )


# Health Check
@app.get("/health")
async def health():

    return {
        "status": "healthy",
        "graph_ready": handler.agent_graph is not None
    }


if __name__ == "__main__":

    port = int(
        os.environ.get("PORT", 8000)
    )

    uvicorn.run(
        app,
        host="0.0.0.0",
        port=port
    )