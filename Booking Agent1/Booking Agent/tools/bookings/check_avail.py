import json
from datetime import date, datetime
from langchain_core.tools import tool
from database.conncetion import SessionLocal
from repositories.room_repo import RoomRepository
from repositories.reservation_repo import ReservationRepository
from services.availibilty_service import AvailabilityService
from services.booking_service import UNBOOKABLE_ROOM_STATUSES

class DateEncoder(json.JSONEncoder):
    def default(self, obj):
        if isinstance(obj, (date, datetime)):
            return obj.isoformat()
        return super().default(obj)

@tool
def find_available_rooms_tool(check_in_str: str, check_out_str: str) -> str:
    """
    Finds and returns a list of all hotel rooms that are vacant and available 
    for a specific date range. Use this when a user asks what rooms are open or free.
    
    Args:
        check_in_str (str): The check-in date in 'YYYY-MM-DD' format.
        check_out_str (str): The check-out date in 'YYYY-MM-DD' format.
        
    Returns:
        str: A JSON string containing an array of available rooms or an error message.
    """
    try:
        # 1. Parse string dates from the AI into Python date objects
        check_in = datetime.strptime(check_in_str.strip(), "%Y-%m-%d").date()
        check_out = datetime.strptime(check_out_str.strip(), "%Y-%m-%d").date()
        
        # 2. Open a database session
        with SessionLocal() as session:
            # 3. Instantiate repositories and services
            room_repo = RoomRepository(db_session=session)
            reservation_repo = ReservationRepository(db_session=session)
            availability_service = AvailabilityService(reservation_repo=reservation_repo)
            
            # 4. Fetch ALL rooms from the database
            all_rooms = room_repo.get_all()
            available_rooms = []
            
            # 5. Business Logic Loop: Check availability for each room
            for room in all_rooms:
                # Skip only rooms taken out of service; date conflicts are handled
                # by the reservation check below (room.status is not per-date).
                if room.get("status") in UNBOOKABLE_ROOM_STATUSES:
                    continue
                # room is a dict because you built tables manually
                room_id = room["id"]
                
                if availability_service.is_room_available(room_id, check_in, check_out):
                    available_rooms.append({
                        "room_id": room["id"],
                        "room_number": room["room_number"],
                        "room_type": room["room_type"],
                        "capacity": room["capacity"],
                        "price_per_night": float(room["base_price"]),
                        "description": room.get("description", "")
                    })
            
            # 6. Return the clean list to the LLM
            response_data = {
                "status": "success",
                "check_in": check_in,
                "check_out": check_out,
                "total_found": len(available_rooms),
                "available_rooms": available_rooms
            }
            return json.dumps(response_data, cls=DateEncoder)

    except ValueError as business_or_parse_error:
        return json.dumps({
            "status": "error",
            "error_type": "ValidationError",
            "message": str(business_or_parse_error)
        })
    except Exception as system_error:
        return json.dumps({
            "status": "error",
            "error_type": "SystemError",
            "message": "Could not fetch availability due to a system error."
        })
