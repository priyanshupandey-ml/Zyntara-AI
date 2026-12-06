from datetime import date
from repositories.reservation_repo import ReservationRepository 

class AvailabilityService:
    # Inject the repository here
    def __init__(self, reservation_repo: ReservationRepository):
        self.reservation_repo = reservation_repo

    def is_room_available(self, room_id: int, check_in: date, check_out: date) -> bool:
        """Business Logic: Validates dates and checks repository data."""
        if check_in >= check_out:
            raise ValueError("Check-in date must be before the check-out date.")
            
        if check_in < date.today():
            raise ValueError("Cannot book a room in the past.")

        # Ask the repository for raw conflicts
        conflicts = self.reservation_repo.get_overlapping_reservations(room_id, check_in, check_out)
        
        # Make the business decision based on database results
        return len(conflicts) == 0