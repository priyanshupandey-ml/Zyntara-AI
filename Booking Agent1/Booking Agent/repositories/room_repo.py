from typing import List, Optional
from sqlalchemy import MetaData, Table,text
from sqlalchemy.orm import Session

class RoomRepository:
    def __init__(self, db_session: Session):
        self.db = db_session
        
        # 1. Bind metadata to the session's database connection
        self.metadata = MetaData()
        
        # 2. Reflect the existing 'rooms' table structure from PostgreSQL
        self.rooms_table = Table('rooms', self.metadata, autoload_with=db_session.bind)

    def get_by_id(self, room_id: int) -> Optional[dict]:
        """Fetches a specific room by ID and returns it as a dictionary."""
        query = self.rooms_table.select().where(self.rooms_table.c.id == room_id)
        result = self.db.execute(query).mappings().first()
        return dict(result) if result else None

    def get_all(self) -> List[dict]:
        """Fetches all rooms from the database."""
        query = self.rooms_table.select()
        result = self.db.execute(query).mappings().all()
        return [dict(row) for row in result]
    def get_by_id(self, room_id: int) -> Optional[dict]:
        """Fetches a specific room by its primary key ID."""
        sql = text("SELECT * FROM rooms WHERE id = :id;")
        result = self.db.execute(sql, {"id": room_id}).mappings().first()
        return dict(result) if result else None
    
    def update_status(self, room_id: int, new_status: str) -> bool:
        """
        Updates the operational status of a specific room (e.g., 'Available', 'Booked', 'Maintenance').
        Returns True if a row was updated, False if the room_id does not exist.
        """
        sql = text("""
            UPDATE rooms 
            SET status = :status 
            WHERE id = :id;
        """)
        
        result = self.db.execute(sql, {
            "status": new_status,
            "id": room_id
        })
        
        # result.rowcount returns the number of rows affected by the UPDATE query
        return result.rowcount > 0

    def create(self, room_number: str, room_type: str, capacity: int, base_price: float, status: str, description: str = None) -> int:
        """Inserts a new room and returns the generated primary key ID."""
        stmt = self.rooms_table.insert().values(
            room_number=room_number,
            room_type=room_type,
            capacity=capacity,
            base_price=base_price,
            status=status,
            description=description
        )
        result = self.db.execute(stmt)
        self.db.commit()
        return result.inserted_primary_key[0]