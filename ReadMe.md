# 🤖 AI Query Engine (Natural Language to SQL)

## 🚀 Project Overview

AI Query Engine is a full-stack application that allows users to ask questions in **natural language** and get answers from a database using **AI-generated SQL queries**.

Instead of writing complex SQL queries, users can simply type questions like:

> “How much did I spend on food?”

The system automatically:

* Converts the question → SQL (using LLM)
* Executes the query on the database
* Returns results with human-friendly insights

---

## 🧠 Key Features

1. Natural Language → SQL Conversion
2. FastAPI Backend (high performance)
3. SQLite Database Integration
4. AI-powered Insight Generation
5. Caching System (reduces API calls)
6. Error Handling & Fallback Mechanisms
7. React (Vite) Frontend Integration

---

## 🏗️ Tech Stack

### 🔹 Backend

* FastAPI
* SQLite
* Python

### 🔹 AI Integration

* Gemini API (Google Generative AI)

### 🔹 Frontend

* React (Vite)
* JavaScript

---

## 📂 Project Structure

```
AI-Query-Intelligent/
│
├── main.py            # FastAPI backend
├── llm.py             # LLM integration (SQL + Insight)
├── db_utils.py        # Database execution logic
├── cache.py           # In-memory caching system
├── transactions.db    # SQLite database
│
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   └── main.jsx
```

---

## ⚙️ How It Works

### 🔄 Pipeline

```
User Question
     ↓
LLM → Generate SQL
     ↓
Backend → Execute SQL
     ↓
Format Result
     ↓
LLM → Generate Insight
     ↓
Return Response
```

---

## 🧪 Example

### Input:

```json
{
  "user_id": 1,
  "question": "How much did I spend on food?"
}
```

### Output:

```json
{
  "source": "api",
  "question": "How much did I spend on food?",
  "sql": "SELECT SUM(amount) FROM transactions WHERE user_id = 1 AND category = 'food';",
  "result": 800,
  "insight": "You spent ₹800 on food."
}
```

---

## ⚡ Caching Mechanism

* First request → processed via API
* Second request → served from cache

```json
"source": "cache"
```

👉 Reduces API usage and improves performance.

---

## 🛡️ Error Handling

The system includes:

* Retry logic for API failures
* Fallback model usage
* Safe SQL validation
* Graceful failure responses

---

## ▶️ How to Run

### 1️⃣ Clone Repository

```bash
git clone <your-repo-link>
cd AI-Query-Intelligent
```

---

### 2️⃣ Install Dependencies

```bash
pip install -r requirements.txt
```

---

### 3️⃣ Setup Environment Variables

Create `.env` file:

```
GEMINI_API_KEY=your_api_key_here
```

---

### 4️⃣ Run Backend

```bash
uvicorn main:app --reload
```

👉 Open:

```
http://127.0.0.1:8000/docs
```

---

### 5️⃣ Run Frontend

```bash
cd frontend
npm install
npm run dev
```

👉 Open:

```
http://localhost:5173
```

---

## 🎯 Demo Flow (For Interview)

1. Open UI
2. Ask a question
3. Show:

   * Generated SQL
   * Result
   * Insight
4. Ask same question again
   👉 Show caching working

---

## 🧠 Design Decisions

* Used LLM only for **natural language understanding**
* Avoided LLM for deterministic tasks (SQL execution)
* Added caching to optimize API usage
* Implemented fallback mechanisms for reliability

---

## 🚀 Future Improvements

* User authentication (multi-user system)
* File upload (CSV ingestion)
* Dashboard with charts
* PostgreSQL integration
* Deployment (Render / AWS)

---


## 👨‍💻 Author

**Sanket Hanchate**
Computer Science Engineering Student

---

## ⭐ Conclusion

This project demonstrates how AI can be integrated with backend systems to create **intelligent data query interfaces**, reducing the need for technical SQL knowledge.

---
