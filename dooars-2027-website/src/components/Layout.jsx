import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight, Atom } from 'lucide-react'
import { conference } from '../data/content'

const links = [
  ['Home', '/'], ['About', '/about'], ['Call for Papers', '/call-for-papers'], ['Tracks', '/tracks'],
  ['Authors', '/authors'], ['Committees', '/committees'], ['Dates', '/dates'], ['Program', '/program'], ['Registration', '/registration'], ['Venue', '/venue']
]

export function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const close = () => setOpen(false)
  return <header className="site-header">
    <div className="top-bar"><div className="container"><span>{conference.date} · {conference.location}</span></div></div>
    <div className="masthead container">
      <img className="sb-logo" src="/ieee-sb-jgec.png" alt="IEEE Student Branch, Jalpaiguri Government Engineering College"/>
      <Link to="/" className="mast-title" onClick={close}><strong>{conference.acronym}</strong><span>International Conference on {conference.title}</span><small>Jalpaiguri Government Engineering College, West Bengal, India</small></Link>
    </div>
    <div className="nav-wrap"><div className="container nav-row">
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
      <nav className={open ? 'main-nav open' : 'main-nav'}>
        {links.map(([label, path]) => <NavLink key={path} to={path} onClick={close} className={({isActive}) => isActive ? 'active' : ''}>{label}</NavLink>)}
        <Link to="/contact" className="nav-contact" onClick={close}>Contact <ArrowUpRight size={15}/></Link>
      </nav>
    </div></div>
    {location.pathname !== '/' && <div className="nav-progress"/>}
  </header>
}

export function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div className="footer-brand">
       
        <div className="brand brand-light"><span className="brand-mark"><Atom size={25}/></span><span><strong>DOOARS <b>2027</b></strong><small>JGEC · INTERNATIONAL CONFERENCE</small></span></div>
        <p>Digital Optimization, Operations & AI for Resilient and Sustainable Engineering Systems.</p>
        <span className="footer-note"></span>
      </div>
      <div><h4>Explore</h4><Link to="/about">About the Conference</Link><Link to="/call-for-papers">Call for Papers</Link><Link to="/tracks">Technical Tracks</Link><Link to="/committees">Committees</Link></div>
      <div><h4>For Authors</h4><Link to="/authors">Submission Guidelines</Link><Link to="/dates">Important Dates</Link><Link to="/authors#faq">FAQs</Link><Link to="/contact">Contact Secretariat</Link></div>
      <div><h4>Conference Secretariat</h4><p>Jalpaiguri Government Engineering College<br/>PO–JGEC, Jalpaiguri<br/>West Bengal 735102, India</p><a href="mailto:santanu.das@ee.jgec.ac.in">santanu.das@ee.jgec.ac.in</a></div>
    </div>
    <div className="container footer-bottom"><span>© 2026 DOOARS 2027, Jalpaiguri Government Engineering College</span><span>Conference Record: 73438</span></div>
    <div className="container disclaimer">Publication in IEEE Xplore is subject to IEEE approval and quality requirements.</div>
  </footer>
}

export function PageHero({eyebrow, title, description}) {
  return <section className="page-hero"><div className="container"><div className="eyebrow"><span/> {eyebrow}</div><h1>{title}</h1><p>{description}</p></div></section>
}

export function SectionHeading({eyebrow, title, text, center=false}) {
  return <div className={`section-heading ${center ? 'center' : ''}`}><div className="eyebrow"><span/>{eyebrow}</div><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

export function Notice({children}) { return <div className="notice"><span className="notice-dot"/> <div>{children}</div></div> }