import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Login({ setUser }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function submit(e) {
    e.preventDefault()
    const users = JSON.parse(localStorage.getItem('esa_users') || '[]')
    const found = users.find((u) => u.email === email && u.password === password)
    if (found) {
      const current = { name: found.name, role: found.role, email: found.email }
      localStorage.setItem('esa_user', JSON.stringify(current))
      setUser(current)
      navigate('/dashboard')
      return
    }
    setError("Utilisateur introuvable ou mot de passe incorrect. Inscrivez-vous d'abord.")
  }

  return (
    <div className="card center">
      <h2>Connexion</h2>
      <form onSubmit={submit} className="form">
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="votre@email.com" />

        <label>Mot de passe</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Mot de passe" />

        <button type="submit">Se connecter</button>
      </form>
      {error && <p style={{color:'darkred'}}>{error}</p>}

      <p className="muted">Pas encore inscrit ? <Link to="/register">Créer un compte</Link></p>
    </div>
  )
}
