// ============================================================
//  Education.jsx  –  Degree card, certifications & languages
// ============================================================

import { useEffect, useRef } from 'react';
import { education, languages } from '../data/resumeData';
import './Education.css';

function useRevealRef(delay = 0) {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add('visible'); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);
  return ref;
}

export default function Education() {
  const degreeRef = useRevealRef(0);
  const certsRef  = useRevealRef(150);

  const { degree, certifications } = education;

  return (
    <section id="education">
      <div className="reveal">
        <div className="section-label">Background</div>
        <h2 className="section-title">Education &amp; Certs</h2>
        <p className="section-subtitle">
          Computer Science foundation combined with intensive hands-on full-stack training.
        </p>
      </div>

      <div className="edu-grid">
        {/* Degree */}
        <div className="edu-card" ref={degreeRef}>
          <div className="edu-icon">{degree.icon}</div>
          <div className="edu-degree">{degree.degree}</div>
          <div className="edu-institution">{degree.institution}</div>
          <div className="edu-meta">{degree.university} · {degree.year}</div>
        </div>

        {/* Certifications */}
        <div className="certs-card" ref={certsRef}>
          <div className="certs-title">Certifications</div>
          {certifications.map((c, i) => (
            <div className="cert-item" key={i}>
              <div className="cert-bullet" />
              <div className="cert-text">
                <strong>{c.title}</strong> — {c.source}<br />{c.detail}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Languages */}
      <div className="lang-section reveal">
        <div className="lang-title">Languages</div>
        <div className="lang-badges">
          {languages.map((l) => (
            <div key={l.name} className={`lang-badge ${l.cls}`}>
              {l.flag} {l.name}{l.note ? ` (${l.note})` : ''}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
