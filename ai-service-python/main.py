import os
import uvicorn
import asyncio
import json
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from contextlib import asynccontextmanager

load_dotenv()

from app.agent import handler
from app.schemas.chat import ChatRequest, ChatResponse
from langgraph.checkpoint.sqlite.aio import AsyncSqliteSaver

@asynccontextmanager
async def lifespan(app: FastAPI):
    print("🚀 Starting AI service...")
    
    async with AsyncSqliteSaver.from_conn_string("checkpoints.db") as checkpointer:
        handler.checkpoint_saver = checkpointer
        graph_builder = handler.create_graph_builder()
        handler.agent_graph = graph_builder.compile(checkpointer=checkpointer)
        
        print("✅ Service ready")
        yield
        print("🛑 Shutting down...")

app = FastAPI(title="AI Resume Builder", lifespan=lifespan)

origins = os.environ.get("CORS_ORIGINS", "http://localhost:3000,http://localhost:5001").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/chat", response_model=ChatResponse)
async def chat(chat_request: ChatRequest):
    try:
        thread_id = chat_request.resumeData.get("_id") or chat_request.resumeData.get("id", "default")
        
        print(f"\n{'='*60}")
        print(f"📨 Thread: {thread_id}")
        print(f"💬 Message: {chat_request.message[:80]}...")
        print(f"📦 Sections: {len(chat_request.resumeData.get('content', []))}")
        
        if handler.agent_graph is None:
            raise HTTPException(status_code=500, detail="Agent not initialized")
        
        graph_input = {
            "messages": [("human", chat_request.message)],
            "resume_data": chat_request.resumeData
        }
        
        config = {
            "configurable": {"thread_id": thread_id},
            "recursion_limit": 10
        }
        
        print(f"🚀 Running agent...")
        
        try:
            graph_state = await asyncio.wait_for(
                handler.agent_graph.ainvoke(graph_input, config=config),
                timeout=30.0
            )
            print(f"✅ Agent completed")
        except asyncio.TimeoutError:
            print("⏱️ Timeout after 30s")
            return ChatResponse(
                response="Request timed out. Please try a simpler query.",
                updatedResumeData=None
            )
        
        # Extract response
        final_message = graph_state["messages"][-1]
        
        if hasattr(final_message, 'content'):
            content = final_message.content
            if isinstance(content, list):
                response_text = '\n'.join([
                    block.get('text', '') if isinstance(block, dict) else str(block)
                    for block in content
                ])
            else:
                response_text = str(content)
        else:
            response_text = str(final_message)
        
        response_text = response_text.strip()
        print(f"💬 Response: {response_text[:100]}...")
        
        # Get updated resume data from state
        updated_resume_data = graph_state.get("resume_data")
        
        # ALWAYS check the content for changes
        original_content = chat_request.resumeData.get('content', [])
        updated_content = updated_resume_data.get('content', [])
        
        # Check if any section content changed OR new sections added
        changes_detected = False
        
        # First check if the number of sections changed (new section added/removed)
        if len(updated_content) != len(original_content):
            changes_detected = True
            print(f"✅ Section count changed: {len(original_content)} -> {len(updated_content)}")
            if len(updated_content) > len(original_content):
                new_sections = [s.get('type') for s in updated_content[len(original_content):]]
                print(f"   New sections added: {new_sections}")
        else:
            # Check if any existing section content changed
            for i, section in enumerate(updated_content):
                if i < len(original_content):
                    orig_section_content = json.dumps(original_content[i].get('content', {}), sort_keys=True)
                    upd_section_content = json.dumps(section.get('content', {}), sort_keys=True)
                    
                    if orig_section_content != upd_section_content:
                        changes_detected = True
                        section_type = section.get('type', 'unknown')
                        print(f"✅ Change detected in {section_type} section")
                        
                        # Debug the actual change
                        if section_type == 'summary':
                            orig_text = original_content[i].get('content', {}).get('text', '')
                            new_text = section.get('content', {}).get('text', '')
                            print(f"   Old: {orig_text[:50]}...")
                            print(f"   New: {new_text[:50]}...")
                        break
        
        if changes_detected:
            print("✅ Sending updated resume data to frontend")
            return ChatResponse(
                response=response_text,
                updatedResumeData=updated_resume_data
            )
        else:
            print("ℹ️ No content changes detected")
            return ChatResponse(
                response=response_text,
                updatedResumeData=None
            )

    except Exception as e:
        import traceback
        print(f"❌ Error: {e}")
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health():
    return {"status": "healthy", "graph_ready": handler.agent_graph is not None}

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
