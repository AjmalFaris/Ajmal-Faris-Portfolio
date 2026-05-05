// ============================================================
//  Hero.jsx  –  Two-column hero with floating 3D card
// ============================================================

import { personalInfo, stats } from '../data/resumeData';
import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      {/* ---- Left ---- */}
      <div className="hero-left">
        <div className="availability-tag">
          <span className="pulse-dot" />
          Available for opportunities
        </div>

        <h1 className="hero-name">
          Ajmal<br />Faris
        </h1>

        <p className="hero-title">
          Full Stack Developer · <span>MERN Stack</span> · Software Engineer
        </p>

        <p className="hero-desc">{personalInfo.summary}</p>

        <div className="hero-ctas">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact"  className="btn-secondary">Get in Touch</a>
        </div>
      </div>

      {/* ---- Right / Floating card ---- */}
      <div className="hero-right">
        <div className="hero-card-wrap">
          <div className="glow-orb" />
          <div className="dashed-ring" />

          <div className="hero-card">
            <div className="card-avatar">AF</div>
            <div className="card-name">S A Mohammad<br />Ajmal Faris</div>
            <div className="card-role">Full Stack Dev</div>

            <div className="card-stats">
              {stats.map((s) => (
                <div key={s.label} className="stat-item">
                  <div className="stat-num">{s.num}</div>
                  <div className="stat-lbl">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
