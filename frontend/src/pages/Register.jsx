import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const roles = [
  { value: 'student', label: 'Étudiant' },
  { value: 'teacher', label: 'Professeur' },
  { value: 'parent', label: 'Parent' },
  { value: 'admin', label: 'Administrateur' },
]

export default function Register({ setUser }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('student')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function submit(e) {
    e.preventDefault()
    setError('')
    if (!name || !email || !password) {
      setError('Veuillez remplir tous les champs.')
      return
    }
    const users = JSON.parse(localStorage.getItem('esa_users') || '[]')
    if (users.find((u) => u.email === email)) {
      setError('Un compte existe déjà avec cet email.')
      return
    }
    const newUser = { name, email, password, role }
    users.push(newUser)
    localStorage.setItem('esa_users', JSON.stringify(users))
    const current = { name, email, role }
    localStorage.setItem('esa_user', JSON.stringify(current))
    setUser(current)
    navigate('/dashboard')
  }

  return (
    <div className="card center">
      <h2>Inscription</h2>
      <form onSubmit={submit} className="form">
        <label>Nom complet</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Votre nom" />

        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="votre@email.com" />

        <label>Mot de passe</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Mot de passe" />

        <label>Rôle</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          {roles.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>

        <button type="submit">Créer un compte</button>
      </form>
      {error && <p style={{color:'darkred'}}>{error}</p>}
      <p className="muted">Déjà inscrit ? <a href="/">Se connecter</a></p>
    </div>
  )
}
