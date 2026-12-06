from datetime import date
from typing import List, Optional
from pydantic import BaseModel, EmailStr


class BookingRequest(BaseModel):
    name: str
    phone: str
    email: EmailStr
    room_id: int
    check_in: date
    check_out: date


class BookingResponse(BaseModel):
    status: str
    reservation_id: Optional[int] = None
    message: str


class AvailabilityRequest(BaseModel):
    check_in: date
    check_out: date


class RoomOption(BaseModel):
    room_id: int
    room_number: str
    room_type: str
    capacity: int
    price_per_night: float
    description: Optional[str] = None


class AvailabilityResponse(BaseModel):
    status: str
    check_in: date
    check_out: date
    total_found: int
    available_rooms: List[RoomOption]


class ChatRequest(BaseModel):
    """Request model for chat endpoint with booking agent"""
    message: str
    session_id: Optional[str] = None


class ChatResponse(BaseModel):
    """Response model for chat endpoint with booking agent"""
    status: str
    response: str
    session_id: str
