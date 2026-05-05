// ============================================================
//  Skills.jsx  –  Animated skill bars + tech chip cloud
// ============================================================

import { skills, techChips } from '../data/resumeData';
import { useSkillBars } from '../hooks/useSkillBars';
import './Skills.css';

const half  = Math.ceil(skills.length / 2);
const left  = skills.slice(0, half);
const right = skills.slice(half);

function SkillBar({ name, pct }) {
  return (
    <div className="skill-item">
      <div className="skill-header">
        <span className="skill-name">{name}</span>
        <span className="skill-pct">{pct}%</span>
      </div>
      <div className="skill-bar-bg">
        <div className="skill-bar-fill" data-pct={pct} />
      </div>
    </div>
  );
}

export default function Skills() {
  useSkillBars();

  return (
    <section id="skills">
      <div className="reveal">
        <div className="section-label">What I Know</div>
        <h2 className="section-title">Skills &amp; Tech</h2>
        <p className="section-subtitle">
          A full-stack toolkit built through real production work — not just tutorials.
        </p>
      </div>

      <div className="skills-grid">
        <div>{left.map((s) => <SkillBar key={s.name} {...s} />)}</div>
        <div>{right.map((s) => <SkillBar key={s.name} {...s} />)}</div>
      </div>

      <div className="tech-cloud reveal">
        <div className="tech-cloud-title">All Technologies</div>
        <div className="chips-wrap">
          {techChips.map((t) => (
            <div className="chip" key={t}>{t}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
