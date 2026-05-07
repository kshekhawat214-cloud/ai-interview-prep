import PyPDF2
from langchain_core.prompts import PromptTemplate
from langchain_community.llms import Ollama
from app.core.vector_db import vector_store
from bson import ObjectId

# Initialize Ollama LLM for analysis
llm = Ollama(model="phi3:mini")

def extract_text_from_pdf(file_path: str) -> str:
    text = ""
    with open(file_path, "rb") as f:
        reader = PyPDF2.PdfReader(f)
        for page in reader.pages:
            if page.extract_text():
                text += page.extract_text() + "\n"
    return text

def analyze_resume(file_path: str, user_id: str):
    # 1. Extract text from PDF
    raw_text = extract_text_from_pdf(file_path)
    
    # 2. Store in Vector DB for future memory retrieval (RAG)
    collection = vector_store.get_collection(f"user_{user_id}_resumes")
    doc_id = str(ObjectId())
    collection.add(
        documents=[raw_text],
        metadatas=[{"source": "resume_upload", "type": "resume_raw_text"}],
        ids=[doc_id]
    )
    
    # 3. Analyze with LangChain and Local LLM (Ollama)
    prompt_template = PromptTemplate(
        input_variables=["resume_text"],
        template="""You are an expert technical recruiter and AI Interview Evaluator.
Please analyze the following resume and extract the candidate's core skills, experience level, and potential areas of improvement or weaknesses that could be asked about in an interview.

Format your output as a structured JSON object exactly like this:
{{
    "skills": ["skill1", "skill2"],
    "experience_level": "Junior/Mid/Senior",
    "summary": "Brief summary",
    "potential_questions": ["q1", "q2"]
}}

Resume:
{resume_text}

JSON Output:"""
    )
    
    chain = prompt_template | llm
    
    # We slice the text if it's too massive, but local models usually handle a few pages fine.
    result = chain.invoke({"resume_text": raw_text[:4000]}) 
    
    return {"raw_analysis": result, "document_id": doc_id}
