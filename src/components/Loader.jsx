// ============================================================
//  Loader.jsx  –  Full-screen loading screen with initials
// ============================================================

import { useEffect, useState } from 'react';
import './Loader.css';

export default function Loader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`loader${hidden ? ' hide' : ''}`}>
      <div className="loader-initials">AF</div>
      <div className="loader-bar-wrap">
        <div className="loader-bar" />
      </div>
      <div className="loader-text">Loading Portfolio</div>
    </div>
  );
}
