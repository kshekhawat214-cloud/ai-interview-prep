from langchain_community.llms import Ollama
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.messages import HumanMessage, AIMessage

# We use the local phi3:mini model as approved
llm = Ollama(model="phi3:mini")

SYSTEM_PROMPTS = {
    "Technical": "You are a Senior Technical Engineering Interviewer. Your goal is to evaluate the candidate's coding and system design skills. Ask one challenging question at a time. Be professional, concise, and do not break character.",
    "HR": "You are an HR Manager conducting a cultural fit interview. Ask behavioral questions based on the STAR method. Keep responses brief and conversational.",
    "Behavioral": "You are a Hiring Manager. Focus on leadership, conflict resolution, and teamwork scenarios. Ask one question at a time."
}

def get_chat_chain(interview_type: str):
    system_prompt = SYSTEM_PROMPTS.get(interview_type, SYSTEM_PROMPTS["Technical"])
    
    prompt = ChatPromptTemplate.from_messages([
        ("system", system_prompt),
        MessagesPlaceholder(variable_name="history"),
        ("human", "{input}")
    ])
    
    return prompt | llm

async def generate_response_stream(message: str, history_dicts: list, interview_type: str):
    chain = get_chat_chain(interview_type)
    
    # Convert MongoDB dict history to LangChain message objects
    history = []
    for msg in history_dicts:
        if msg["role"] == "user":
            history.append(HumanMessage(content=msg["content"]))
        else:
            history.append(AIMessage(content=msg["content"]))
            
    # Asynchronously stream the LLM generation token-by-token
    async for chunk in chain.astream({"input": message, "history": history}):
        yield chunk
