from datetime import date
from typing import List, Dict, Any
from sqlalchemy import text
from sqlalchemy.orm import Session

class ReservationRepository:
    def __init__(self, db_session: Session):
        self.db = db_session

    def create(self, room_id: int, customer_id: int, check_in: date, check_out: date) -> int:
        sql = text("""
            INSERT INTO reservations (room_id, customer_id, check_in, check_out, booking_status)
            VALUES (:room_id, :customer_id, :check_in, :check_out, 'Pending')
            RETURNING id;
        """)
        result = self.db.execute(sql, {"room_id": room_id, "customer_id": customer_id, "check_in": check_in, "check_out": check_out})
        return result.scalar()

    def get_overlapping_reservations(self, room_id: int, check_in: date, check_out: date) -> List[Dict[str, Any]]:
        """Just fetches raw conflicting rows. No logic decisions here."""
        sql = text("""
            SELECT id, booking_status FROM reservations
            WHERE room_id = :room_id
              AND booking_status != 'Cancelled'
              AND (check_in <= :check_out AND check_out >= :check_in);
        """)
        result = self.db.execute(sql, {"room_id": room_id, "check_in": check_in, "check_out": check_out}).mappings().all()
        return [dict(row) for row in result]