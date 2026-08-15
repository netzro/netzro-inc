import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Netzro Inc</h1>
        <p className="lead">Practical automation for small businesses.</p>
        <p className="muted">
          We build low-cost, phone-friendly tools that help your business run on
          autopilot — from daily revenue tracking to full profit-and-loss
          dashboards.
        </p>
        <div className="btn-row" style={{ marginTop: '1.5rem' }}>
          <Link to="/services" className="btn">See Services</Link>
          <Link to="/contact" className="btn secondary">Get in Touch</Link>
        </div>
      </section>

      <h2 className="section-title">Popular tools</h2>
      <p className="section-sub">A few modules Nigerian small businesses use every day.</p>

      <div className="cards">
        <div className="card">
          <h3>Daily Revenue Tracker</h3>
          <p>Log daily income from any phone, with auto summaries — today, week,
          month, best day, and average per trip.</p>
          <p className="price">₦7,500</p>
        </div>
        <div className="card">
          <h3>Fuel &amp; Cost Logger</h3>
          <p>Record fuel and operating costs per vehicle or asset, and spot
          overspend early.</p>
          <p className="price">₦5,000</p>
        </div>
        <div className="card">
          <h3>Monthly P&amp;L Dashboard</h3>
          <p>Automated profit-and-loss built from your revenue and costs — no
          spreadsheets required.</p>
          <p className="price">₦7,500</p>
        </div>
      </div>

      <div className="btn-row" style={{ marginTop: '2rem' }}>
        <Link to="/services" className="btn">View all 5 modules &amp; bundles</Link>
      </div>
    </>
  )
}
