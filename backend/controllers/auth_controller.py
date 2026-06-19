import re
from services.auth_service import (
    register_user,
    login_user
)


def register_controller(data):

    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    password = data.get("password", "")

    # Empty fields
    if not name or not email or not password:
        return {
            "success": False,
            "message": "All fields are required"
        }

    # Name validation
    if len(name) < 3:
        return {
            "success": False,
            "message": "Name must contain at least 3 characters"
        }

    if not re.match(r"^[A-Za-z ]+$", name):
        return {
            "success": False,
            "message": "Name can contain only letters and spaces"
        }

    # Email validation
    email_pattern = r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$"

    if not re.match(email_pattern, email):
        return {
            "success": False,
            "message": "Please enter a valid email address"
        }

    # Password validation
    if len(password) < 8:
        return {
            "success": False,
            "message": "Password must be at least 8 characters long"
        }

    if not re.search(r"[A-Z]", password):
        return {
            "success": False,
            "message": "Password must contain at least one uppercase letter"
        }

    if not re.search(r"[a-z]", password):
        return {
            "success": False,
            "message": "Password must contain at least one lowercase letter"
        }

    if not re.search(r"\d", password):
        return {
            "success": False,
            "message": "Password must contain at least one number"
        }

    return register_user(
        name,
        email,
        password
    )

def login_controller(data):

    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return {
            "success": False,
            "message": "Email and password required"
        }

    return login_user(
        email,
        password
    )