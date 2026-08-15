import { Link } from 'react-router-dom'

const modules = [
  {
    name: 'Daily Revenue Tracker',
    price: '₦7,500',
    desc: 'Log daily income from any phone; auto summaries (today / week / month / best day / avg per trip).',
  },
  {
    name: 'Fuel & Cost Logger',
    price: '₦5,000',
    desc: 'Record fuel + operating costs per vehicle/asset; spot overspend early.',
  },
  {
    name: 'Maintenance Log',
    price: '₦5,000',
    desc: 'Log servicing/repairs with dates + reminders; extend asset life.',
  },
  {
    name: 'Monthly P&L Dashboard',
    price: '₦7,500',
    desc: 'Automated profit/loss from revenue + costs.',
  },
  {
    name: 'Staff / Phone Interface',
    price: '₦5,000',
    desc: 'A link your team uses to input data themselves.',
  },
]

const bundles = [
  { name: 'Starter', desc: 'Revenue Tracker', price: '₦7,500' },
  { name: 'Operations Pack', desc: 'Revenue Tracker + Fuel & Cost Logger + Maintenance Log', price: '₦17,000' },
  { name: 'Full Suite', desc: 'All 5 modules', price: '₦30,000' },
]

export default function Services() {
  return (
    <>
      <h1 className="section-title">Services</h1>
      <p className="section-sub">Phone-friendly, low-cost automation modules — built around how your business actually works.</p>

      <div className="cards">
        {modules.map((m) => (
          <div className="card" key={m.name}>
            <h3>{m.name}</h3>
            <p>{m.desc}</p>
            <p className="price">{m.price}</p>
          </div>
        ))}
      </div>

      <h2 className="section-title" style={{ marginTop: '2.5rem' }}>Bundles</h2>
      <p className="section-sub">Save when you combine modules.</p>

      {bundles.map((b) => (
        <div className="bundle" key={b.name}>
          <strong>{b.name}</strong> — {b.desc} · <span className="price">{b.price}</span>
        </div>
      ))}

      <div className="btn-row" style={{ marginTop: '2rem' }}>
        <Link to="/contact" className="btn">Request a setup</Link>
      </div>
    </>
  )
}
