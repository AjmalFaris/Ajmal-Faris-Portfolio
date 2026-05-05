// ============================================================
//  Contact.jsx  –  Contact cards + pulsing ripple avatar
// ============================================================

import { useEffect, useRef } from 'react';
import { contactInfo } from '../data/resumeData';
import './Contact.css';

function ContactCard({ item, delay }) {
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
    <a
      ref={ref}
      href={item.href}
      className="contact-card"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className={`contact-icon ${item.cls}`}>{item.icon}</div>
      <div>
        <div className="contact-label">{item.label}</div>
        <div className="contact-val">{item.val}</div>
      </div>
    </a>
  );
}

export default function Contact() {
  return (
    <section id="contact">
      <div className="reveal">
        <div className="section-label">Let's Connect</div>
        <h2 className="section-title">Get in Touch</h2>
        <p className="section-subtitle">
          Open to full-stack roles, freelance projects, and exciting collaborations in Dubai and beyond.
        </p>
      </div>

      <div className="contact-wrap">
        <div className="contact-cards">
          {contactInfo.map((item, i) => (
            <ContactCard key={item.label} item={item} delay={i * 100} />
          ))}
        </div>

        <div className="ripple-wrap">
          <div className="ripple-ring" />
          <div className="ripple-ring" />
          <div className="ripple-ring" />
          <div className="ripple-avatar">AF</div>
        </div>
      </div>
    </section>
  );
}
