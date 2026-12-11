import asyncio
import uuid
import os                  # <-- ADD THIS
from dotenv import load_dotenv # <-- ADD THIS
from langchain_core.messages import HumanMessage, ToolMessage, AIMessage

# We import the graph builder from our app structure
from app.agent.handler import create_resume_graph

# Load environment variables from the .env file
load_dotenv()

async def main():
    """Main function to run the console-based chat."""
    print("--- AI Resume Assistant Console ---")
    print("Type 'exit' to end the conversation.")
    
    # Each run of this script is a new conversation.
    conversation_id = str(uuid.uuid4())
    print(f"New Conversation ID: {conversation_id}")
    
    # The state is kept in memory for the duration of the chat session.
    state = {"messages": []}
    
    graph = create_resume_graph()   

    while True:
        user_input = input("\nYou: ")
        if user_input.lower() == 'exit':
            print("Goodbye!")
            break
            
        # Add the user's message to the state
        state["messages"].append(HumanMessage(content=user_input))
        
        # Invoke the agent graph
        print("AI is thinking...")
        final_state = await graph.ainvoke(state)
        
        # Update our local state with the result of the graph run
        state = final_state
        
        # Find the last message to display to the user
        final_message = state['messages'][-1]
        
        if isinstance(final_message, ToolMessage):
            # If the last action was a tool that asks a question, display its output
            print(f"\nAI: {final_message.content}")
        elif isinstance(final_message, AIMessage):
            # If the last action was a direct AI answer, display its content
            print(f"\nAI: {final_message.content}")

if __name__ == "__main__":
    asyncio.run(main())