import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import Dashboard from './pages/Dashboard.jsx/index.js'
import Books from './pages/Books'
import Assignments from './pages/Assignments'
import Notices from './pages/Notices'
import Quizzes from './pages/Quizzes'
import Competitions from './pages/Competitions'
import Events from './pages/Events'
import ProtectedRoute from './routes/ProtectedRoute.js'
import Navbar from './components/Navbar'


export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="px-4 py-8 max-w-6xl mx-auto">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />


          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/books" element={<Books />} />
            <Route path="/assignments" element={<Assignments />} />
            <Route path="/notices" element={<Notices />} />
            <Route path="/quizzes" element={<Quizzes />} />
            <Route path="/competitions" element={<Competitions />} />
            <Route path="/events" element={<Events />} />
          </Route>
        </Routes>
      </main>
    </div>
  )
}