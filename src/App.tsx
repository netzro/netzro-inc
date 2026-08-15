import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home'
import Services from './pages/Services'
import About from './pages/About'
import Contact from './pages/Contact'
import ClientLogin from './pages/ClientLogin'

export default function App() {
  return (
    <div className="site">
      <nav className="nav">
        <NavLink to="/" className="brand">
          Netzro<span className="brand-accent"> Inc</span>
        </NavLink>
        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/client-login">Client Login</NavLink>
          <NavLink to="/contact" className="nav-cta">Contact</NavLink>
        </div>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/client-login" element={<ClientLogin />} />
        </Routes>
      </main>

      <footer className="footer">
        <p><strong>Netzro Inc</strong> — Practical automation for small businesses.</p>
        <p className="muted">
          Contact: <a href="mailto:netzro@gmail.com">netzro@gmail.com</a> · Peace, Love, Balance.
        </p>
      </footer>
    </div>
  )
}
