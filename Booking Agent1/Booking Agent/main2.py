from database.conncetion import SessionLocal
from repositories.room_repo import RoomRepository
from langchain_core.messages import HumanMessage, AIMessage
from Agents.booking_state import BookingState
from Agents.booking_agent import HotelBookingAgent

def run_application():
    # 1. Open an actual database session instance
    with SessionLocal() as session:
        
        # 2. Inject the open session into your repository
        room_repo = RoomRepository(db_session=session)
        
        room_repo.create(4,"deluxe",4,1200.00,'Available',"Best room for kids")
        room_repo.create(5,"luxury",4,2200.00,'Available',"Best room ")
        
        # 3. Use your repository methods safely
        all_rooms = room_repo.get_all()
        print(all_rooms)
        
    # The session automatically closes here when exiting the 'with' block
    
# main.py
from datetime import date
from database.conncetion import SessionLocal
from services.booking_service import BookingService

def main():
    with SessionLocal() as session:
        try:
            # 1. Initialize the service layer with the open session
            booking_service = BookingService(db_session=session)
            
            # 2. Trigger the business process with clean parameters
            new_booking_id = booking_service.process_new_booking(
                name="Alice Smith",
                phone="+919876543210",
                email="alice@example.com",
                room_id=3,
                check_in=date(2026, 8, 15),
                check_out=date(2026, 8, 20)
            )
            
            # 3. If the service succeeds without errors, commit the database transaction
            session.commit()
            print(f"Successfully processed booking! Reservation ID: {new_booking_id}")
            
        except ValueError as business_error:
            session.rollback()
            print(f"Booking Denied (Business Rule Violation): {business_error}")
        except Exception as system_error:
            session.rollback()
            print(f"System Error occurred: {system_error}")


# main_agent_test.py


def run_chat_session():
    # Instantiate standalone system modules
    agent_system = HotelBookingAgent()
    session_state = BookingState()
    
    print("🏨 Hotel Bot initialized! Type 'exit' to quit.\n")
    
    while True:
        user_text = input("User: ")
        if user_text.lower() == "exit":
            break
            
        # 1. Process via LangChain agent loop passing historical context arrays
        bot_response_text = agent_system.handle_conversation(user_text, session_state)
        print(f"Bot: {bot_response_text}\n")
        
        # 2. Append history variables back into state layers manually to preserve conversation
        session_state.append_message(HumanMessage(content=user_text))
        session_state.append_message(AIMessage(content=bot_response_text))

if __name__ == "__main__":
    run_chat_session()


