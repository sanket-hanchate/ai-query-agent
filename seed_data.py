from database import get_connection

conn = get_connection()
cursor = conn.cursor()

data = [
    (1, 500, "food", "Zomato", "2025-03-10"),
    (1, 1200, "shopping", "Amazon", "2025-03-12"),
    (1, 300, "food", "Swiggy", "2025-03-15"),
    (1, 2000, "rent", "Landlord", "2025-03-01"),
    (1, 700, "food", "Restaurant", "2025-02-20"),
]

cursor.executemany("""
INSERT INTO transactions (user_id, amount, category, merchant, transaction_date)
VALUES (?, ?, ?, ?, ?)
""", data)

conn.commit()
conn.close()

print("Sample data inserted!")
