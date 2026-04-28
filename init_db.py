from database import get_connection

conn = get_connection()
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INT,
    amount FLOAT,
    category TEXT,
    merchant TEXT,
    transaction_date TEXT
)
""")

conn.commit()
conn.close()

print("Database initialized!")