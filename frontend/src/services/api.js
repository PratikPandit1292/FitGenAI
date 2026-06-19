import axios from 'axios'

// Using relative paths - Vite dev server proxies these to Flask on port 5000
// In production, set VITE_API_URL env var or use Flask-served build
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const API = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
})

// Add response interceptor for better error handling
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNREFUSED' || !error.response) {
      error.message = 'Cannot connect to backend. Make sure Flask is running on port 5000.'
    }
    console.error('API Error:', error.response?.data || error.message)
    return Promise.reject(error)
  }
)

export const calculateBMI = (height, weight) =>
  API.post('/bmi', { height, weight })

export const calculateCalories = (
  user_id,
  age,
  gender,
  height,
  weight,
  activity_level,
  goal
) =>
  API.post('/calories', {
    user_id,
    age,
    gender,
    height,
    weight,
    activity_level,
    goal
  })

export const getDietPlan = (food_type, target_calories) =>
  API.post('/diet', { food_type, target_calories })

export const getWorkoutPlan = (goal, workout_type) =>
  API.post('/workout', {
    goal,
    workout_type
  })

export const predictWeight = (age, height, current_weight, daily_calories, goal) =>
  API.post('/predict-weight', { age, height, current_weight, daily_calories, goal })

export const getProfile = (user_id) =>
  API.get(`/profile/${user_id}`)

export const getProfileHistory = (user_id) =>
  API.get(`/profile-history/${user_id}`)

export default API
