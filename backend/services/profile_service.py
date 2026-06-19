from database.db import get_connection


def save_profile(
    user_id,
    age,
    gender,
    height,
    weight,
    activity_level,
    goal,
    target_calories
):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        """
        INSERT INTO user_profiles
        (
            user_id,
            age,
            gender,
            height,
            weight,
            activity_level,
            goal,
            target_calories
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            user_id,
            age,
            gender,
            height,
            weight,
            activity_level,
            goal,
            target_calories
        )
    )

    conn.commit()
    conn.close()

    return True

def get_profile(user_id):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        """
        SELECT
            u.name,
            u.email,
            u.created_at,

            p.age,
            p.gender,
            p.height,
            p.weight,
            p.activity_level,
            p.goal,
            p.target_calories

        FROM users u

        LEFT JOIN user_profiles p
        ON u.id = p.user_id

        WHERE u.id = ?

        ORDER BY p.id DESC
        LIMIT 1
        """,
        (user_id,)
    )


    profile = cursor.fetchone()

    conn.close()

    if not profile:
        return None

    return dict(profile)

def get_profile_history(user_id):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        """
        SELECT
            weight,
            target_calories,
            goal,
            created_at

        FROM user_profiles

        WHERE user_id = ?

        ORDER BY created_at ASC
        """,
        (user_id,)
    )

    history = cursor.fetchall()

    conn.close()

    return [dict(row) for row in history]