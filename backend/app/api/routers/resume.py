from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from app.services.resume_analyzer import analyze_resume
import tempfile
import os
import jwt
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from app.core.security import SECRET_KEY, ALGORITHM

router = APIRouter()
security = HTTPBearer()

def get_current_user_id(credentials: HTTPAuthorizationCredentials = Depends(security)) -> str:
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid authentication credentials")
        return user_id
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid authentication credentials")

@router.post("/upload")
async def upload_resume(file: UploadFile = File(...), user_id: str = Depends(get_current_user_id)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported")
        
    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as temp_file:
            contents = await file.read()
            temp_file.write(contents)
            temp_path = temp_file.name
            
        # Run AI Analysis via LangChain + Ollama
        analysis_result = analyze_resume(temp_path, user_id)
        
        return {"status": "success", "data": analysis_result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        if 'temp_path' in locals() and os.path.exists(temp_path):
            os.remove(temp_path)
