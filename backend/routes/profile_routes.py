from flask import Blueprint, jsonify

from services.profile_service import (
    get_profile,
    get_profile_history
)

profile_bp = Blueprint("profile", __name__)


@profile_bp.route("/profile/<int:user_id>", methods=["GET"])
def fetch_profile(user_id):

    profile = get_profile(user_id)

    if not profile:
        return jsonify(
            {
                "success": False,
                "message": "Profile not found"
            }
        ), 404

    return jsonify(
        {
            "success": True,
            "profile": profile
        }
    ), 200

@profile_bp.route("/profile-history/<int:user_id>", methods=["GET"])
def profile_history(user_id):

    history = get_profile_history(user_id)

    return jsonify({
        "success": True,
        "history": history
    }), 200