from database.db import get_connection
from werkzeug.security import (
    generate_password_hash,
    check_password_hash
)
import sqlite3


def register_user(name, email, password):

    conn = get_connection()
    cursor = conn.cursor()

    try:

        hashed_password = generate_password_hash(password)

        cursor.execute(
            """
            INSERT INTO users
            (name, email, password)
            VALUES (?, ?, ?)
            """,
            (name, email, hashed_password)
        )

        conn.commit()

        return {
            "success": True,
            "message": "User registered successfully"
        }

    except sqlite3.IntegrityError:

        return {
        "success": False,
        "message": "Email already registered"
        }

    except Exception:

        return {
        "success": False,
        "message": "Registration failed"
        }

    finally:
        conn.close()

def login_user(email, password):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        """
        SELECT * FROM users
        WHERE email = ?
        """,
        (email,)
    )

    user = cursor.fetchone()

    conn.close()

    if not user:

        return {
            "success": False,
            "message": "Invalid email or password"
        }

    if check_password_hash(
        user["password"],
        password
    ):

        return {
            "success": True,
            "user_id": user["id"],
            "name": user["name"]
        }

    return {
        "success": False,
        "message": "Invalid email or password"
    }