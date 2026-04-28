from google import genai
import os
from dotenv import load_dotenv

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def list_models():
    models = client.models.list()

    available_models = []
    for model in models:
        available_models.append(model.name)

    return available_models


# Run this manually
if __name__ == "__main__":
    print(list_models())