import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function getUser() {
  try {
    return JSON.parse(localStorage.getItem('esa_user'))
  } catch (e) {
    return null
  }
}

export default function Dashboard() {
  const user = getUser()
  const [seeded, setSeeded] = useState(false)

  function seedDemoUsers() {
    const demo = [
      { name: 'Alice Étudiant', email: 'alice@student.local', password: 'password', role: 'student' },
      { name: 'Bob Prof', email: 'bob@teacher.local', password: 'password', role: 'teacher' },
      { name: 'Claire Parent', email: 'claire@parent.local', password: 'password', role: 'parent' },
      { name: 'Admin', email: 'admin@esatic.local', password: 'password', role: 'admin' },
    ]
    localStorage.setItem('esa_users', JSON.stringify(demo))
    setSeeded(true)
  }

  const role = user?.role

  const commonTiles = [
    { to: '/timetable', label: 'Emplois du temps' },
    { to: '/contacts', label: 'Contacts enseignants' },
  ]

  let tiles = []
  if (role === 'student') {
    tiles = [
      { to: '/notes', label: 'Consulter les notes' },
      { to: '/absences', label: 'Mes absences' },
      ...commonTiles,
    ]
  } else if (role === 'teacher') {
    tiles = [
      { to: '/notes', label: 'Saisir / Gérer les notes' },
      { to: '/absences', label: 'Gérer les absences' },
      { to: '/contacts', label: 'Liste élèves / contacts' },
      ...commonTiles,
    ]
  } else if (role === 'parent') {
    tiles = [
      { to: '/notes', label: 'Résultats de mon enfant' },
      { to: '/absences', label: 'Absences de mon enfant' },
      ...commonTiles,
    ]
  } else if (role === 'admin') {
    tiles = [
      { to: '/admin/users', label: 'Gestion des utilisateurs' },
      { to: '/admin/reports', label: 'Rapports & statistiques' },
      ...commonTiles,
    ]
  } else {
    tiles = [...commonTiles]
  }

  return (
    <div className="card">
      <h2>Tableau de bord</h2>
      <p>
        Bienvenue, <strong>{user?.name || 'Invité'}</strong> — rôle : <em>{role || 'aucun'}</em>
      </p>

      <div className="grid">
        {tiles.map((t) => (
          <Link className="tile" key={t.label} to={t.to}>
            {t.label}
          </Link>
        ))}
      </div>

      <div style={{marginTop:16}}>
        <p className="muted-block">Astuce: si vous n'avez pas d'utilisateurs de test, vous pouvez pré-remplir des comptes de démonstration (mot de passe: <strong>password</strong>).</p>
        <div style={{display:'flex',gap:8,marginTop:8}}>
          <button className="secondary" onClick={seedDemoUsers}>Pré-remplir comptes de démonstration</button>
          {seeded && <span className="badge">Comptes ajoutés</span>}
        </div>
      </div>
    </div>
  )
}
