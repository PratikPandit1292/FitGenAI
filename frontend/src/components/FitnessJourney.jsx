import { useNavigate } from "react-router-dom";

export default function FitnessJourney() {
  const navigate = useNavigate();
  const authUser = JSON.parse(
  localStorage.getItem("fitgenai_auth")
);

const userName =
  authUser?.name || "Athlete";

  const user = JSON.parse(
    localStorage.getItem("fitgenai_user")
  );

  if (!user) return null;

  return (
    <div
      id="fitness-journey"
      style={{
        marginTop: "2rem",
        padding: "1.5rem",
        borderRadius: "20px",
        background: "rgba(124,58,237,0.08)",
        border: "1px solid rgba(124,58,237,0.2)",
      }}
    >
      <h2>
  🤖 Welcome Back, {userName}
</h2>

      <p style={{ marginTop: "0.5rem" }}>
        Goal: <strong>{user.goal}</strong>
      </p>

      <p>
        Target Calories:
        <strong> {user.target_calories}</strong>
      </p>

      <div style={{ marginTop: "1rem" }}>
        <div>✅ BMI Completed</div>

        <div>✅ Calories Completed</div>

        <div>🥗 Diet Planner Ready</div>

        <div>🏋 Workout Planner Ready</div>

        <div>📈 Weight Prediction Ready</div>
      </div>

      <div
        style={{
          marginTop: "1.5rem",
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
        }}
      >
        <button
          className="btn btn-primary"
          onClick={() => navigate("/diet")}
        >
          Generate Diet →
        </button>

        <button
          className="btn btn-primary"
          onClick={() => navigate("/workout")}
        >
          Workout Plan →
        </button>

        <button
          className="btn btn-primary"
          onClick={() => navigate("/prediction")}
        >
          Predict Weight →
        </button>
      </div>
    </div>
  );
}