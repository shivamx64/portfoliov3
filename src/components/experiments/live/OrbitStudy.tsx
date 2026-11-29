import { useState, type CSSProperties } from 'react';
import './studies.css';

const round = (value: number) => value.toFixed(2);

const TICKS = Array.from({ length: 60 }, (_, index) => {
  const angle = (index / 60) * Math.PI * 2;
  const outer = index % 5 === 0 ? 282 : 274;
  return {
    x1: round(300 + Math.cos(angle) * outer),
    y1: round(300 + Math.sin(angle) * outer),
    x2: round(300 + Math.cos(angle) * 292),
    y2: round(300 + Math.sin(angle) * 292),
  };
});

export default function OrbitStudy() {
  const [speed, setSpeed] = useState(28);
  const [paused, setPaused] = useState(false);

  const stageStyle = {
    '--orbit-speed': `${speed}s`,
    '--orbit-play': paused ? 'paused' : 'running',
  } as CSSProperties;

  return (
    <div className="study-live study-orbit">
      <div className="orbit-stage" style={stageStyle} aria-hidden="true">
        <svg className="orbit-system" viewBox="0 0 600 600" fill="none">
          <circle cx="300" cy="300" r="292" stroke="rgba(128,191,255,.22)" />
          <g className="orbit-ticks">
            {TICKS.map((tick, index) => (
              <line
                key={index}
                x1={tick.x1}
                y1={tick.y1}
                x2={tick.x2}
                y2={tick.y2}
                stroke={index % 5 === 0 ? 'rgba(128,191,255,.7)' : 'rgba(128,191,255,.3)'}
              />
            ))}
          </g>

          <circle cx="300" cy="300" r="236" stroke="rgba(128,191,255,.24)" strokeDasharray="2 10" />
          <circle cx="300" cy="300" r="174" stroke="rgba(128,191,255,.34)" strokeDasharray="2 8" />
          <circle cx="300" cy="300" r="112" stroke="rgba(128,191,255,.5)" strokeDasharray="2 6" />

          <g className="orbit-ring orbit-ring-outer">
            <circle cx="300" cy="64" r="7" fill="#80BFFF" />
            <circle cx="300" cy="64" r="16" stroke="rgba(128,191,255,.45)" />
          </g>

          <g className="orbit-ring orbit-ring-middle">
            <circle cx="474" cy="300" r="5" fill="#F8FBFF" />
            <rect x="468" y="294" width="12" height="12" stroke="rgba(248,251,255,.4)" />
          </g>

          <g className="orbit-ring orbit-ring-inner">
            <circle cx="300" cy="188" r="4" fill="#155EEF" />
            <circle cx="300" cy="188" r="12" stroke="rgba(21,94,239,.8)" />
          </g>

          <circle cx="300" cy="300" r="42" fill="#071A35" stroke="#80BFFF" />
          <circle cx="300" cy="300" r="3" fill="#F8FBFF" />
        </svg>

        <div className="orbit-center">
          <span>ORBIT</span>
          <span>03 / System</span>
        </div>

        <div className="orbit-readout">
          <span>{paused ? 'Held' : 'Live'}</span>
          <span>{speed}s / rotation</span>
        </div>
      </div>

      <div className="study-controls">
        <button
          type="button"
          className="study-button"
          aria-pressed={paused}
          onClick={() => setPaused((current) => !current)}
        >
          {paused ? 'Resume' : 'Pause'}
        </button>

        <label className="study-range-label" htmlFor="orbit-speed">
          <span>Speed</span>
          <input
            id="orbit-speed"
            className="study-range"
            type="range"
            min="8"
            max="48"
            step="2"
            value={speed}
            onChange={(event) => setSpeed(Number(event.target.value))}
          />
          <span className="study-range-value">{speed}s</span>
        </label>

        <p className="study-note">Three rings, one rhythm. Slow it down or hold it still.</p>
      </div>
    </div>
  );
}
