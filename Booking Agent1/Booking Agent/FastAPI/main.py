import os

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Import from your local routes.py file instead of fastapi.routes
from .routes import router

load_dotenv()

app = FastAPI(title="Hotel Booking Agent API", version="1.0.0")
app.include_router(router, prefix="/api")

# Allowed origins for CORS: local dev + any deployed frontend listed in
# CORS_ORIGINS (comma-separated), e.g. https://zyntara.vercel.app
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    *[o.strip().rstrip("/") for o in os.getenv("CORS_ORIGINS", "").split(",") if o.strip()],
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# if __name__ == "__main__":
#     import uvicorn

#     uvicorn.run("FastAPI.main:app", host="0.0.0.0", port=8000, reload=True)
