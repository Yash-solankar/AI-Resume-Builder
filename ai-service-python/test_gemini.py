import os
import asyncio
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import HumanMessage

load_dotenv()

async def test_gemini():
    print("Testing Gemini API...")
    
    llm = ChatGoogleGenerativeAI(
        model="gemini-2.5-flash",
        google_api_key=os.environ.get("GEMINI_API_KEY"),
        temperature=0.7,
        convert_system_message_to_human=True
    )
    
    try:
        print("Sending test message...")
        response = await llm.ainvoke([HumanMessage(content="Say hello")])
        print(f"✅ Response: {response.content}")
        return True
    except Exception as e:
        print(f"❌ Error: {e}")
        return False

if __name__ == "__main__":
    success = asyncio.run(test_gemini())
    if success:
        print("\n✅ Gemini API is working!")
    else:
        print("\n❌ Gemini API failed!")