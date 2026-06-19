import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/authApi";
import "../styles/Auth.css";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    const result = await loginUser(
      email,
      password
    );

    if (result.success) {
      localStorage.setItem(
        "fitgenai_auth",
        JSON.stringify(result)
      );

      navigate("/dashboard");
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="auth-page">
  <div className="auth-card">

    <div className="auth-logo">
      <h1>💪 FitGenAI</h1>
      <p>AI Powered Fitness Platform</p>
    </div>

    <label>Email</label>
    <input
      className="auth-input"
      placeholder="Enter email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />

    <label>Password</label>
    <input
      className="auth-input"
      type="password"
      placeholder="Enter password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />

    <button
      className="auth-btn"
      onClick={handleLogin}
    >
      Sign In
    </button>

    {error && (
      <p className="auth-error">
        {error}
      </p>
    )}

    <div className="auth-footer">
      <Link to="/register">
        Create Account
      </Link>
    </div>

  </div>
</div>
  );
}