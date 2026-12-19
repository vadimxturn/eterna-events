const services = [
  { title: 'Weddings', text: 'Full planning or day-of coordination, from venue to last dance.' },
  { title: 'Corporate Events', text: 'Launches, galas, conferences and team events that run on time.' },
  { title: 'Private Celebrations', text: 'Birthdays, anniversaries and milestones done right.' },
  { title: 'Design & Decor', text: 'Florals, lighting and styling built around your vision.' },
]

export default function Services() {
  return (
    <section id="services" className="section">
      <h2>What we do</h2>
      <div className="grid">
        {services.map((s) => (
          <div key={s.title} className="card">
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
