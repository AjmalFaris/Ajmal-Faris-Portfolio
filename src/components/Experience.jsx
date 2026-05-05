// ============================================================
//  Experience.jsx  –  Vertical timeline with scroll reveal
// ============================================================

import { useEffect, useRef } from 'react';
import { experience } from '../data/resumeData';
import './Experience.css';

function TimelineItem({ item, delay }) {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add('visible'); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="timeline-item"
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="timeline-dot" />
      <div className="timeline-card">
        <div className="timeline-header">
          <div>
            <div className="timeline-role">{item.role}</div>
            <div className="timeline-company">{item.company}</div>
          </div>
          <div className="timeline-meta">
            <div className="timeline-date">{item.dates}</div>
            <div className="timeline-loc">{item.location}</div>
          </div>
        </div>

        <ul className="timeline-body">
          {item.bullets.map((b, i) => <li key={i}>{b}</li>)}
        </ul>

        <div className="badge-chips">
          {item.badges.map((b) => (
            <span key={b.label} className={`badge badge-${b.cls}`}>{b.label}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience">
      <div className="reveal">
        <div className="section-label">My Journey</div>
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle">
          From business development to full-stack engineering — a cross-functional perspective
          that adds real value.
        </p>
      </div>

      <div className="timeline">
        {experience.map((item, i) => (
          <TimelineItem key={i} item={item} delay={i * 150} />
        ))}
      </div>
    </section>
  );
}
