import React from 'react'

const mockNotes = [
  { subject: 'Mathématiques', coefficient: 3, note: 15 },
  { subject: 'Physique', coefficient: 2, note: 13 },
  { subject: 'Anglais', coefficient: 1, note: 16 },
]

export default function Notes() {
  const moyenne = (
    mockNotes.reduce((s, n) => s + n.note * n.coefficient, 0) /
    mockNotes.reduce((s, n) => s + n.coefficient, 0)
  ).toFixed(2)

  return (
    <div className="card">
      <h2>Notes et résultats</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Matière</th>
            <th>Coefficient</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          {mockNotes.map((n) => (
            <tr key={n.subject}>
              <td>{n.subject}</td>
              <td>{n.coefficient}</td>
              <td>{n.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="muted">Moyenne générale : <strong>{moyenne}</strong></p>
    </div>
  )
}
