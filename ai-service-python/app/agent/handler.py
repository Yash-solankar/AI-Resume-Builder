import os
from langgraph.graph import StateGraph, END
from langgraph.prebuilt import tools_condition
from langchain_core.messages import SystemMessage, ToolMessage, AIMessage
from langchain_google_genai import ChatGoogleGenerativeAI

'''

    why langgraph is best than the langchain ? and why we are using it?
        standard langchain is greate for the simple chatbot but langgraph is best for the complex chatbot with multiple tools and state management.

        in this we are using a langgraph for the state management and tool execution.


        StateGraph: This is the board game itself. You initialize it by giving it a "State" (in your case, AgentState). The State is the memory. As the AI moves from step to step, it carries this State with it, updating it along the way.

'''

from app.agent.state import AgentState
from app.agent.prompts import SYSTEM_PROMPT
from app.agent.tools import create_tool_executor

# Initialize LLM
llm = ChatGoogleGenerativeAI(
    model="gemini-2.5-flash",
    google_api_key=os.environ.get("GEMINI_API_KEY"),
    temperature=0.7,
    convert_system_message_to_human=True
)

llm_tools, tool_invoker = create_tool_executor()
llm_with_tools = llm.bind_tools(llm_tools)

checkpoint_saver = None
agent_graph = None

async def agent_node(state: AgentState):
    """Main agent node"""
    messages = state['messages']
    
    # Add system prompt
    if not any(isinstance(m, SystemMessage) for m in messages):
         messages = [SystemMessage(content=SYSTEM_PROMPT)] + messages
    
    try:
        response = await llm_with_tools.ainvoke(messages)
        return {"messages": [response]}
    except Exception as e:
        print(f"❌ Agent error: {e}")
        error_msg = AIMessage(content=f"I encountered an error: {str(e)}. Please try again.")
        return {"messages": [error_msg]}

async def tool_node(state: AgentState):
    """Tool execution node - CRITICAL: This must return state updates"""
    last_message = state["messages"][-1]
    tool_calls = getattr(last_message, 'tool_calls', [])
    
    if not tool_calls:
        return {"messages": []}
    
    tool_messages = []
    updated_resume_data = state.get("resume_data")  # Start with current state
    
    for call in tool_calls:
        try:
            print(f"\n🔧 Tool: {call.get('name')}")
            
            # Create a mutable state dict for the tool
            tool_state = {
                "resume_data": updated_resume_data,
                "messages": state["messages"]
            }
            
            # Execute tool (it will modify tool_state["resume_data"])
            result = tool_invoker(tool_state, call)
            
            # Get the potentially modified resume data
            updated_resume_data = tool_state.get("resume_data")
            
            tool_msg = ToolMessage(
                content=str(result),
                tool_call_id=call.get('id', ''),
                name=call.get('name', '')
            )
            tool_messages.append(tool_msg)
        except Exception as e:
            print(f"❌ Tool execution error: {e}")
            tool_msg = ToolMessage(
                content=f"Error: {str(e)}",
                tool_call_id=call.get('id', ''),
                name=call.get('name', '')
            )
            tool_messages.append(tool_msg)
    
    # CRITICAL: Return both messages AND updated resume_data
    print(f"\n📤 TOOL_NODE returning updated state")
    return {
        "messages": tool_messages,
        "resume_data": updated_resume_data
    }

def create_graph_builder():
    """Create the graph builder"""
    graph_builder = StateGraph(AgentState)
    
    graph_builder.add_node("agent", agent_node)
    graph_builder.add_node("tools", tool_node)
    
    graph_builder.set_entry_point("agent")
    
    graph_builder.add_conditional_edges(
        "agent",
        tools_condition,
        {"tools": "tools", END: END}
    )
    
    graph_builder.add_edge("tools", "agent")
    
    return graph_builder

def create_graph():
    """Create and compile the agent graph"""
    return create_graph_builder().compile()
