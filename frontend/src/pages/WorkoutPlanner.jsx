import React, { useState, useEffect, useRef } from 'react'
import { getWorkoutPlan } from '../services/api'
import WorkoutCard from '../components/WorkoutCard'
import { useNavigate } from "react-router-dom";


const GOALS = [
  {
    val: 'lose',
    label: 'Lose Weight',
    emoji: '📉',
    desc: 'Cardio-focused routines to burn calories and boost metabolism',
    color: '#f97316',
    bg: 'rgba(249, 115, 22, 0.12)',
  },
  {
    val: 'gain',
    label: 'Gain Muscle',
    emoji: '💪',
    desc: 'Strength training and compound exercises for muscle growth',
    color: '#00ff87',
    bg: 'rgba(0, 255, 135, 0.12)',
  },
  {
    val: 'maintain',
    label: 'Stay Fit',
    emoji: '⚖️',
    desc: 'Balanced mix of cardio and strength to maintain your fitness',
    color: '#3b82f6',
    bg: 'rgba(59, 130, 246, 0.12)',
  },
]

export default function WorkoutPlanner() {
  useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  })
}, [])
  const navigate = useNavigate();
  const workoutResultRef = useRef(null)
  const userData = JSON.parse(
  localStorage.getItem("fitgenai_user")
)

const [selectedGoal, setSelectedGoal] = useState(
  userData?.goal || ''
)
  const [workoutType, setWorkoutType] = useState('gym')
  const [workouts, setWorkouts] = useState({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [fetched, setFetched] = useState(false)

  const handleGetWorkout = async () => {
    if (!selectedGoal) return
    setError('')
    setLoading(true)
    setFetched(false)
    try {
      const res = await getWorkoutPlan(
  selectedGoal,
  workoutType
)
      
      console.log("WORKOUT DATA:", res.data)

setWorkouts(res.data)
      setFetched(true)
      setTimeout(() => {
  workoutResultRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  })
}, 400)
    } catch (err) {
      setError('Could not fetch workouts. Make sure the Flask backend is running on port 5000.')
    } finally {
      setLoading(false)
    }
  }

  const goalConfig = GOALS.find(g => g.val === selectedGoal)

  return (
    <div className="page">
      <div className="page-hero">
        <div className="hero-badge" style={{ display: 'inline-flex' }}>
          <span className="hero-badge-dot" />
          Smart Workout Planner
        </div>
        <h1 className="page-title">
          AI-Curated{' '}
          <span style={{
            background: 'var(--gradient-mixed)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Workout Plans
          </span>
        </h1>
        <p className="page-subtitle">
          Select your fitness goal and get a tailored workout plan with exercises picked by AI.
        </p>
      </div>

      <div className="container" style={{ paddingBottom: '4rem' }}>
        {/* Goal Selection */}
        <div className="glass-card" style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.5rem' }}>
            🎯 What's your fitness goal?
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.75rem' }}>
            {GOALS.map((g) => (
              <button
                key={g.val}
                id={`workout-goal-${g.val}`}
                type="button"
                onClick={() => { setSelectedGoal(g.val); setFetched(false); setWorkouts([]) }}
                style={{
                  padding: '1.5rem 1rem',
                  borderRadius: '16px',
                  border: `2px solid ${selectedGoal === g.val ? g.color : 'rgba(255,255,255,0.08)'}`,
                  background: selectedGoal === g.val ? g.bg : 'rgba(255,255,255,0.02)',
                  cursor: 'pointer',
                  textAlign: 'center',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  transform: selectedGoal === g.val ? 'translateY(-4px)' : 'none',
                  boxShadow: selectedGoal === g.val ? `0 8px 30px ${g.color}30` : 'none',
                }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{g.emoji}</div>
                <div style={{
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: selectedGoal === g.val ? g.color : 'var(--text-primary)',
                  marginBottom: '0.5rem',
                }}>
                  {g.label}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                  {g.desc}
                </div>
              </button>
            ))}
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
  <h3 style={{
    fontSize: '1rem',
    marginBottom: '1rem',
    fontWeight: 600
  }}>
    🏋️ Where do you workout?
  </h3>

  <div style={{
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem'
  }}>
    <button
      type="button"
      onClick={() => setWorkoutType('gym')}
      style={{
        padding: '1rem',
        borderRadius: '12px',
        border: workoutType === 'gym'
          ? '2px solid #00ff87'
          : '1px solid rgba(255,255,255,0.1)',
        background: workoutType === 'gym'
          ? 'rgba(0,255,135,0.1)'
          : 'rgba(255,255,255,0.03)',
        color: '#fff',
        cursor: 'pointer'
      }}
    >
      🏋️ Gym Workout
    </button>

    <button
      type="button"
      onClick={() => setWorkoutType('home')}
      style={{
        padding: '1rem',
        borderRadius: '12px',
        border: workoutType === 'home'
          ? '2px solid #00ff87'
          : '1px solid rgba(255,255,255,0.1)',
        background: workoutType === 'home'
          ? 'rgba(0,255,135,0.1)'
          : 'rgba(255,255,255,0.03)',
        color: '#fff',
        cursor: 'pointer'
      }}
    >
      🏠 Home Workout
    </button>
  </div>
</div>

          {error && <div className="alert alert-error" style={{ marginBottom: '1rem' }}>⚠️ {error}</div>}

          <button
            id="workout-generate-btn"
            onClick={handleGetWorkout}
            className="btn btn-primary"
            disabled={!selectedGoal || loading}
            style={{ width: '100%', justifyContent: 'center' }}
          >
            {loading ? (
              <>
                <div className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} />
                Building your workout...
              </>
            ) : selectedGoal
              ? `💪 Get ${goalConfig?.label} ${workoutType === 'gym' ? 'Gym' : 'Home'} Workouts →`
              : 'Select a goal to continue'
            }
          </button>
        </div>

        {/* Results */}
        {fetched && (
          <div ref={workoutResultRef} className="animate-in">
            {Object.keys(workouts).length === 0 ? (
              <div className="glass-card" style={{ textAlign: 'center', padding: '4rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🤔</div>
                <h3 style={{ marginBottom: '0.5rem' }}>No workouts found</h3>
                <p style={{ color: 'var(--text-secondary)' }}>
                  Try a different goal or check that your dataset is loaded correctly.
                </p>
              </div>
            ) : (
              <>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.5rem',
                  flexWrap: 'wrap',
                  gap: '1rem',
                }}>
                  <div>
                    <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>
                      {goalConfig?.emoji} {goalConfig?.label} Workouts
                    </h2>
<p style={{ fontSize: '0.85rem' }}>
  Weekly workout split generated for your goal
</p>
                  </div>
                  <button
                    id="workout-refresh-btn"
                    onClick={handleGetWorkout}
                    className="btn btn-ghost btn-sm"
                  >🔄 Refresh</button>
                </div>

                <div
  className="glass-card"
  style={{
    marginBottom: "2rem",
    padding: "1.5rem",
  }}
>
  <h2>🤖 AI Workout Summary</h2>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
      gap: "1rem",
      marginTop: "1rem",
    }}
  >
    <div>
      <strong>Goal</strong>
      <p>{goalConfig?.label}</p>
    </div>

    <div>
      <strong>Workout Type</strong>
      <p>{workoutType}</p>
    </div>

    <div>
      <strong>Training Days</strong>
      <p>{Object.keys(workouts).length}</p>
    </div>

    <div>
      <strong>Total Exercises</strong>
      <p>{Object.values(workouts).flat().length}</p>
    </div>
  </div>
</div>

{Object.entries(workouts)
  .sort(([a], [b]) => {
    const order = {
      Monday: 1,
      Tuesday: 2,
      Wednesday: 3,
      Thursday: 4,
      Friday: 5,
      Saturday: 6,
      Sunday: 7,
    }

    const dayA = a.split(" - ")[0]
    const dayB = b.split(" - ")[0]

    return order[dayA] - order[dayB]
  })
  .map(([day, dayWorkouts]) => (
  
  <div
  key={day}
  className="glass-card"
  style={{
    marginBottom: "2rem",
    padding: "1.5rem",
  }}
>

    <h2
      style={{
        marginBottom: '1rem',
        fontSize: '1.4rem',
        fontWeight: '700',
        color: '#00ff87'
      }}
    >
      📅 {day}
    </h2>

    <div className="workout-grid">
      {dayWorkouts.map((w, i) => (
        <WorkoutCard
          key={`${day}-${i}`}
          workout={w}
          index={i}
        />
      ))}
    </div>
    

  </div>
))}
<div
  className="glass-card"
  style={{
    textAlign: "center",
    marginTop: "2rem",
  }}
>
  <h2>🎯 Next Step</h2>

  <p>
    Your workout plan is ready.
    Continue to weight prediction.
  </p>

  <button
    className="btn btn-primary"
    onClick={() => navigate("/predict")}
  >
    Predict Future Weight →
  </button>
</div>

                {/* Tips banner */}
                <div style={{
                  marginTop: '2.5rem',
                  padding: '2rem',
                  background: 'linear-gradient(135deg, rgba(0,255,135,0.07), rgba(124,58,237,0.07))',
                  border: '1px solid rgba(0,255,135,0.15)',
                  borderRadius: '16px',
                  display: 'flex',
                  gap: '2rem',
                  flexWrap: 'wrap',
                }}>
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>💡 Pro Tips</div>
                    <ul style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.8, paddingLeft: '1rem' }}>
                      <li>Warm up for 5-10 minutes before starting</li>
                      <li>Rest 60-90 seconds between sets</li>
                      <li>Stay hydrated throughout your workout</li>
                      <li>Cool down and stretch after each session</li>
                    </ul>
                  </div>
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>📅 Weekly Schedule</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {['Mon-Wed-Fri: Strength Training', 'Tue-Thu: Cardio + Flexibility', 'Sat: Active Recovery', 'Sun: Rest'].map(s => (
                        <div key={s} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ color: 'var(--accent-green)' }}>✓</span> {s}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
