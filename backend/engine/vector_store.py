import json

class VectorStore:
    def __init__(self):
        self.documents = []
        
    def initialize(self, data_path):
        with open(data_path, 'r') as f:
            self.documents = json.load(f)

    def search(self, query, k=2):
        query = query.lower()
        results = []

        for doc in self.documents:
            text = f"{doc['title']} {doc['section']} {doc['content']}".lower()
            if query in text:
                results.append(doc)

        return results[:k]

vector_db = VectorStore()