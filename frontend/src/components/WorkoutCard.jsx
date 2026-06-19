import React from 'react'

const DIFFICULTY_COLOR = {
  beginner: { bg: 'rgba(0, 255, 135, 0.15)', color: '#00ff87' },
  intermediate: { bg: 'rgba(249, 115, 22, 0.15)', color: '#f97316' },
  advanced: { bg: 'rgba(239, 68, 68, 0.15)', color: '#ef4444' },
}

export default function WorkoutCard({ workout, index }) {
  const difficultyKey = (workout?.Difficulty || workout?.difficulty || 'intermediate').toLowerCase()
  const diff = DIFFICULTY_COLOR[difficultyKey] || DIFFICULTY_COLOR.intermediate

  return (
    <div
      className="workout-card"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div style={{
          width: 44, height: 44,
          background: 'rgba(124, 58, 237, 0.15)',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.4rem',
        }}>
          🏋️
        </div>
        <div style={{
          padding: '4px 10px',
          borderRadius: '100px',
          fontSize: '0.72rem',
          fontWeight: 700,
          background: diff.bg,
          color: diff.color,
          textTransform: 'capitalize',
        }}>
          {workout?.Difficulty || workout?.difficulty || 'Intermediate'}
        </div>
      </div>

<div className="workout-name">
  {
    workout?.Workout_Name ||
    workout?.workout_name ||
    workout?.Exercise_Name ||
    workout?.Exercise ||
    workout?.exercise_name ||
    workout?.name ||
    'Exercise'
  }
</div>

      {(workout?.Description || workout?.description) && (
        <div style={{
          fontSize: '0.82rem',
          color: 'var(--text-secondary)',
          marginTop: '0.5rem',
          lineHeight: 1.5,
        }}>
          {workout?.Description || workout?.description}
        </div>
      )}

      <div className="workout-tags">
        {(workout?.Muscle_Group || workout?.muscle_group) && (
          <span className="workout-tag tag-muscle">
            💪 {workout?.Muscle_Group || workout?.muscle_group}
          </span>
        )}
        {(workout?.Sets || workout?.sets) && (
          <span className="workout-tag tag-sets">
            🔁 {workout?.Sets || workout?.sets} sets × {workout?.Reps || workout?.reps || '?'} reps
          </span>
        )}
        {(workout?.Equipment || workout?.equipment) && (
          <span className="workout-tag tag-equipment">
            🔧 {workout?.Equipment || workout?.equipment}
          </span>
        )}
        {(workout?.Duration || workout?.duration) && (
          <span className="workout-tag tag-difficulty">
            ⏱ {workout?.Duration || workout?.duration}
          </span>
        )}
      </div>
    </div>
  )
}
