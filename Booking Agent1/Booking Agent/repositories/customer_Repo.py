from typing import List, Optional, Dict, Any
from sqlalchemy import text
from sqlalchemy.orm import Session

class CustomerRepository:
    def __init__(self, db_session: Session):
        """Initializes the repository with an injected database session."""
        self.db = db_session

    def create(self, name: str, phone: str, email: str) -> int:
        """Inserts a new customer. Returns the newly generated customer ID."""
        sql = text("""
            INSERT INTO customers (name, phone, email)
            VALUES (:name, :phone, :email)
            RETURNING id;
        """)
        result = self.db.execute(sql, {
            "name": name,
            "phone": phone,
            "email": email
        })
        return result.scalar()

    def get_by_id(self, customer_id: int) -> Optional[Dict[str, Any]]:
        """Fetches a single customer by their unique ID."""
        sql = text("SELECT * FROM customers WHERE id = :id;")
        result = self.db.execute(sql, {"id": customer_id}).mappings().first()
        return dict(result) if result else None

    def get_by_email(self, email: str) -> Optional[Dict[str, Any]]:
        """Fetches a customer profile using their unique email address."""
        sql = text("SELECT * FROM customers WHERE email = :email;")
        result = self.db.execute(sql, {"email": email}).mappings().first()
        return dict(result) if result else None

    def get_all(self) -> List[Dict[str, Any]]:
        """Retrieves a list of all registered customers."""
        sql = text("SELECT * FROM customers ORDER BY name ASC;")
        result = self.db.execute(sql).mappings().all()
        return [dict(row) for row in result]

    def update_contact(self, customer_id: int, phone: str, email: str) -> bool:
        """Updates the contact phone and email details for a specific customer."""
        sql = text("""
            UPDATE customers 
            SET phone = :phone, email = :email 
            WHERE id = :id;
        """)
        result = self.db.execute(sql, {"phone": phone, "email": email, "id": customer_id})
        return result.rowcount > 0

    def delete(self, customer_id: int) -> bool:
        """
        Removes a customer from the database. 
        Note: Will fail if the customer has existing active reservations due to RESTRICT constraints.
        """
        sql = text("DELETE FROM customers WHERE id = :id;")
        result = self.db.execute(sql, {"id": customer_id})
        return result.rowcount > 0