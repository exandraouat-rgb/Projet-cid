import React from 'react'

const timetable = [
  { day: 'Lundi', schedule: '08:00 - 12:00 : Math / 14:00 - 16:00 : Physique' },
  { day: 'Mardi', schedule: '08:00 - 10:00 : Anglais / 10:30 - 12:00 : Info' },
  { day: 'Mercredi', schedule: '08:00 - 12:00 : TD' },
]

export default function Timetable() {
  return (
    <div className="card">
      <h2>Emplois du temps</h2>
      <ul className="list">
        {timetable.map((t) => (
          <li key={t.day}>
            <strong>{t.day}:</strong> {t.schedule}
          </li>
        ))}
      </ul>
    </div>
  )
}
