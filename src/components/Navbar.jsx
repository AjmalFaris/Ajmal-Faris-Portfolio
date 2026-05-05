// ============================================================
//  Navbar.jsx  –  Frosted-glass fixed navigation
// ============================================================

import { useState } from 'react';
import './Navbar.css';

const links = ['Skills', 'Experience', 'Projects', 'Education', 'Contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <a href="#hero" className="nav-logo">Ajmal Faris</a>

      <ul className={`nav-links${open ? ' open' : ''}`}>
        {links.map((l) => (
          <li key={l}>
            <a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>
              {l}
            </a>
          </li>
        ))}
      </ul>

      <button className="nav-toggle" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
        <span /><span /><span />
      </button>
    </nav>
  );
}
