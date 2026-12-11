[USER]           [FRONTEND]              [BACKEND]                [DATABASE]              [AI SERVICE]
 Next.js UI      Vercel (Next.js)       Render (Node.js)          MongoDB Atlas         Render (FastAPI)
     |                  |                      |                        |                       |
     | 1. Clicks button |                      |                        |                       |
     |----------------->|                      |                        |                       |
     |                  | 2. POST Request      |                        |                       |
     |                  | (Prompt + JWT)       |                        |                       |
     |                  |--------------------->|                        |                       |
     |                  |                      | 3. Validate Token      |                       |
     |                  |                      |----------------------->|                       |
     |                  |                      | 4. Return User Data    |                       |
     |                  |                      |<-----------------------|                       |
     |                  |                      |                        |                       |
     |                  |                      | 5. Forward Payload     |                       |
     |                  |                      | (JSON: Prompt + State) |                       |
     |                  |                      |----------------------------------------------->|
     |                  |                      |                        |                       | 6. Initialize LangGraph
     |                  |                      |                        |                       |    (AgentState created)
     |                  |                      |                        |                       |
     |                  |                      |                        |                       | 7. LLM Inference (Gemini)
     |                  |                      |                        |                       |    (Agent Node -> Tool Call)
     |                  |                      |                        |                       |
     |                  |                      |                        |                       | 8. Execute Python Tool
     |                  |                      |                        |                       |    (Mutates resume_data)
     |                  |                      |                        |                       |
     |                  |                      |                        |                       | 9. Cyclic Verification
     |                  |                      |                        |                       |    (Graph routes to END)
     |                  |                      |                        |                       |
     |                  |                      | 10. Return New JSON    |                       |
     |                  |                      |<-----------------------------------------------|
     |                  |                      |                        |                       |
     |                  |                      | 11. Overwrite Doc      |                       |
     |                  |                      |----------------------->|                       |
     |                  |                      | 12. Confirm Save       |                       |
     |                  |                      |<-----------------------|                       |
     |                  |                      |                        |                       |
     |                  | 13. HTTP 200 OK      |                        |                       |
     |                  | (Updated JSON)       |                        |                       |
     |                  |<---------------------|                        |                       |
     |                  |                      |                        |                       |
     | 14. UI Hydrates  |                      |                        |                       |
     |<-----------------|                      |                        |                       |
     |                  |                      |                        |                       |