from datetime import date
from sqlalchemy.orm import Session
from repositories.customer_Repo import CustomerRepository
from repositories.room_repo import RoomRepository
from repositories.reservation_repo import ReservationRepository
from .availibilty_service import AvailabilityService

# Operational room states that block ALL bookings regardless of dates
UNBOOKABLE_ROOM_STATUSES = {"Maintenance", "Out of Service"}

class BookingService:
    # Pass the database session so the service can manage the main transaction
    def __init__(self, db_session: Session):
        self.db = db_session
        # Set up repositories for internal use
        self.customer_repo = CustomerRepository(db_session)
        self.room_repo = RoomRepository(db_session)
        self.reservation_repo = ReservationRepository(db_session)
        # Set up internal helper services
        self.availability_service = AvailabilityService(self.reservation_repo)

    def process_new_booking(self, name: str, phone: str, email: str, room_id: int, check_in: date, check_out: date) -> int:
        """Main Business Flow: Combines registration and booking rules securely."""
        
        # Step A: Validate the room exists, is in service, and is free for the dates
        room = self.room_repo.get_by_id(room_id)
        if room is None:
            raise ValueError(f"Room {room_id} does not exist.")
        if room.get("status") in UNBOOKABLE_ROOM_STATUSES:
            raise ValueError("The selected room is not in service.")
        if not self.availability_service.is_room_available(room_id, check_in, check_out):
            raise ValueError("The selected room is not available for these dates.")

        # Step B: Create a customer account or check if they exist
        existing_customer = self.customer_repo.get_by_email(email)
        if existing_customer:
            customer_id = existing_customer["id"]
        else:
            customer_id = self.customer_repo.create(name, phone, email)

        # Step C: Create the reservation. Room.status is NOT changed: availability is
        # per date range (from reservations), so one booking must not hide the room
        # for every other date.
        reservation_id = self.reservation_repo.create(room_id, customer_id, check_in, check_out)

        # Returns the ID to let the outer layer handle the session.commit()
        return reservation_id