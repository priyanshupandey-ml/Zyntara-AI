import os
from dotenv import load_dotenv
from langchain.agents import create_agent
from langchain_groq import ChatGroq

# Internal module imports
from Agents.booking_state import BookingState
from tools.bookings.check_avail import find_available_rooms_tool
from tools.bookings.book_tool import book_room_execution_tool

load_dotenv()

class HotelBookingAgent:
    def __init__(self):
        # 1. Use the new standard orchestration structure
        # LangChain v1 handles the prompt wrapping internally via 'system_prompt'
        self.agent = create_agent(
            model=ChatGroq(model="openai/gpt-oss-20b",temperature=0.0,), # Can also use string identifiers if configured
            tools=[find_available_rooms_tool, book_room_execution_tool],
            system_prompt="""You are an expert Hotel Booking Assistant. Your primary goal is to help users find open rooms and execute bookings smoothly.

            Follow this operational workflow strictly:
            1. If the user wants to check room availability, you MUST ask for check-in and check-out dates if they aren't provided. Use 'find_available_rooms_tool' to search.
            2. Present the available options (room type, ID, price) to the user clearly.Check database clearly do not display rooms whose status is booked.
            3. To finalize a booking, you must collect: guest name, email, phone number, and a chosen room_id.
            4. Once ALL parameters are present, call 'book_room_execution_tool' to secure the transaction.
            5. Always maintain a helpful, welcoming, and professional conversational tone."""
        )

    def handle_conversation(self, user_input: str, state: BookingState) -> str:
        """
        Processes conversation against the new v1 compiled loop framework.
        """          
        # Append the new user text to your persistent state model
        from langchain_core.messages import HumanMessage
        state.append_message(HumanMessage(content=user_input))

         # 2. Invoke the agent framework (Expects a dictionary back)
        result = self.agent.invoke({
            "messages": state.messages
        })
        
        # 3. FIX: Safely pull the absolute last AI response message from the dict array
        final_ai_message = result["messages"][-1]
        
        # 4. Save the text response to your memory state to keep the log synchronized
        state.append_message(final_ai_message)
        
        # 5. Return the clean text block string out to your chat interface
        return final_ai_message.content
