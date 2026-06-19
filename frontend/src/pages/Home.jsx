import React from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import { useNavigate } from "react-router-dom";

const FEATURES = [
  {
    icon: '⚡',
    iconClass: 'feature-icon-green',
    title: 'BMI Calculator',
    desc: 'Instantly calculate your Body Mass Index and get personalized health recommendations based on your results.',
    link: '/login',
    arrow: 'Calculate Now →',
  },
  {
    icon: '🔥',
    iconClass: 'feature-icon-orange',
    title: 'Calorie Tracker',
    desc: 'Compute your daily calorie needs using the Mifflin-St Jeor equation, adjusted for your activity level and goals.',
    link: '/login',
    arrow: 'Track Calories →',
  },
  {
    icon: '🥗',
    iconClass: 'feature-icon-purple',
    title: 'AI Diet Planner',
    desc: 'Get a full day meal plan with breakfast, lunch, dinner, and snacks tailored to your calorie target and preferences.',
    link: '/login',
    arrow: 'Plan My Diet →',
  },
  {
    icon: '💪',
    iconClass: 'feature-icon-blue',
    title: 'Smart Workouts',
    desc: 'Receive AI-curated exercise recommendations aligned with your fitness goal — lose, gain, or maintain.',
    link: '/login',
    arrow: 'View Workouts →',
  },
  {
    icon: '🔮',
    iconClass: 'feature-icon-cyan',
    title: 'Weight Predictor',
    desc: 'Our ML model predicts your weight after 30 days based on your current stats, calories, and fitness goal.',
    link: '/login',
    arrow: 'Predict Weight →',
  },
]

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Enter Your Stats',
    desc: 'Provide your age, height, weight, gender, and activity level.',
    icon: '📋',
  },
  {
    step: '02',
    title: 'AI Analysis',
    desc: 'Our algorithms compute your BMI, BMR, and optimal calorie targets.',
    icon: '🧠',
  },
  {
    step: '03',
    title: 'Get Your Plan',
    desc: 'Receive a personalized diet plan, workout routine, and weight prediction.',
    icon: '🎯',
  },
]

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="page">
      <Hero />

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <span className="section-tag">✦ Features</span>
          <h2 className="section-title">
            Everything You Need to
            <span style={{
              display: 'block',
              background: 'var(--gradient-mixed)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Achieve Your Goals
            </span>
          </h2>
          <p className="section-subtitle">
            Five powerful AI-driven tools working in harmony to optimize your fitness journey.
          </p>
        </div>

        <div className="features-grid">
          {FEATURES.map((f, i) => (
            <Link
              key={i}
              to={f.link}
              className="feature-card"
              style={{ animationDelay: `${i * 0.1}s` }}
              id={`feature-card-${i}`}
            >
              <div className={`feature-icon ${f.iconClass}`}>{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
              <div className="feature-arrow">{f.arrow}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section style={{
        padding: '6rem 2rem',
        background: 'linear-gradient(180deg, transparent, rgba(10, 22, 40, 0.8), transparent)',
      }}>
        <div className="section-header">
          <span className="section-tag">✦ How It Works</span>
          <h2 className="section-title">Simple. Smart. Effective.</h2>
          <p className="section-subtitle">
            Get your personalized fitness plan in three easy steps.
          </p>
        </div>

        <div style={{
          display: 'flex',
          gap: '2rem',
          maxWidth: 900,
          margin: '0 auto',
          position: 'relative',
        }}>
          {/* Connecting line */}
          <div style={{
            position: 'absolute',
            top: '60px',
            left: '100px',
            right: '100px',
            height: '1px',
            background: 'linear-gradient(90deg, var(--accent-green), var(--accent-purple))',
            opacity: 0.3,
            pointerEvents: 'none',
          }} />

          {HOW_IT_WORKS.map((h, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                textAlign: 'center',
                padding: '2rem 1.5rem',
                background: 'var(--bg-card)',
                backdropFilter: 'blur(20px)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                position: 'relative',
              }}
            >
              <div style={{
                width: 64, height: 64,
                borderRadius: '50%',
                background: 'var(--gradient-mixed)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.75rem',
                margin: '0 auto 1.25rem',
                boxShadow: 'var(--shadow-glow-green)',
              }}>
                {h.icon}
              </div>
              <div style={{
                position: 'absolute',
                top: '-12px', right: '-12px',
                width: 28, height: 28,
                borderRadius: '50%',
                background: 'var(--gradient-purple)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.7rem',
                fontWeight: 800,
                color: '#fff',
              }}>
                {h.step}
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                {h.title}
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {h.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: '4rem 2rem' }}>
        <div style={{
          maxWidth: 900,
          margin: '0 auto',
          background: 'linear-gradient(135deg, rgba(0,255,135,0.1), rgba(124,58,237,0.1))',
          border: '1px solid rgba(0,255,135,0.2)',
          borderRadius: 'var(--radius-xl)',
          padding: '4rem 3rem',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute',
            top: '-50px', right: '-50px',
            width: 200, height: 200,
            background: 'radial-gradient(circle, rgba(0,255,135,0.2), transparent)',
            borderRadius: '50%',
            filter: 'blur(40px)',
          }} />
          <h2 style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            fontWeight: 900,
            marginBottom: '1rem',
            position: 'relative',
          }}>
            Ready to Transform
            <span style={{
              display: 'block',
              background: 'var(--gradient-mixed)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Your Fitness Journey?
            </span>
          </h2>
          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '1.05rem',
            marginBottom: '2.5rem',
            position: 'relative',
          }}>
            Start with your BMI calculation and let AI build your perfect plan.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
  <Link to="/login" className="btn btn-primary btn-lg" id="cta-start-btn">
    🚀 Get Started
  </Link>

  <Link to="/register" className="btn btn-secondary btn-lg" id="cta-predict-btn">
    ✨ Create Account
  </Link>
</div>
        </div>
      </section>
    </div>
  )
}
