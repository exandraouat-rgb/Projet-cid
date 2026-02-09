import React, { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Notes from './pages/Notes'
import Absences from './pages/Absences'
import Timetable from './pages/Timetable'
import Contacts from './pages/Contacts'
import Nav from './components/Nav'

function getUser() {
  try {
    return JSON.parse(localStorage.getItem('esa_user'))
  } catch (e) {
    return null
  }
}

export default function App() {
  const [user, setUser] = useState(getUser())

  function RequireAuth({ children }) {
    if (!user) return <Navigate to="/" replace />
    return children
  }

  return (
    <div className="app-root">
      {user && <Nav user={user} setUser={setUser} />}
      <main className="main">
        <Routes>
          <Route path="/" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register setUser={setUser} />} />
          <Route
            path="/dashboard"
            element={
              <RequireAuth>
                <Dashboard />
              </RequireAuth>
            }
          />
          <Route
            path="/notes"
            element={
              <RequireAuth>
                <Notes />
              </RequireAuth>
            }
          />
          <Route
            path="/absences"
            element={
              <RequireAuth>
                <Absences />
              </RequireAuth>
            }
          />
          <Route
            path="/timetable"
            element={
              <RequireAuth>
                <Timetable />
              </RequireAuth>
            }
          />
          <Route
            path="/contacts"
            element={
              <RequireAuth>
                <Contacts />
              </RequireAuth>
            }
          />
        </Routes>
      </main>
    </div>
  )
}
