// ============================================================
//  Marquee.jsx  –  Infinite scrolling marquee strip
// ============================================================

import { marqueeItems } from '../data/resumeData';
import './Marquee.css';

export default function Marquee() {
  // Duplicate array so the seamless loop works
  const doubled = [...marqueeItems, ...marqueeItems];

  return (
    <div className="marquee-section">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <div className="marquee-item" key={i}>
            {item}
            <span className="marquee-dot">·</span>
          </div>
        ))}
      </div>
    </div>
  );
}
