from flask import Blueprint, request, jsonify

from controllers.auth_controller import (
    register_controller,
    login_controller
)

auth_bp = Blueprint(
    "auth",
    __name__
)


@auth_bp.route(
    "/register",
    methods=["POST"]
)
def register():

    data = request.get_json()

    result = register_controller(data)

    return jsonify(result)

@auth_bp.route(
    "/login",
    methods=["POST"]
)
def login():

    data = request.get_json()

    result = login_controller(data)

    return jsonify(result)