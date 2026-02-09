import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Nav({ user, setUser }) {
  const navigate = useNavigate()

  function logout() {
    localStorage.removeItem('esa_user')
    setUser(null)
    navigate('/')
  }

  const role = user?.role

  return (
    <nav className="nav">
      <div className="brand">ESA-Connect</div>
      <div className="links">
        <Link to="/dashboard">Tableau</Link>
        <Link to="/notes">Notes</Link>
        <Link to="/absences">Absences</Link>
        <Link to="/timetable">Emplois du temps</Link>
        <Link to="/contacts">Contacts</Link>
      </div>
      <div className="user">
        <span>{user?.name} ({role})</span>
        <button onClick={logout} className="linkish">Déconnexion</button>
      </div>
    </nav>
  )
}
