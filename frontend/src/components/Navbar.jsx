import React, { useState, useEffect } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/diet', label: 'Diet Plan' },
  { to: '/workout', label: 'Workout' },
  { to: '/predict', label: 'Predict' },
  { to: '/profile', label: 'Profile' },
]

export default function Navbar() {
  const navigate = useNavigate()

const authUser = JSON.parse(
  localStorage.getItem("fitgenai_auth")
)

const userName = authUser?.name

const handleLogout = () => {

  localStorage.removeItem("fitgenai_auth")
  localStorage.removeItem("fitgenai_user")

  navigate("/login")

  window.location.reload()
}
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <Link to="/" className="nav-logo">
        <div className="nav-logo-icon">💪</div>
        <span className="nav-logo-text">FitGenAI</span>
      </Link>

      <ul className="nav-links" id="nav-main-links">
        {NAV_ITEMS.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => isActive ? 'active' : ''}
            >
              {item.label}
            </NavLink>
          </li>
        ))}
{authUser ? (
  <>
    <li
      style={{
        color: "#00ff87",
        fontWeight: 700,
        display: "flex",
        alignItems: "center",
      }}
    >
      👤 {userName}
    </li>

    <li>
      <button
        onClick={handleLogout}
        className="nav-cta"
        style={{
          cursor: "pointer",
          border: "none"
        }}
      >
        🚪 Logout
      </button>
    </li>
  </>
) : (
  <li>
    <Link
      to="/login"
      className="nav-cta"
    >
      Login →
    </Link>
  </li>
)}
      </ul>

      <button
        className="nav-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        id="nav-menu-toggle"
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed',
          top: '72px', left: 0, right: 0,
          background: 'rgba(5, 11, 20, 0.97)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(124, 58, 237, 0.2)',
          padding: '1rem 2rem 2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          zIndex: 999,
        }}>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMenuOpen(false)}
              style={({ isActive }) => ({
                color: isActive ? 'var(--accent-green)' : 'var(--text-secondary)',
                textDecoration: 'none',
                padding: '12px 0',
                fontWeight: 500,
                fontSize: '1rem',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  )
}
