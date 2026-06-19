import React, { useState, useEffect, useRef } from 'react'
import { predictWeight, calculateCalories } from '../services/api'

function AnimatedCounter({ value, duration = 1500 }) {
  const ref = useRef(null)
  const start = useRef(null)

  useEffect(() => {
    if (!value) return
    const el = ref.current
    if (!el) return
    start.current = null

    const animate = (ts) => {
      if (!start.current) start.current = ts
      const progress = Math.min((ts - start.current) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      el.textContent = (eased * value).toFixed(1)
      if (progress < 1) requestAnimationFrame(animate)
      else el.textContent = value.toFixed(1)
    }

    requestAnimationFrame(animate)
  }, [value, duration])

  return <span ref={ref}>0.0</span>
}

export default function WeightPredictor() {
  useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  })
}, [])
  const userData = JSON.parse(
  localStorage.getItem("fitgenai_user")
)
  const authUser = JSON.parse(
  localStorage.getItem("fitgenai_auth")
)
  const [form, setForm] = useState({
  age: userData?.age || '',
  height: userData?.height || '',
  current_weight: userData?.weight || '',
  goal: userData?.goal || 'maintain',
})
  const [calData, setCalData] = useState(null)
  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(false)
  const [calLoading, setCalLoading] = useState(false)
  const [error, setError] = useState('')
  const [step, setStep] = useState(0)
  const predictionResultRef = useRef(null)

  // Activity and gender for calorie calc
  const [gender, setGender] = useState(
  userData?.gender || 'male'
)
 const [activityLevel, setActivityLevel] = useState(
  userData?.activity_level || 'moderate'
)
  const handleCalcCalories = async () => {
    if (!form.age || !form.height || !form.current_weight) return
    setCalLoading(true)
    try {
      const authUser = JSON.parse(
  localStorage.getItem("fitgenai_auth")
)

const res = await calculateCalories(
  authUser.user_id,
  parseInt(form.age),
  gender,
  parseFloat(form.height),
  parseFloat(form.current_weight),
  activityLevel,
  form.goal
)
      setCalData(res.data)
      setStep(1)
    } catch (err) {
      setError('Could not connect to backend. Make sure Flask is running.')
    } finally {
      setCalLoading(false)
    }
  }

  const handlePredict = async () => {
    if (!calData) return
    setError('')
    setLoading(true)
    try {
      const res = await predictWeight(
        parseInt(form.age),
        parseFloat(form.height),
        parseFloat(form.current_weight),
        calData.target_calories,
        form.goal
      )
      setPrediction(res.data.predicted_weight)
      setTimeout(() => {
  predictionResultRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "center",
  })
}, 400)
      setStep(2)
    } catch (err) {
      setError('Prediction failed. Make sure the ML model is loaded correctly.')
    } finally {
      setLoading(false)
    }
  }

  const diff = prediction ? (prediction - parseFloat(form.current_weight)).toFixed(1) : 0
  const diffPositive = parseFloat(diff) > 0
  const diffColor = diffPositive ? '#f97316' : '#00ff87'
  const diffLabel = diffPositive ? 'weight gain' : 'weight loss'

  const resetAll = () => {
    setStep(0)
    setPrediction(null)
    setCalData(null)
    setError('')
  }

  return (
    <div className="page">
      <div className="page-hero">
        <div className="hero-badge" style={{ display: 'inline-flex' }}>
          <span className="hero-badge-dot" />
          ML Weight Predictor
        </div>
        <h1 className="page-title">
          Predict Your{' '}
          <span style={{
            background: 'var(--gradient-mixed)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Future Weight
          </span>
        </h1>
        <p className="page-subtitle">
          Our machine learning model predicts your weight after 30 days based on your current stats and fitness goal.
        </p>
      </div>

      <div className="container" style={{ maxWidth: 700, paddingBottom: '4rem' }}>
        {/* Step 0: Input Form */}
        {step === 0 && (
          <div className="glass-card animate-in">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.75rem' }}>
              <div style={{
                width: 48, height: 48,
                background: 'rgba(124,58,237,0.15)',
                borderRadius: '14px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.5rem',
              }}>🔮</div>
              <div>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Enter Your Details</h2>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>We'll predict your 30-day weight outcome</p>
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Age</label>
                <input
                  id="predict-age"
                  type="number"
                  className="form-input"
                  placeholder="25"
                  value={form.age}
                  onChange={e => setForm({ ...form, age: e.target.value })}
                  min="10" max="120"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Gender</label>
                <div className="segmented">
                  <button
                    type="button"
                    id="predict-gender-male"
                    className={`seg-btn ${gender === 'male' ? 'active' : ''}`}
                    onClick={() => setGender('male')}
                  >♂ Male</button>
                  <button
                    type="button"
                    id="predict-gender-female"
                    className={`seg-btn ${gender === 'female' ? 'active' : ''}`}
                    onClick={() => setGender('female')}
                  >♀ Female</button>
                </div>
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Height (cm)</label>
                <input
                  id="predict-height"
                  type="number"
                  className="form-input"
                  placeholder="170"
                  value={form.height}
                  onChange={e => setForm({ ...form, height: e.target.value })}
                  min="100" max="250"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Current Weight (kg)</label>
                <input
                  id="predict-weight"
                  type="number"
                  className="form-input"
                  placeholder="70"
                  value={form.current_weight}
                  onChange={e => setForm({ ...form, current_weight: e.target.value })}
                  min="20" max="300"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Activity Level</label>
              <select
                id="predict-activity"
                className="form-select"
                value={activityLevel}
                onChange={e => setActivityLevel(e.target.value)}
              >
                <option value="sedentary">🪑 Sedentary</option>
                <option value="light">🚶 Light</option>
                <option value="moderate">🏃 Moderate</option>
                <option value="active">💪 Active</option>
                <option value="very_active">🔥 Very Active</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Your Goal</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
                {[
                  { val: 'lose', label: 'Lose', emoji: '📉', color: '#f97316' },
                  { val: 'maintain', label: 'Maintain', emoji: '⚖️', color: '#3b82f6' },
                  { val: 'gain', label: 'Gain', emoji: '📈', color: '#00ff87' },
                ].map(g => (
                  <button
                    key={g.val}
                    id={`predict-goal-${g.val}`}
                    type="button"
                    onClick={() => setForm({ ...form, goal: g.val })}
                    style={{
                      padding: '1rem',
                      borderRadius: '12px',
                      border: `2px solid ${form.goal === g.val ? g.color : 'rgba(255,255,255,0.08)'}`,
                      background: form.goal === g.val ? `${g.color}15` : 'transparent',
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontSize: '1.5rem', marginBottom: '0.3rem' }}>{g.emoji}</div>
                    <div style={{
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      color: form.goal === g.val ? g.color : 'var(--text-secondary)',
                    }}>
                      {g.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {error && <div className="alert alert-error">⚠️ {error}</div>}

            <button
              id="predict-calc-btn"
              onClick={handleCalcCalories}
              className="btn btn-primary"
              disabled={calLoading || !form.age || !form.height || !form.current_weight}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              {calLoading ? (
                <><div className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> Calculating...</>
              ) : '🔮 Calculate & Predict →'}
            </button>
          </div>
        )}

        {/* Step 1: Confirm Calories */}
        {step === 1 && calData && (
          <div className="glass-card animate-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>📊 Calorie Summary</h2>
              <button
                onClick={() => setStep(0)}
                className="btn btn-ghost btn-sm"
                id="predict-back-btn"
              >← Back</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
              {[
                { label: 'BMR', value: Math.round(calData.bmr), color: '#7c3aed' },
                { label: 'Maintenance', value: Math.round(calData.maintenance_calories), color: '#3b82f6' },
                { label: 'Daily Target', value: Math.round(calData.target_calories), color: '#00ff87' },
              ].map(m => (
                <div key={m.label} style={{
                  textAlign: 'center',
                  padding: '1.25rem',
                  background: `${m.color}10`,
                  border: `1px solid ${m.color}30`,
                  borderRadius: '14px',
                }}>
                  <div style={{ fontSize: '1.6rem', fontWeight: 900, color: m.color }}>
                    {m.value}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {m.label} kcal
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              padding: '1rem 1.25rem',
              background: 'rgba(255,255,255,0.03)',
              borderRadius: '12px',
              marginBottom: '1.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                🔮 Predicting for <strong style={{ color: 'var(--text-primary)' }}>{form.current_weight} kg</strong> → 30 days → Goal: <strong style={{ color: 'var(--accent-green)', textTransform: 'capitalize' }}>{form.goal}</strong>
              </div>
            </div>

            {error && <div className="alert alert-error">⚠️ {error}</div>}

            <button
              id="predict-submit-btn"
              onClick={handlePredict}
              className="btn btn-primary"
              disabled={loading}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              {loading ? (
                <><div className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> Running AI model...</>
              ) : '🤖 Predict My Weight →'}
            </button>
          </div>
        )}

        {/* Step 2: Result */}
        {step === 2 && prediction !== null && (
          <div ref={predictionResultRef} className="animate-in">
            <div className="glass-card prediction-result" style={{
              background: 'linear-gradient(135deg, rgba(0,255,135,0.06), rgba(124,58,237,0.06))',
              border: '1px solid rgba(0,255,135,0.2)',
            }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>
                30-Day Weight Prediction
              </div>

              <div className="prediction-value">
                <AnimatedCounter value={prediction} />
              </div>
              <div className="prediction-label">kilograms</div>

              {/* Diff badge */}
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 18px',
                borderRadius: '100px',
                background: `${diffColor}20`,
                border: `1px solid ${diffColor}40`,
                color: diffColor,
                fontWeight: 700,
                fontSize: '0.9rem',
                marginTop: '1rem',
              }}>
                {parseFloat(diff) > 0 ? '↑' : '↓'} {Math.abs(diff)} kg {diffLabel}
              </div>

              {/* Comparison */}
              <div className="weight-comparison">
                <div className="weight-item">
                  <div className="weight-item-value" style={{ color: '#3b82f6' }}>
                    {form.current_weight} kg
                  </div>
                  <div className="weight-item-label">Current</div>
                </div>
                <div style={{ fontSize: '2rem' }}>
                  {parseFloat(diff) > 0 ? '→' : '↘️'}
                </div>
                <div className="weight-item">
                  <div className="weight-item-value" style={{ color: diffColor }}>
                    {prediction.toFixed(1)} kg
                  </div>
                  <div className="weight-item-label">Predicted</div>
                </div>
              </div>
            </div>

            {/* Info cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1.5rem' }}>
              <div className="glass-card" style={{ padding: '1.25rem' }}>
                <div style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>🎯 Daily Plan</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.7 }}>
                  <div>Target: <strong style={{ color: 'var(--accent-green)' }}>{Math.round(calData?.target_calories)} kcal</strong></div>
                  <div>Goal: <strong style={{ textTransform: 'capitalize', color: 'var(--accent-purple-light)' }}>{form.goal} weight</strong></div>
                  <div>Duration: <strong>30 days</strong></div>
                </div>
              </div>

              <div className="glass-card" style={{ padding: '1.25rem' }}>
                <div style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>📈 Next Steps</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {['Get your diet plan', 'Follow workout routine', 'Track daily calories', 'Stay consistent!'].map((s, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <span style={{ color: 'var(--accent-green)', fontWeight: 700 }}>✓</span> {s}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
              <button
                id="predict-reset-btn"
                onClick={resetAll}
                className="btn btn-ghost"
                style={{ flex: 1 }}
              >🔄 New Prediction</button>
              <a
                href="/diet"
                className="btn btn-primary"
                id="predict-to-diet-btn"
                style={{ flex: 1, justifyContent: 'center', textDecoration: 'none' }}
              >🥗 Plan My Diet →</a>
            </div>
            <div
  className="glass-card"
  style={{
    textAlign: "center",
    marginTop: "2rem",
  }}
>
  <h2>🎉 Fitness Journey Complete</h2>

  <p
    style={{
      color: "var(--text-secondary)",
      marginTop: "0.5rem",
      marginBottom: "1rem",
    }}
  >
    Your BMI, calories, diet plan, workout plan,
    and weight prediction are complete.
  </p>

  <a
    href="/"
    className="btn btn-primary"
    style={{
      textDecoration: "none",
    }}
  >
    Back To Dashboard →
  </a>
</div>
          </div>
          
        )}
      </div>
    </div>
  )
}
