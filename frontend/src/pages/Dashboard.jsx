import React, { useState, useRef, useEffect } from 'react'
import { calculateBMI, calculateCalories, getProfile, getProfileHistory } from '../services/api'
import FitnessJourney from "../components/FitnessJourney";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function Dashboard() {
  const authUser = JSON.parse(
  localStorage.getItem("fitgenai_auth")
);

const userName =
  authUser?.name || "Fitness Warrior";
  const [profile, setProfile] = useState(null);
  const [history, setHistory] = useState([]);
  const [bmiForm, setBmiForm]       = useState({ height: '', weight: '' })
  const [bmiResult, setBmiResult]   = useState(null)
  const [bmiLoading, setBmiLoading] = useState(false)
  const [bmiError, setBmiError]     = useState('')

  const [calForm, setCalForm] = useState({
    age: '', gender: 'male', height: '', weight: '',
    activity_level: 'moderate', goal: 'maintain',
  })
  const [calResult, setCalResult]   = useState(null)
  const [calLoading, setCalLoading] = useState(false)
  const [calError, setCalError]     = useState('')
  const bmiResultRef = useRef(null)
  const calorieResultRef = useRef(null)

  useEffect(() => {
  const fetchProfile = async () => {
    try {
      const res = await getProfile(authUser.user_id);

      setProfile(res.data.profile);
      const historyRes = await getProfileHistory(
  authUser.user_id
);

setHistory(historyRes.data.history);
    } catch (error) {
      console.error("Profile load failed:", error);
    }
  };

  if (authUser?.user_id) {
    fetchProfile();
  }
}, []);

  

  const handleBMI = async (e) => {
    e.preventDefault()
    setBmiError('')
    setBmiLoading(true)

try {
  const res = await calculateBMI(
    Number(bmiForm.height),
    Number(bmiForm.weight)
  )

  console.log("BMI DATA:", res.data)

  setBmiResult(res.data.bmi)
  setTimeout(() => {
  bmiResultRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "center",
  })
}, 300)

  const suggestedGoal = 
    res.data.bmi.suggested_goal?.toLowerCase() || ""

let recommendedGoal = "maintain"

if (suggestedGoal.includes("gain")) {
  recommendedGoal = "gain"
}
else if (suggestedGoal.includes("lose")) {
  recommendedGoal = "lose"
}
else if (suggestedGoal.includes("maintain")) {
  recommendedGoal = "maintain"
}

setCalForm(prev => ({
  ...prev,
  height: bmiForm.height,
  weight: bmiForm.weight,
  goal: recommendedGoal
}))

} catch {
  setBmiError('Backend unreachable. Ensure Flask is running on port 5000.')
}
  }

  const handleCalories = async (e) => {
    e.preventDefault()
    setCalError('')
    setCalLoading(true)
    try {
      const res = await calculateCalories(
  authUser.user_id,
  Number(calForm.age),
  calForm.gender,
  Number(calForm.height),
  Number(calForm.weight),
  calForm.activity_level,
  calForm.goal
)
      setCalResult(res.data)
      setTimeout(() => {
  calorieResultRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "center",
  })
}, 300)
      localStorage.setItem(
        "fitgenai_user",
        JSON.stringify({
          age: calForm.age,
          gender: calForm.gender,
          height: calForm.height,
          weight: calForm.weight,
          activity_level: calForm.activity_level,
          goal: calForm.goal,
          target_calories: res.data.target_calories
        })
)

    } catch {
      setCalError('Backend unreachable. Ensure Flask is running on port 5000.')
    } finally {
      setCalLoading(false)
    }
  }

  const getBmiInfo = (bmi) => {
    if (bmi < 18.5) return { label: 'Underweight', color: '#3b82f6', bg: 'rgba(59,130,246,0.15)', emoji: '🔵', pct: Math.round((bmi / 40) * 100) }
    if (bmi < 25)   return { label: 'Normal Weight', color: '#00ff87', bg: 'rgba(0,255,135,0.15)', emoji: '🟢', pct: Math.round((bmi / 40) * 100) }
    if (bmi < 30)   return { label: 'Overweight', color: '#f97316', bg: 'rgba(249,115,22,0.15)', emoji: '🟠', pct: Math.round((bmi / 40) * 100) }
    return { label: 'Obese', color: '#ef4444', bg: 'rgba(239,68,68,0.15)', emoji: '🔴', pct: Math.min(Math.round((bmi / 40) * 100), 100) }
  }

  const bmiInfo = bmiResult ? getBmiInfo(bmiResult.bmi) : null
  const chartData = history.map((item, index) => ({
  session: index + 1,
  weight: item.weight
}));

  return (
    <div style={{ paddingTop: 72, minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', padding: '3rem 2rem 2rem' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(0,255,135,0.1)', border: '1px solid rgba(0,255,135,0.3)',
          color: '#00ff87', padding: '6px 16px', borderRadius: 100,
          fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase',
          letterSpacing: '0.05em', marginBottom: '1.25rem',
        }}>
          <span style={{ width: 6, height: 6, background: '#00ff87', borderRadius: '50%', display: 'inline-block' }} />
          Health Dashboard
        </div>
        <h1
    style={{
      fontSize: "clamp(2rem,4vw,3rem)",
      fontWeight: 800,
      marginBottom: "0.5rem",
    }}
  >
    👋 Welcome Back, {userName}
  </h1>

  <h2
    style={{
      fontSize: "1.3rem",
      color: "#8892a4",
      fontWeight: 500,
      marginBottom: "1rem",
    }}
  >
    Your Health Metrics
  </h2>
        <p
  style={{
    color: "#8892a4",
    fontSize: "1.05rem",
    maxWidth: 600,
    margin: "0 auto",
  }}
>
  Ready to continue your fitness journey,{" "}
  <span style={{ color: "#00ff87", fontWeight: 700 }}>
    {userName}
  </span>
  ? Let's calculate your metrics and generate your AI-powered plan.
</p>
      </div>

      {profile && (
  <>
    

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
        gap: "1rem",
        maxWidth: "1100px",
        margin: "2rem auto",
        padding: "0 2rem",
      }}
    >
      <StatCard
        title="Current Weight"
        value={`${profile.weight} kg`}
        icon="⚖️"
      />

      <StatCard
        title="Goal"
        value={profile.goal}
        icon="🎯"
      />

      <StatCard
        title="Target Calories"
        value={`${Math.round(profile.target_calories)} kcal`}
        icon="🔥"
      />

      <StatCard
        title="Activity Level"
        value={profile.activity_level}
        icon="💪"
      />
    </div>
  </>
)}

{history.length > 0 && (
  <div
    style={{
      maxWidth: "1100px",
      margin: "0 auto 2rem",
      padding: "0 2rem",
    }}
  >
    <div
      style={{
        background: "rgba(10,25,47,0.7)",
        border: "1px solid rgba(124,58,237,0.2)",
        borderRadius: "24px",
        padding: "2rem",
        backdropFilter: "blur(20px)",
      }}
    >
      <h2
        style={{
          marginBottom: "1.5rem",
          fontSize: "1.5rem",
          fontWeight: "700",
        }}
      >
        📈 Weight Progress
      </h2>

      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="session" />

            <YAxis
              domain={[
                (dataMin) => dataMin - 2,
                (dataMax) => dataMax + 2
              ]}
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="weight"
              stroke="#00ff87"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
)}

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(340px,1fr))', gap: '2rem', maxWidth: 1100, margin: '0 auto', padding: '0 2rem 4rem' }}>

        {/* ── BMI CARD ── */}
        <div style={{
          background: 'rgba(10,25,47,0.7)', backdropFilter: 'blur(20px)',
          border: '1px solid rgba(124,58,237,0.2)', borderRadius: 24, padding: '2rem',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.75rem' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(0,255,135,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem' }}>⚡</div>
            <div>
              <div style={{ fontSize: '1.15rem', fontWeight: 700 }}>BMI Calculator</div>
              <div style={{ fontSize: '0.78rem', color: '#4a5568' }}>Body Mass Index</div>
            </div>
          </div>

          <form onSubmit={handleBMI}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#8892a4', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Height (cm)</label>
                <input
                  id="bmi-height"
                  type="number" placeholder="170"
                  value={bmiForm.height}
                  onChange={e => setBmiForm({ ...bmiForm, height: e.target.value })}
                  required min="100" max="250"
                  style={{ width: '100%', padding: '11px 14px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#f0f4ff', fontSize: '1rem', outline: 'none', fontFamily: 'Inter,sans-serif', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#8892a4', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Weight (kg)</label>
                <input
                  id="bmi-weight"
                  type="number" placeholder="70"
                  value={bmiForm.weight}
                  onChange={e => setBmiForm({ ...bmiForm, weight: e.target.value })}
                  required min="20" max="300"
                  style={{ width: '100%', padding: '11px 14px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#f0f4ff', fontSize: '1rem', outline: 'none', fontFamily: 'Inter,sans-serif', boxSizing: 'border-box' }}
                />
              </div>
            </div>

            {bmiError && (
              <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171', padding: '10px 14px', borderRadius: 8, fontSize: '0.875rem', marginBottom: '1rem' }}>
                ⚠️ {bmiError}
              </div>
            )}

            <button
              id="bmi-submit-btn"
              type="submit"
              disabled={bmiLoading}
              style={{
                width: '100%', padding: '13px', borderRadius: 8, border: 'none',
                background: 'linear-gradient(135deg,#00ff87,#7c3aed)',
                color: '#000', fontWeight: 700, fontSize: '1rem', cursor: bmiLoading ? 'not-allowed' : 'pointer',
                opacity: bmiLoading ? 0.7 : 1, fontFamily: 'Inter,sans-serif',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}
            >
              {bmiLoading ? 'Calculating...' : '⚡ Calculate BMI'}
            </button>
          </form>

          {/* BMI Result */}
          {bmiResult && bmiInfo && (
            <div style={{ marginTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '2rem' }}>
              {/* Big BMI number */}
              <div ref={bmiResultRef}
              style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '0.72rem', color: '#4a5568', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>Your BMI Score</div>
                <div style={{ fontSize: '5rem', fontWeight: 900, lineHeight: 1, color: bmiInfo.color }}>
                  {bmiResult.bmi}
                </div>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 12,
                  padding: '7px 20px', borderRadius: 100,
                  background: bmiInfo.bg,
                  color: bmiInfo.color, fontWeight: 700, fontSize: '0.95rem',
                }}>
                  {bmiInfo.emoji} {bmiInfo.label}
                </div>
              </div>

              {/* Progress bar */}
              <div style={{ marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#8892a4', marginBottom: 6 }}>
                  <span>BMI Position</span>
                  <span style={{ color: bmiInfo.color, fontWeight: 700 }}>{bmiResult.bmi}</span>
                </div>
                <div style={{ height: 10, background: 'rgba(255,255,255,0.07)', borderRadius: 5, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', width: `${bmiInfo.pct}%`,
                    background: bmiInfo.color,
                    borderRadius: 5,
                    boxShadow: `0 0 12px ${bmiInfo.color}88`,
                    transition: 'width 1s ease',
                  }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.62rem', color: '#4a5568', marginTop: 4 }}>
                  <span>10</span><span>18.5</span><span>25</span><span>30</span><span>40+</span>
                </div>
              </div>

              {/* Color scale legend */}
              <div style={{ display: 'flex', borderRadius: 6, overflow: 'hidden', height: 8, marginBottom: 4 }}>
                <div style={{ flex: 1, background: '#3b82f6' }} title="Underweight" />
                <div style={{ flex: 1.3, background: '#00ff87' }} title="Normal" />
                <div style={{ flex: 1, background: '#f97316' }} title="Overweight" />
                <div style={{ flex: 1, background: '#ef4444' }} title="Obese" />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.62rem', color: '#4a5568', marginBottom: '1.25rem' }}>
                <span style={{ color: '#3b82f6' }}>Under</span>
                <span style={{ color: '#00ff87' }}>Normal</span>
                <span style={{ color: '#f97316' }}>Over</span>
                <span style={{ color: '#ef4444' }}>Obese</span>
              </div>

              {/* Suggested goal */}
              <div style={{ padding: '1rem', background: 'rgba(0,255,135,0.07)', border: '1px solid rgba(0,255,135,0.2)', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: '#8892a4' }}>Suggested Goal</span>
                <span style={{ fontWeight: 700, color: '#00ff87', textTransform: 'capitalize' }}>
                  🎯 {bmiResult.suggested_goal} weight
                </span>
              </div>
            </div>
          )}
        </div>

        {/* ── CALORIE CARD ── */}
        <div style={{
          background: 'rgba(10,25,47,0.7)', backdropFilter: 'blur(20px)',
          border: '1px solid rgba(124,58,237,0.2)', borderRadius: 24, padding: '2rem',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.75rem' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(249,115,22,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem' }}>🔥</div>
            <div>
              <div style={{ fontSize: '1.15rem', fontWeight: 700 }}>Calorie Calculator</div>
              <div style={{ fontSize: '0.78rem', color: '#4a5568' }}>Mifflin-St Jeor Formula</div>
            </div>
          </div>

          <form onSubmit={handleCalories}>
            {/* Age + Gender */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#8892a4', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Age</label>
                <input
                  id="cal-age" type="number" placeholder="25"
                  value={calForm.age}
                  onChange={e => setCalForm({ ...calForm, age: e.target.value })}
                  required min="10" max="120"
                  style={{ width: '100%', padding: '11px 14px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#f0f4ff', fontSize: '1rem', outline: 'none', fontFamily: 'Inter,sans-serif', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#8892a4', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Gender</label>
                <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: 8, padding: 3, gap: 3 }}>
                  {['male','female'].map(g => (
                    <button key={g} type="button" id={`cal-gender-${g}`}
                      onClick={() => setCalForm({ ...calForm, gender: g })}
                      style={{
                        flex: 1, padding: '9px', borderRadius: 6, border: 'none', cursor: 'pointer',
                        background: calForm.gender === g ? 'linear-gradient(135deg,#00ff87,#7c3aed)' : 'transparent',
                        color: calForm.gender === g ? '#000' : '#8892a4',
                        fontWeight: calForm.gender === g ? 700 : 500,
                        fontSize: '0.85rem', fontFamily: 'Inter,sans-serif',
                      }}
                    >{g === 'male' ? '♂ Male' : '♀ Female'}</button>
                  ))}
                </div>
              </div>
            </div>

            {/* Height + Weight */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#8892a4', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Height (cm)</label>
                <input id="cal-height" type="number" placeholder="170"
                  value={calForm.height} onChange={e => setCalForm({ ...calForm, height: e.target.value })}
                  required min="100" max="250"
                  style={{ width: '100%', padding: '11px 14px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#f0f4ff', fontSize: '1rem', outline: 'none', fontFamily: 'Inter,sans-serif', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#8892a4', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Weight (kg)</label>
                <input id="cal-weight" type="number" placeholder="70"
                  value={calForm.weight} onChange={e => setCalForm({ ...calForm, weight: e.target.value })}
                  required min="20" max="300"
                  style={{ width: '100%', padding: '11px 14px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#f0f4ff', fontSize: '1rem', outline: 'none', fontFamily: 'Inter,sans-serif', boxSizing: 'border-box' }}
                />
              </div>
            </div>

            {/* Activity */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#8892a4', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Activity Level</label>
              <select id="cal-activity" value={calForm.activity_level}
                onChange={e => setCalForm({ ...calForm, activity_level: e.target.value })}
                style={{ width: '100%', padding: '11px 14px', background: 'rgba(10,25,47,0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#f0f4ff', fontSize: '1rem', outline: 'none', fontFamily: 'Inter,sans-serif', boxSizing: 'border-box', appearance: 'none', cursor: 'pointer' }}
              >
                <option value="sedentary">🪑 Sedentary (little/no exercise)</option>
                <option value="light">🚶 Light (1–3 days/week)</option>
                <option value="moderate">🏃 Moderate (3–5 days/week)</option>
                <option value="active">💪 Active (6–7 days/week)</option>
                <option value="very_active">🔥 Very Active (twice/day)</option>
              </select>
            </div>

            {/* Goal */}
            <div style={{ color: "white", marginTop: "10px" }}>
              Current Goal State: {calForm.goal}
            </div>
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: '#8892a4', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Goal</label>
              <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: 8, padding: 3, gap: 3 }}>
                {[{v:'lose',l:'📉 Lose'},{v:'maintain',l:'⚖️ Maintain'},{v:'gain',l:'📈 Gain'}].map(g => (
                  <button key={g.v} type="button" id={`cal-goal-${g.v}`}
                    onClick={() => setCalForm({ ...calForm, goal: g.v })}
                    style={{
                      flex: 1, padding: '9px 4px', borderRadius: 6, border: 'none', cursor: 'pointer',
                      background: calForm.goal === g.v ? 'linear-gradient(135deg,#00ff87,#7c3aed)' : 'transparent',
                      color: calForm.goal === g.v ? '#000' : '#8892a4',
                      fontWeight: calForm.goal === g.v ? 700 : 500,
                      fontSize: '0.82rem', fontFamily: 'Inter,sans-serif', whiteSpace: 'nowrap',
                    }}
                  >{g.l}</button>
                ))}
              </div>
            </div>

            {calError && (
              <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171', padding: '10px 14px', borderRadius: 8, fontSize: '0.875rem', marginBottom: '1rem' }}>
                ⚠️ {calError}
              </div>
            )}

            <button id="cal-submit-btn" type="submit" disabled={calLoading}
              style={{
                width: '100%', padding: '13px', borderRadius: 8, border: 'none',
                background: 'linear-gradient(135deg,#00ff87,#7c3aed)',
                color: '#000', fontWeight: 700, fontSize: '1rem', cursor: calLoading ? 'not-allowed' : 'pointer',
                opacity: calLoading ? 0.7 : 1, fontFamily: 'Inter,sans-serif',
              }}
            >
              {calLoading ? 'Calculating...' : '🔥 Calculate Calories'}
            </button>
          </form>

          {/* Calorie Result */}
          {calResult && (
            <div ref={calorieResultRef}
            style={{ marginTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '2rem' }}>
              {/* Target big number */}
              <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
                <div style={{ fontSize: '0.72rem', color: '#4a5568', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>Daily Target</div>
                <div style={{
                  fontSize: '4.5rem', fontWeight: 900, lineHeight: 1,
                  background: 'linear-gradient(135deg,#00ff87,#7c3aed)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                }}>
                  {Math.round(calResult.target_calories)}
                </div>
                <div style={{ color: '#8892a4', marginTop: 6 }}>kcal / day</div>
              </div>

              {/* Three bars */}
              {[
                { label: 'BMR (Basal Rate)',  value: calResult.bmr,                  color: '#7c3aed' },
                { label: 'Maintenance',       value: calResult.maintenance_calories,  color: '#3b82f6' },
                { label: 'Your Target',       value: calResult.target_calories,       color: '#00ff87' },
              ].map(b => (
                <div key={b.label} style={{ marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: '0.83rem' }}>
                    <span style={{ color: '#8892a4' }}>{b.label}</span>
                    <span style={{ color: b.color, fontWeight: 700 }}>{Math.round(b.value)} kcal</span>
                  </div>
                  <div style={{ height: 8, background: 'rgba(255,255,255,0.07)', borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${Math.min((b.value / calResult.maintenance_calories) * 90, 100)}%`,
                      background: b.color,
                      borderRadius: 4,
                      boxShadow: `0 0 10px ${b.color}66`,
                    }} />
                  </div>
                </div>
              ))}

              {/* Goal chip */}
              <div style={{ marginTop: '1.25rem', padding: '1rem 1.25rem', background: 'rgba(0,255,135,0.07)', border: '1px solid rgba(0,255,135,0.2)', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: '#8892a4' }}>Your goal</span>
                <span style={{ fontWeight: 700, textTransform: 'capitalize', color: calResult.goal === 'lose' ? '#f97316' : calResult.goal === 'gain' ? '#00ff87' : '#3b82f6' }}>
                  {calResult.goal === 'lose' ? '📉' : calResult.goal === 'gain' ? '📈' : '⚖️'} {calResult.goal} Weight
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 2rem 4rem"
        }}
      >
        <FitnessJourney />
      </div>
    </div>
  )

function StatCard({ title, value, icon }) {
  return (
    <div
      style={{
        background: "rgba(10,25,47,0.7)",
        border: "1px solid rgba(124,58,237,0.2)",
        borderRadius: "18px",
        padding: "1.25rem",
        textAlign: "center",
        backdropFilter: "blur(20px)",
      }}
    >
      <div
        style={{
          fontSize: "2rem",
          marginBottom: "0.5rem",
        }}
      >
        {icon}
      </div>

      <div
        style={{
          color: "#8892a4",
          fontSize: "0.85rem",
          marginBottom: "0.5rem",
        }}
      >
        {title}
      </div>

      <div
        style={{
          color: "#f0f4ff",
          fontWeight: "700",
          fontSize: "1.1rem",
        }}
      >
        {value}
      </div>
    </div>
  );
}

}


