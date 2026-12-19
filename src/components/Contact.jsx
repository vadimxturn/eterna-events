import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    // TODO: send to GoHighLevel webhook or an /api route
    console.log('Lead:', data)
    setSent(true)
  }

  return (
    <section id="contact" className="section">
      <h2>Tell us about your event</h2>
      {sent ? (
        <p className="thanks">Thanks! We'll reach out within 24 hours.</p>
      ) : (
        <form className="form" onSubmit={handleSubmit}>
          <input name="name" placeholder="Full name" required />
          <input name="email" type="email" placeholder="Email" required />
          <input name="phone" type="tel" placeholder="Phone" />
          <select name="type" defaultValue="">
            <option value="" disabled>Event type</option>
            <option>Wedding</option>
            <option>Corporate</option>
            <option>Private celebration</option>
            <option>Other</option>
          </select>
          <input name="date" type="date" />
          <textarea name="details" rows="4" placeholder="Guest count, venue, vibe..." />
          <button type="submit" className="btn">Request a Quote</button>
        </form>
      )}
    </section>
  )
}
