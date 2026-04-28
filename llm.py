import os
import time
from google import genai
from dotenv import load_dotenv

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

PRIMARY_MODEL = "models/gemini-2.5-flash"
FALLBACK_MODEL = "models/gemini-2.0-flash"


def call_gemini_with_retry(prompt):
    for attempt in range(3):
        try:
            response = client.models.generate_content(
                model=PRIMARY_MODEL,
                contents=prompt
            )
            return response

        except Exception as e:
            # Retry only for overload errors
            if "503" in str(e) or "UNAVAILABLE" in str(e):
                time.sleep(2)
            else:
                raise e

    # Final fallback model
    try:
        response = client.models.generate_content(
            model=FALLBACK_MODEL,
            contents=prompt
        )
        return response
    except Exception as e:
        raise e


def generate_sql(question, user_id):
    prompt = f"""
You are an expert SQL generator.

Convert the natural language question into a valid SQLite SQL query.

Schema:
transactions(id, user_id, amount, category, merchant, transaction_date)

Rules:
- Always filter by user_id = {user_id}
- Use SQLite syntax
- Use SUM for total spending when needed
- Use proper WHERE conditions
- Return ONLY raw SQL query
- No explanation
- No markdown
- No extra text

Examples:

Q: How much did I spend on food?
SQL:
SELECT SUM(amount) FROM transactions WHERE user_id = {user_id} AND category = 'food';

Q: Show all transactions
SQL:
SELECT * FROM transactions WHERE user_id = {user_id};

Now generate SQL for:

Q: {question}
"""

    try:
        response = call_gemini_with_retry(prompt)

        sql = response.text

        if not sql or "select" not in sql.lower():
            return "ERROR: Invalid SQL generated"

        sql = sql.replace("```sql", "").replace("```", "").strip()

        return sql

    except Exception as e:
        return f"ERROR: {str(e)}"


def generate_insight_llm(question, result):
    prompt = f"""
You are a financial assistant.

User Question:
{question}

Query Result:
{result}

Generate a short, clear, human-friendly insight in one sentence.
- Be precise
- Include ₹ symbol if amount
- Do not add extra explanation
"""

    try:
        response = call_gemini_with_retry(prompt)

        insight = response.text

        if not insight:
            return f"Result: {result}"

        return insight.strip()

    except Exception as e:
        return f"Result: {result}"
    