import React from 'react'

const mockAbsences = [
  { date: '2026-02-01', reason: 'Maladie', status: 'Justifiée' },
  { date: '2026-01-20', reason: 'Retard', status: 'Non justifiée' },
]

export default function Absences() {
  return (
    <div className="card">
      <h2>Suivi des absences</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Motif</th>
            <th>Statut</th>
          </tr>
        </thead>
        <tbody>
          {mockAbsences.map((a, i) => (
            <tr key={i}>
              <td>{a.date}</td>
              <td>{a.reason}</td>
              <td>{a.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
