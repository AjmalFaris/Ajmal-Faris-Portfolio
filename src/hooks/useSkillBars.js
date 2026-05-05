// ============================================================
//  useSkillBars.js  –  Animates skill bars on scroll entry
//  Watches .skill-bar-fill elements and fills them when their
//  parent section enters the viewport.
// ============================================================

import { useEffect } from 'react';

export function useSkillBars() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bars = entry.target.querySelectorAll('.skill-bar-fill');
            bars.forEach((bar) => {
              const pct = bar.dataset.pct;
              setTimeout(() => {
                bar.style.width = pct + '%';
                bar.classList.add('shimmer');
              }, 100);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    const skillsSection = document.getElementById('skills');
    if (skillsSection) observer.observe(skillsSection);

    return () => observer.disconnect();
  }, []);
}
