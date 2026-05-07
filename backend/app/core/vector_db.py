import chromadb
from langchain_community.embeddings import OllamaEmbeddings
import os

class VectorStore:
    def __init__(self):
        # Store vector db persistently in backend/chroma_data
        os.makedirs("./chroma_data", exist_ok=True)
        self.chroma_client = chromadb.PersistentClient(path="./chroma_data")
        
        # We use a lightweight local model like phi3:mini for embeddings
        self.embeddings = OllamaEmbeddings(model="phi3:mini") 
        
    def get_collection(self, collection_name: str):
        return self.chroma_client.get_or_create_collection(name=collection_name)

vector_store = VectorStore()
