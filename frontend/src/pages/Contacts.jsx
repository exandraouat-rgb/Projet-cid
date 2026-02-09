import React from 'react'

const contacts = [
  { name: 'Dr. Kouassi', subject: 'Mathématiques', email: 'kouassi@esatic.ci' },
  { name: 'Mme. Dia', subject: 'Anglais', email: 'dia@esatic.ci' },
]

export default function Contacts() {
  return (
    <div className="card">
      <h2>Contacts enseignants</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Matière</th>
            <th>Contact</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((c) => (
            <tr key={c.email}>
              <td>{c.name}</td>
              <td>{c.subject}</td>
              <td>{c.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
