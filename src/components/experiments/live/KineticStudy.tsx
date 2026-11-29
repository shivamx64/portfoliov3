import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import './studies.css';

const PRESETS = ['KINETIC', 'MOTION', 'TYPE'];

export default function KineticStudy() {
  const [word, setWord] = useState('KINETIC');
  const stageRef = useRef<HTMLDivElement>(null);

  const displayWord = word.trim() || 'TYPE';
  const fontSize = `clamp(2.6rem, ${Math.min(13, 78 / Math.max(displayWord.length, 4))}vw, 8.5rem)`;

  const updatePointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    stage.style.setProperty('--mx', x.toFixed(3));
    stage.style.setProperty('--my', y.toFixed(3));
  };

  const resetPointer = () => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.setProperty('--mx', '0');
    stage.style.setProperty('--my', '0');
  };

  return (
    <div className="study-live study-kinetic">
      <div
        className="kinetic-stage"
        ref={stageRef}
        onPointerMove={updatePointer}
        onPointerLeave={resetPointer}
      >
        <span className="kinetic-grid" aria-hidden="true" />
        <span
          className="kinetic-layer kinetic-layer-back"
          aria-hidden="true"
          style={{ fontSize }}
        >
          {displayWord}
        </span>
        <span
          className="kinetic-layer kinetic-layer-front"
          aria-hidden="true"
          style={{ fontSize }}
        >
          {displayWord}
        </span>
        <span className="kinetic-caption" aria-hidden="true">
          Drift / Type / Repeat
        </span>
        <span className="kinetic-corner kinetic-corner-a" aria-hidden="true" />
        <span className="kinetic-corner kinetic-corner-b" aria-hidden="true" />
      </div>

      <div className="study-controls kinetic-controls">
        <label className="study-field-label" htmlFor="kinetic-word">
          <span>Word</span>
          <input
            id="kinetic-word"
            className="study-input"
            type="text"
            value={word}
            maxLength={10}
            autoComplete="off"
            spellCheck={false}
            onChange={(event) =>
              setWord(event.target.value.toUpperCase().replace(/[^A-Z0-9 ]/g, ''))
            }
          />
        </label>

        <div className="kinetic-presets" role="group" aria-label="Word presets">
          {PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              className="study-chip"
              aria-pressed={displayWord === preset}
              onClick={() => setWord(preset)}
            >
              {preset}
            </button>
          ))}
        </div>

        <p className="study-note">Move across the stage to shift the layers.</p>
      </div>
    </div>
  );
}
