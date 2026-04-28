import sqlite3

def execute_sql(sql):
    try:
        conn = sqlite3.connect("transactions.db")
        cursor = conn.cursor()

        cursor.execute(sql)
        result = cursor.fetchall()

        conn.close()

        return result

    except sqlite3.Error as e:
        return f"DB_ERROR: {str(e)}"