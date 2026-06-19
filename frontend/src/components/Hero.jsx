import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

function AnimatedNumber({ target, duration = 2000 }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let start = 0
    const step = (timestamp) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      el.textContent = Math.floor(progress * target).toLocaleString()
      if (progress < 1) requestAnimationFrame(step)
      else el.textContent = target.toLocaleString()
    }
    requestAnimationFrame(step)
  }, [target, duration])

  return <span ref={ref}>0</span>
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
      </div>

      <div className="hero-container">
        {/* Left content */}
        <div>
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            AI-Powered Fitness Platform
          </div>

          <h1 className="hero-title">
            Transform Your
            <br />
            <span className="hero-title-gradient">Body & Health</span>
            <br />
            with AI Precision
          </h1>

          <p className="hero-description">
            Get personalized diet plans, intelligent workout recommendations,
            and predictive weight analytics powered by machine learning.
            Your fitness journey, optimized by AI.
          </p>

          <div className="hero-actions">
            <Link to="/login" className="btn btn-primary btn-lg" id="hero-start-btn">
              🚀 Start Your Journey
            </Link>
            <Link to="/login" className="btn btn-secondary btn-lg" id="hero-predict-btn">
              📊 Predict My Weight
            </Link>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-number">
                <AnimatedNumber target={5000} />+
              </span>
              <span className="hero-stat-label">Meal Plans</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">
                <AnimatedNumber target={200} />+
              </span>
              <span className="hero-stat-label">Exercises</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">
                <AnimatedNumber target={98} />%
              </span>
              <span className="hero-stat-label">Accuracy</span>
            </div>
          </div>
        </div>

        {/* Right visual */}
        <div className="hero-visual">
          <div className="floating-badge floating-badge-1">
            ✅ BMI: 22.4 — Normal
          </div>

          <div className="hero-card-float">
            <div className="hero-card-metric">
              <div className="hero-card-metric-label">Daily Target Calories</div>
              <div className="hero-card-metric-value">2,150 kcal</div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
              {[
                { label: 'Protein', value: '165g', color: '#00ff87' },
                { label: 'Carbs', value: '240g', color: '#7c3aed' },
                { label: 'Fats', value: '72g', color: '#f97316' },
              ].map((m) => (
                <div key={m.label} style={{
                  flex: 1, textAlign: 'center',
                  padding: '0.75rem',
                  background: 'rgba(255,255,255,0.04)',
                  borderRadius: '10px',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800, color: m.color }}>
                    {m.value}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="hero-card-progress">
              {[
                { label: 'Breakfast', pct: 72 },
                { label: 'Lunch', pct: 55 },
                { label: 'Dinner', pct: 30 },
              ].map((p) => (
                <div key={p.label} style={{ marginBottom: '0.5rem' }}>
                  <div className="progress-label">
                    <span>{p.label}</span>
                    <span style={{ color: 'var(--accent-green)' }}>{p.pct}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${p.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              marginTop: '1.5rem',
              padding: '1rem',
              background: 'rgba(0,255,135,0.08)',
              borderRadius: '10px',
              border: '1px solid rgba(0,255,135,0.2)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
            }}>
              <span style={{ fontSize: '1.5rem' }}>🎯</span>
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>Today's Workout</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Upper Body Strength • 45 min
                </div>
              </div>
              <div style={{
                marginLeft: 'auto',
                padding: '4px 12px',
                background: 'var(--gradient-mixed)',
                borderRadius: '100px',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: '#000',
              }}>
                Start
              </div>
            </div>
          </div>

          <div className="floating-badge floating-badge-2">
            🔮 Predicted: -3.2 kg in 30 days
          </div>
        </div>
      </div>
    </section>
  )
}
