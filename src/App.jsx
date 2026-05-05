// ============================================================
//  App.jsx  –  Root component, assembles all sections
// ============================================================

import { useEffect } from 'react';
import './styles/global.css';

import { useScrollReveal } from './hooks/useScrollReveal';

import Cursor        from './components/Cursor';
import ParticleCanvas from './components/ParticleCanvas';
import Loader        from './components/Loader';
import Navbar        from './components/Navbar';
import Hero          from './components/Hero';
import Marquee       from './components/Marquee';
import Skills        from './components/Skills';
import Experience    from './components/Experience';
import Projects      from './components/Projects';
import Education     from './components/Education';
import Contact       from './components/Contact';
import Footer        from './components/Footer';

export default function App() {
  // Activate generic .reveal / .reveal-left / .reveal-right elements
  useScrollReveal();

  return (
    <>
      {/* Global overlays */}
      <Cursor />
      <ParticleCanvas />
      <Loader />

      {/* Navigation */}
      <Navbar />

      {/* Page sections */}
      <main>
        <Hero />
        <Marquee />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
