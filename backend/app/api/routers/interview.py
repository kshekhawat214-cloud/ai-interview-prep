from fastapi import APIRouter, WebSocket, WebSocketDisconnect, HTTPException
from app.core.db import db
from app.services.interview_agent import generate_response_stream
from bson import ObjectId
from pydantic import BaseModel

router = APIRouter()

class CreateSession(BaseModel):
    title: str
    type: str

@router.post("/session")
async def create_session(session: CreateSession):
    # For a real production app, we would extract the user_id from the JWT header.
    # For local execution, we attach this to a default user.
    new_session = {
        "user_id": "default_user_123",
        "title": session.title,
        "type": session.type,
        "history": [
            {"role": "ai", "content": f"Hello! I am your {session.type} interviewer. Are you ready to begin?"}
        ]
    }
    result = await db.db["interviews"].insert_one(new_session)
    return {"session_id": str(result.inserted_id)}

@router.get("/sessions")
async def get_sessions():
    cursor = db.db["interviews"].find({"user_id": "default_user_123"}).sort("_id", -1)
    sessions = await cursor.to_list(length=100)
    for s in sessions:
        s["_id"] = str(s["_id"])
    return {"sessions": sessions}

@router.get("/session/{session_id}")
async def get_session(session_id: str):
    session = await db.db["interviews"].find_one({"_id": ObjectId(session_id)})
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")
    session["_id"] = str(session["_id"])
    return session

@router.websocket("/ws/{session_id}")
async def interview_websocket(websocket: WebSocket, session_id: str):
    await websocket.accept()
    
    collection = db.db["interviews"]
    session = await collection.find_one({"_id": ObjectId(session_id)})
    
    if not session:
        await websocket.close(code=1008)
        return
        
    history = session.get("history", [])
    interview_type = session.get("type", "Technical")

    try:
        while True:
            # Wait for user message
            user_msg = await websocket.receive_text()
            
            # Save user message to memory
            history.append({"role": "user", "content": user_msg})
            
            # Stream AI response
            full_ai_response = ""
            async for chunk in generate_response_stream(user_msg, history[:-1], interview_type):
                await websocket.send_text(chunk)
                full_ai_response += chunk
                
            # Signal the frontend that the stream is complete
            await websocket.send_text("[DONE]")
            
            # Save AI's full message to memory
            history.append({"role": "ai", "content": full_ai_response})
            
            # Persist updated history to MongoDB
            await collection.update_one(
                {"_id": ObjectId(session_id)},
                {"$set": {"history": history}}
            )
            
    except WebSocketDisconnect:
        print(f"Client disconnected from interview session {session_id}")
