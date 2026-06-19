import React from 'react'

export default function DietCard({ meal, items = [], target }) {
  const mealConfig = {
    breakfast: { icon: '🌅', color: '#f97316', bg: 'rgba(249, 115, 22, 0.12)' },
    lunch: { icon: '☀️', color: '#eab308', bg: 'rgba(234, 179, 8, 0.12)' },
    dinner: { icon: '🌙', color: '#7c3aed', bg: 'rgba(124, 58, 237, 0.12)' },
    snack: { icon: '🍎', color: '#00ff87', bg: 'rgba(0, 255, 135, 0.12)' },
  }

  const config = mealConfig[meal?.toLowerCase()] || mealConfig.snack

  return (
    <div className="meal-section animate-in">
      <div className="meal-header">
        <div className="meal-title">
          <div className="meal-icon" style={{ background: config.bg, fontSize: '1.3rem' }}>
            {config.icon}
          </div>
          <span style={{ textTransform: 'capitalize', fontWeight: 700 }}>{meal}</span>
        </div>
        {target && (
          <div className="meal-target">
            Target: {target} kcal
          </div>
        )}
      </div>

      <div className="food-items">
        {items.map((item, i) => (
          <div key={i} className="food-item" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="food-name">{item.Food_Name}</div>
            <div className="food-meta">
              <span className="food-serving">{item.Serving_Size}</span>
              <span className="food-calories" style={{ color: config.color }}>
                {item.Calories} kcal
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
