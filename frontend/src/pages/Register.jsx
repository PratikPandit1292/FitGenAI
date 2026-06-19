import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../services/authApi";
import "../styles/Auth.css";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async () => {
    setError("");
    setSuccess("");

    const result = await registerUser(
      name,
      email,
      password
    );

    if (result.success) {
      setSuccess("Account created successfully!");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } else {
      setError(result.message);
    }
  };

  return (
    <div className="auth-page">
  <div className="auth-card">

    <div className="auth-logo">
      <h1>💪 FitGenAI</h1>
      <p>Create Your Account</p>
    </div>

    <label>Name</label>
    <input
      className="auth-input"
      placeholder="Enter name"
      value={name}
      onChange={(e) => setName(e.target.value)}
    />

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
      onClick={handleRegister}
    >
      Create Account
    </button>

    {success && (
      <p className="auth-success">
        {success}
      </p>
    )}

    {error && (
      <p className="auth-error">
        {error}
      </p>
    )}

    <div className="auth-footer">
      <Link to="/login">
        Already have an account?
      </Link>
    </div>

  </div>
</div>
  );
}