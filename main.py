from fastapi import FastAPI
from pydantic import BaseModel
from llm import generate_sql, generate_insight_llm
from cache import get_cache, set_cache
from db_utils import execute_sql
from fastapi.middleware.cors import CORSMiddleware
from fastapi import UploadFile, File
import csv
from datetime import datetime
import sqlite3

class QueryRequest(BaseModel):
    user_id: int
    question: str

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ------------------ Helper Functions ------------------

def format_result(result):
    if not result or result == [(None,)]:
        return "No data found"

    if len(result[0]) == 1:
        return result[0][0]

    return result


def is_safe_sql(sql):
    forbidden = ["DROP", "DELETE", "UPDATE", "INSERT"]

    for word in forbidden:
        if word in sql.upper():
            return False

    return True

# ------------------ Routes ------------------

@app.get("/")
def home():
    return {"message": "Hello, World!"}


@app.get('/test-db')
def test_db():
    conn = sqlite3.connect('transactions.db')
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM transactions")
    data = cursor.fetchall()

    conn.close()
    return {"data": data}


@app.post("/query")
def query(request: QueryRequest):
    try:
        cache_key = f"{request.user_id}:{request.question}"

        # Step 0: Cache check
        cached_response = get_cache(cache_key)
        if cached_response:
            return {
                "source": "cache",
                **cached_response
            }

        # Step 1: Generate SQL
        sql = generate_sql(request.question, request.user_id)

        # ✅ Fallback if LLM fails
        if "ERROR" in sql:
            sql = f"SELECT * FROM transactions WHERE user_id = {request.user_id}"

        # Step 2: Safety check
        if not is_safe_sql(sql):
            return {"error": "Unsafe query detected"}

        # Step 3: Execute SQL
        result = execute_sql(sql)

        if isinstance(result, str):
            return {"error": result}

        # Step 4: Format result
        formatted_result = format_result(result)

        # Step 5: Insight generation (safe fallback)
        insight = generate_insight_llm(request.question, formatted_result)

        response = {
            "question": request.question,
            "sql": sql,
            "result": formatted_result,
            "insight": insight
        }

        # Step 6: Cache store
        set_cache(cache_key, response)

        return {
            "source": "api",
            **response
        }

    except Exception as e:
        return {"error": str(e)}


@app.get('/test-llm')
def test_llm():
    try:
        sql = generate_sql("What is my total spending on food in the last month?", 1)
        return {"sql": sql}
    except Exception as e:
        return {"error": str(e)}
    
