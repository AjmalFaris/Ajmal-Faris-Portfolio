// ============================================================
//  Projects.jsx  –  Project cards grid with hover effects
// ============================================================

import { useEffect, useRef } from 'react';
import { projects } from '../data/resumeData';
import './Projects.css';

function ProjectCard({ project, delay }) {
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
      className="project-card"
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <span className="project-emoji">{project.emoji}</span>

      <div className="project-name">
        {project.name}{' '}
        <span className="project-year">{project.year}</span>
      </div>

      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="project-url"
      >
        ↗ {project.url}
      </a>

      <p className="project-desc">{project.desc}</p>

      <div className="project-stack">
        {project.stack.map((tag) => (
          <span className="stack-tag" key={tag}>{tag}</span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="reveal">
        <div className="section-label">What I've Built</div>
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">
          Live, production-grade applications handling real transactions and real users.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((p, i) => (
          <ProjectCard key={p.name} project={p} delay={i * 120} />
        ))}
      </div>
    </section>
  );
}
