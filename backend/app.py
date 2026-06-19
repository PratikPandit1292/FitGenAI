from flask import Flask
from flask_cors import CORS

from routes.diet_routes import diet_bp
from routes.workout_routes import workout_bp
from routes.prediction_routes import prediction_bp
from routes.bmi_routes import bmi_bp
from routes.calorie_routes import calorie_bp
from routes.auth_routes import auth_bp
from routes.profile_routes import profile_bp
from routes.report_routes import report_bp

from database.models import create_tables

app = Flask(__name__)
CORS(app)

# Create database tables on startup
create_tables()

# Register Blueprints
app.register_blueprint(diet_bp)
app.register_blueprint(workout_bp)
app.register_blueprint(prediction_bp)
app.register_blueprint(bmi_bp)
app.register_blueprint(calorie_bp)
app.register_blueprint(auth_bp)
app.register_blueprint(profile_bp)
app.register_blueprint(report_bp)

@app.route("/")
def home():
    return {
        "message": "FitGenAI Backend Working",
        "version": "1.0",
        "endpoints": [
            "/bmi",
            "/calories",
            "/diet",
            "/workout",
            "/predict-weight"
        ]
    }

if __name__ == "__main__":
    app.run(debug=True, port=5000)