# agents/booking_state.py
from typing import List, Optional
from pydantic import BaseModel, Field
from langchain_core.messages import BaseMessage

class BookingState(BaseModel):
    """
    Tracks conversational memory and extracted business slots 
    for the hotel booking agent system.
    """
    messages: List[BaseMessage] = Field(default_factory=list)
    
    check_in: Optional[str] = Field(default=None)
    check_out: Optional[str] = Field(default=None)
    room_type: Optional[str] = Field(default=None)
    guest_name: Optional[str] = Field(default=None)
    guest_email: Optional[str] = Field(default=None)
    guest_phone: Optional[str] = Field(default=None)
    room_id: Optional[int] = Field(default=None)

    # 🛠️ ENSURE THIS FUNCTION IS NESTED INSIDE THE CLASS BLOCK:
    def append_message(self, message: BaseMessage):
        """Helper method to append new messages to the chat history array."""
        self.messages.append(message)
