# tools/booking_tool.py
import json
from datetime import datetime
from langchain_core.tools import tool
from database.conncetion import SessionLocal
from services.booking_service import BookingService

@tool
def book_room_execution_tool(name: str, phone: str, email: str, room_id: int, check_in_str: str, check_out_str: str) -> str:
    """
    Finalizes and executes a room booking in the database. Use this ONLY when you 
    have collected all required parameters: name, phone, email, room_id, check_in, and check_out.
    """
    try:
        check_in = datetime.strptime(check_in_str.strip(), "%Y-%m-%d").date()
        check_out = datetime.strptime(check_out_str.strip(), "%Y-%m-%d").date()
        
        with SessionLocal() as session:
            # Inject session into service layer
            booking_service = BookingService(db_session=session)
            
            # Execute business transaction logic
            res_id = booking_service.process_new_booking(
                name=name, phone=phone, email=email, 
                room_id=room_id, check_in=check_in, check_out=check_out
            )
            session.commit()
            
            return json.dumps({
                "status": "success",
                "reservation_id": res_id,
                "message": f"Successfully booked room {room_id} for {name}!"
            })
    except Exception as e:
        return json.dumps({"status": "error", "message": str(e)})
