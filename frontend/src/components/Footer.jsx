import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="nav-logo">
            <div className="nav-logo-icon">💪</div>
            <span className="nav-logo-text">FitGenAI</span>
          </div>
          <p>
            Your AI-powered fitness companion. Get personalized diet plans,
            workout recommendations, and predictive weight analytics — all in one place.
          </p>
        </div>

        <div className="footer-col">
          <h4>Features</h4>
          <ul>
            <li><Link to="/dashboard">BMI Calculator</Link></li>
            <li><Link to="/dashboard">Calorie Tracker</Link></li>
            <li><Link to="/diet">Diet Planner</Link></li>
            <li><Link to="/workout">Workout Plans</Link></li>
            <li><Link to="/predict">Weight Predictor</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Resources</h4>
          <ul>
            <li><a href="#">How it Works</a></li>
            <li><a href="#">Nutrition Guide</a></li>
            <li><a href="#">Exercise Library</a></li>
            <li><a href="#">BMI Charts</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>About</h4>
          <ul>
            <li><a href="#">Our Mission</a></li>
            <li><a href="#">Technology</a></li>
            <li><a href="#">Privacy</a></li>
            <li><a href="#">Terms</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 FitGenAI. Built with ❤️ for better health.</span>
        <div className="footer-bottom-right">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </footer>
  )
}
