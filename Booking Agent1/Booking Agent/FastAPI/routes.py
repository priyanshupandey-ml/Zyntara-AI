import uuid
from datetime import datetime
from fastapi import APIRouter, HTTPException
from sqlalchemy.exc import SQLAlchemyError

from database.conncetion import SessionLocal
from services.booking_service import BookingService, UNBOOKABLE_ROOM_STATUSES
from repositories.room_repo import RoomRepository
from repositories.reservation_repo import ReservationRepository
from services.availibilty_service import AvailabilityService
from .schemas import AvailabilityRequest, AvailabilityResponse, BookingRequest, BookingResponse, RoomOption, ChatRequest, ChatResponse
from Agents.booking_agent import HotelBookingAgent
from Agents.booking_state import BookingState

router = APIRouter()

# In-memory session store for booking agent conversations
# In production, use Redis or a database for persistence
_session_store = {}


@router.get("/health")
def health_check():
    return {"status": "ok"}


@router.post("/availability", response_model=AvailabilityResponse)
def check_availability(payload: AvailabilityRequest):
    try:
        with SessionLocal() as session:
            room_repo = RoomRepository(db_session=session)
            reservation_repo = ReservationRepository(db_session=session)
            availability_service = AvailabilityService(reservation_repo=reservation_repo)

            available_rooms = []
            for room in room_repo.get_all():
                if room.get("status") in UNBOOKABLE_ROOM_STATUSES:
                    continue
                room_id = room["id"]
                if availability_service.is_room_available(room_id, payload.check_in, payload.check_out):
                    available_rooms.append(
                        RoomOption(
                            room_id=room["id"],
                            room_number=room["room_number"],
                            room_type=room["room_type"],
                            capacity=room["capacity"],
                            price_per_night=float(room["base_price"]),
                            description=room.get("description"),
                        )
                    )

            return AvailabilityResponse(
                status="success",
                check_in=payload.check_in,
                check_out=payload.check_out,
                total_found=len(available_rooms),
                available_rooms=available_rooms,
            )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except SQLAlchemyError as exc:
        raise HTTPException(status_code=500, detail=f"Database error: {exc}") from exc


@router.post("/bookings", response_model=BookingResponse)
def create_booking(payload: BookingRequest):
    try:
        with SessionLocal() as session:
            booking_service = BookingService(db_session=session)
            reservation_id = booking_service.process_new_booking(
                name=payload.name,
                phone=payload.phone,
                email=str(payload.email),
                room_id=payload.room_id,
                check_in=payload.check_in,
                check_out=payload.check_out,
            )
            session.commit()

            return BookingResponse(
                status="success",
                reservation_id=reservation_id,
                message=f"Booking confirmed for {payload.name}",
            )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except SQLAlchemyError as exc:
        raise HTTPException(status_code=500, detail=f"Database error: {exc}") from exc


@router.post("/chat", response_model=ChatResponse)
def chat_with_booking_agent(payload: ChatRequest):
    """
    Chat endpoint that processes user messages through the hotel booking agent.
    
    Returns:
        ChatResponse with status, agent response, and session_id in JSON format
    """
    try:
        # Generate session_id if not provided
        session_id = payload.session_id or str(uuid.uuid4())
        
        # Initialize or retrieve existing session state
        if session_id not in _session_store:
            _session_store[session_id] = {
                "agent": HotelBookingAgent(),
                "state": BookingState(),
                "created_at": datetime.now()
            }
        
        session_data = _session_store[session_id]
        
        # Process the user message through the booking agent
        agent = session_data["agent"]
        state = session_data["state"]
        
        response = agent.handle_conversation(payload.message, state)
        
        return ChatResponse(
            status="success",
            response=response,
            session_id=session_id
        )
    
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Agent error: {str(exc)}") from exc
