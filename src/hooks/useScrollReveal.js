// ============================================================
//  useScrollReveal.js  –  IntersectionObserver hook
//  Adds the 'visible' class to any element with a reveal class
//  when it enters the viewport.
// ============================================================

import { useEffect } from 'react';

/**
 * @param {string} selector  – CSS selector for elements to observe
 * @param {object} [opts]    – IntersectionObserver options
 */
export function useScrollReveal(selector = '.reveal, .reveal-left, .reveal-right', opts = {}) {
  useEffect(() => {
    const defaults = { threshold: 0.15, ...opts };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, defaults);

    const els = document.querySelectorAll(selector);
    els.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [selector]);
}
