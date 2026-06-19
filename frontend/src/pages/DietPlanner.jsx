import React, { useState, useEffect } from 'react'
import { getDietPlan, calculateCalories } from '../services/api'
import DietCard from '../components/DietCard'
import { useNavigate } from "react-router-dom";

const STEP_LABELS = ['Your Stats', 'Diet Preferences', 'Your Plan']

export default function DietPlanner() {
  useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  })
}, [])
  const navigate = useNavigate();
  const userData = JSON.parse(
  localStorage.getItem("fitgenai_user")
  )
  const authUser = JSON.parse(
  localStorage.getItem("fitgenai_auth")
  )

console.log("USER DATA:", userData)
  const [step, setStep] = useState(0)

  // Step 1: Stats form
const [statsForm, setStatsForm] = useState({
  age: userData?.age || '',
  gender: userData?.gender || 'male',
  height: userData?.height || '',
  weight: userData?.weight || '',
  activity_level: userData?.activity_level || 'moderate',
  goal: userData?.goal || 'maintain',
})
  const [calorieData, setCalorieData] = useState(null)
  const [statsLoading, setStatsLoading] = useState(false)
  const [statsError, setStatsError] = useState('')

  // Step 2: Preferences
  const [foodType, setFoodType] = useState('veg')

  // Step 3: Plan result
  const [dietPlan, setDietPlan] = useState(null)
  const [planLoading, setPlanLoading] = useState(false)
  const [planError, setPlanError] = useState('')

  const handleStats = async (e) => {
    e.preventDefault()
    setStatsError('')
    setStatsLoading(true)
    try {
      const authUser = JSON.parse(
  localStorage.getItem("fitgenai_auth")
)

const res = await calculateCalories(
  authUser.user_id,
  parseInt(statsForm.age),
  statsForm.gender,
  parseFloat(statsForm.height),
  parseFloat(statsForm.weight),
  statsForm.activity_level,
  statsForm.goal
)
      setCalorieData(res.data)
      setStep(1)
    } catch (err) {
      setStatsError('Could not connect to backend. Please ensure Flask is running on port 5000.')
    } finally {
      setStatsLoading(false)
    }
  }

  const handleGetPlan = async () => {
    setPlanError('')
    setPlanLoading(true)
    try {
      const res = await getDietPlan(foodType, calorieData.target_calories)
      setDietPlan(res.data)
      setStep(2)
    } catch (err) {
      setPlanError('Could not generate diet plan. Please try again.')
    } finally {
      setPlanLoading(false)
    }
  }

  const resetAll = () => {
    setStep(0)
    setDietPlan(null)
    setCalorieData(null)
    setStatsError('')
    setPlanError('')
  }

  return (
    <div className="page">
      <div className="page-hero">
        <div className="hero-badge" style={{ display: 'inline-flex' }}>
          <span className="hero-badge-dot" />
          AI Diet Planner
        </div>
        <h1 className="page-title">
          Your{' '}
          <span style={{
            background: 'var(--gradient-mixed)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Personalized Meal Plan
          </span>
        </h1>
        <p className="page-subtitle">
          Enter your details and we'll build a full day meal plan perfectly tuned to your calorie goals.
        </p>
      </div>

      <div className="container" style={{ maxWidth: 800, paddingBottom: '4rem' }}>
        {/* Step Indicator */}
        <div className="steps">
          {STEP_LABELS.map((label, i) => (
            <React.Fragment key={i}>
              <div
                className={`step ${step === i ? 'active' : ''} ${step > i ? 'done' : ''}`}
                onClick={() => step > i && setStep(i)}
              >
                <div className="step-num">
                  {step > i ? '✓' : i + 1}
                </div>
                <span className="step-label">{label}</span>
              </div>
              {i < STEP_LABELS.length - 1 && <div className="step-line" />}
            </React.Fragment>
          ))}
        </div>

        {/* STEP 0: Stats */}
        {step === 0 && (
          <div className="glass-card animate-in">
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1.75rem' }}>
              📋 Tell Us About You
            </h2>

            <form onSubmit={handleStats}>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Age</label>
                  <input
                    id="diet-age"
                    type="number"
                    className="form-input"
                    placeholder="25"
                    value={statsForm.age}
                    onChange={e => setStatsForm({ ...statsForm, age: e.target.value })}
                    required min="10" max="120"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Gender</label>
                  <div className="segmented">
                    <button
                      type="button"
                      id="diet-gender-male"
                      className={`seg-btn ${statsForm.gender === 'male' ? 'active' : ''}`}
                      onClick={() => setStatsForm({ ...statsForm, gender: 'male' })}
                    >♂ Male</button>
                    <button
                      type="button"
                      id="diet-gender-female"
                      className={`seg-btn ${statsForm.gender === 'female' ? 'active' : ''}`}
                      onClick={() => setStatsForm({ ...statsForm, gender: 'female' })}
                    >♀ Female</button>
                  </div>
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Height (cm)</label>
                  <input
                    id="diet-height"
                    type="number"
                    className="form-input"
                    placeholder="170"
                    value={statsForm.height}
                    onChange={e => setStatsForm({ ...statsForm, height: e.target.value })}
                    required min="100" max="250"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Weight (kg)</label>
                  <input
                    id="diet-weight"
                    type="number"
                    className="form-input"
                    placeholder="70"
                    value={statsForm.weight}
                    onChange={e => setStatsForm({ ...statsForm, weight: e.target.value })}
                    required min="20" max="300"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Activity Level</label>
                <select
                  id="diet-activity"
                  className="form-select"
                  value={statsForm.activity_level}
                  onChange={e => setStatsForm({ ...statsForm, activity_level: e.target.value })}
                >
                  <option value="sedentary">🪑 Sedentary</option>
                  <option value="light">🚶 Light</option>
                  <option value="moderate">🏃 Moderate</option>
                  <option value="active">💪 Active</option>
                  <option value="very_active">🔥 Very Active</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Goal</label>
                <div className="segmented">
                  {[
                    { val: 'lose', label: '📉 Lose Weight', id: 'diet-goal-lose' },
                    { val: 'maintain', label: '⚖️ Maintain', id: 'diet-goal-maintain' },
                    { val: 'gain', label: '📈 Gain Weight', id: 'diet-goal-gain' },
                  ].map(g => (
                    <button
                      key={g.val}
                      type="button"
                      id={g.id}
                      className={`seg-btn ${statsForm.goal === g.val ? 'active' : ''}`}
                      onClick={() => setStatsForm({ ...statsForm, goal: g.val })}
                    >{g.label}</button>
                  ))}
                </div>
              </div>

              {statsError && <div className="alert alert-error">⚠️ {statsError}</div>}

              <button
                id="diet-stats-next-btn"
                type="submit"
                className="btn btn-primary"
                disabled={statsLoading}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                {statsLoading ? (
                  <><div className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> Calculating...</>
                ) : 'Next: Choose Diet Type →'}
              </button>
            </form>
          </div>
        )}

        {/* STEP 1: Preferences */}
        {step === 1 && calorieData && (
          <div className="glass-card animate-in">
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1.75rem',
            }}>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>🍽️ Diet Preferences</h2>
              <button
                onClick={() => setStep(0)}
                className="btn btn-ghost btn-sm"
                id="diet-back-btn"
              >← Back</button>
            </div>

            {/* Calorie Summary */}
            <div style={{
              background: 'rgba(0,255,135,0.06)',
              border: '1px solid rgba(0,255,135,0.2)',
              borderRadius: '14px',
              padding: '1.25rem',
              marginBottom: '2rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1rem',
              textAlign: 'center',
            }}>
              {[
                { label: 'BMR', value: `${Math.round(calorieData.bmr)} kcal` },
                { label: 'Maintenance', value: `${Math.round(calorieData.maintenance_calories)} kcal` },
                { label: 'Your Target', value: `${Math.round(calorieData.target_calories)} kcal` },
              ].map(m => (
                <div key={m.label}>
                  <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--accent-green)' }}>
                    {m.value}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="form-group">
              <label className="form-label">Food Type</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {[
                  { val: 'veg', label: '🥦 Vegetarian', desc: 'Plant-based meals' },
                  { val: 'non-veg', label: '🍗 Non-Vegetarian', desc: 'Includes meat & fish' },
                ].map(f => (
                  <button
                    key={f.val}
                    id={`diet-type-${f.val}`}
                    type="button"
                    onClick={() => setFoodType(f.val)}
                    style={{
                      padding: '1.25rem',
                      borderRadius: '14px',
                      border: `2px solid ${foodType === f.val ? 'var(--accent-green)' : 'rgba(255,255,255,0.08)'}`,
                      background: foodType === f.val ? 'rgba(0,255,135,0.08)' : 'rgba(255,255,255,0.03)',
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'all 0.3s',
                    }}
                  >
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{f.label.split(' ')[0]}</div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {f.label.split(' ').slice(1).join(' ')}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                      {f.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {planError && <div className="alert alert-error">⚠️ {planError}</div>}

            <button
              id="diet-generate-btn"
              onClick={handleGetPlan}
              className="btn btn-primary"
              disabled={planLoading}
              style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}
            >
              {planLoading ? (
                <><div className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> Generating your plan...</>
              ) : '🥗 Generate My Meal Plan →'}
            </button>
          </div>
        )}

        {/* STEP 2: Diet Plan */}
        {step === 2 && dietPlan && (
          <div className="animate-in">
            <div className="glass-card" style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>🥗 Your Daily Meal Plan</h2>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    Target: {dietPlan.target_calories} kcal/day • {foodType === 'veg' ? '🥦 Vegetarian' : '🍗 Non-Vegetarian'}
                  </p>
                </div>
                <button
                  id="diet-reset-btn"
                  onClick={resetAll}
                  className="btn btn-ghost btn-sm"
                >🔄 New Plan</button>
              </div>

              {/* Total bar */}
              <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem' }}>
                {[
                  { label: 'Breakfast', pct: 25, color: '#f97316' },
                  { label: 'Lunch', pct: 35, color: '#eab308' },
                  { label: 'Dinner', pct: 30, color: '#7c3aed' },
                  { label: 'Snack', pct: 10, color: '#00ff87' },
                ].map(b => (
                  <div
                    key={b.label}
                    style={{
                      flex: b.pct,
                      height: '6px',
                      background: b.color,
                      borderRadius: '3px',
                      position: 'relative',
                    }}
                    title={`${b.label}: ${b.pct}%`}
                  />
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                <span style={{ color: '#f97316' }}>Breakfast 25%</span>
                <span style={{ color: '#eab308' }}>Lunch 35%</span>
                <span style={{ color: '#7c3aed' }}>Dinner 30%</span>
                <span style={{ color: '#00ff87' }}>Snack 10%</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {['breakfast', 'lunch', 'dinner', 'snack'].map((meal) => (
                <div key={meal} className="glass-card" style={{ padding: '1.5rem' }}>
                  <DietCard
                    meal={meal}
                    items={dietPlan[meal] || []}
                    target={dietPlan[`${meal}_target`]}
                  />
                </div>
              ))}
            </div>
            <div
  className="glass-card"
  style={{
    textAlign: "center",
    marginTop: "2rem",
  }}
>
  <h2>🏋️ Next Step</h2>

  <p
    style={{
      color: "var(--text-muted)",
      marginTop: "0.5rem",
      marginBottom: "1rem",
    }}
  >
    Your nutrition plan is ready.
    Generate a personalized workout plan
    based on your fitness goal.
  </p>

  <button
    className="btn btn-primary"
    onClick={() => navigate("/workout")}
  >
    Generate Workout Plan →
  </button>
</div>
          </div>
        )}
      </div>
    </div>
  )
}
