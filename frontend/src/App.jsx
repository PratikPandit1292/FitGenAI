import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import DietPlanner from './pages/DietPlanner'
import WorkoutPlanner from './pages/WorkoutPlanner'
import WeightPredictor from './pages/WeightPredictor'
import Login from './pages/Login'
import Register from './pages/Register'
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import Profile from './pages/Profile'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/diet"
  element={
    <ProtectedRoute>
      <DietPlanner />
    </ProtectedRoute>
  }
/>

<Route
  path="/workout"
  element={
    <ProtectedRoute>
      <WorkoutPlanner />
    </ProtectedRoute>
  }
/>

<Route
  path="/predict"
  element={
    <ProtectedRoute>
      <WeightPredictor />
    </ProtectedRoute>
  }
/>

<Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>

<Route
  path="/login"
  element={
    <PublicRoute>
      <Login />
    </PublicRoute>
  }
/>

<Route
  path="/register"
  element={
    <PublicRoute>
      <Register />
    </PublicRoute>
  }
/>
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
