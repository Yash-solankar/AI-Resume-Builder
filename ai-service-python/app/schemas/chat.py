from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional

class ChatHistory(BaseModel):
    role: str
    content: str

class PendingAction(BaseModel):
    """Represents an action that requires user approval"""
    action_id: str
    tool_name: str
    category: str
    description: str
    impact: str
    args: Dict[str, Any]

class ChatRequest(BaseModel):
    message: str
    history: List[ChatHistory] = Field(default_factory=list)
    resumeData: Dict[str, Any] = Field(..., description="The full JSON object of the user's current resume.")
    approvedActionId: Optional[str] = Field(None, description="ID of action user approved (for continuing after approval)")

class ChatResponse(BaseModel):
    response: str
    updatedResumeData: Optional[Dict[str, Any]] = Field(None, description="The full resume object, sent *only* if the AI agent modified it.")
    pendingAction: Optional[PendingAction] = Field(None, description="Action that requires user approval before proceeding")
    requiresApproval: bool = Field(False, description="Whether the response requires user approval to proceed")