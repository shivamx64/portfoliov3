import { useMemo, useState } from 'react';
import './studies.css';

type Paint = 'accent' | 'sky' | 'white';

const PALETTE: { key: Paint; label: string }[] = [
  { key: 'accent', label: 'Electric blue' },
  { key: 'sky', label: 'Sky blue' },
  { key: 'white', label: 'Paper white' },
];

const EMPTY: (Paint | null)[] = Array.from({ length: 64 }, () => null);

export default function ModulesStudy() {
  const [cells, setCells] = useState<(Paint | null)[]>(EMPTY);
  const [palette, setPalette] = useState<Paint>('accent');

  const filled = useMemo(() => cells.filter(Boolean).length, [cells]);

  const paintCell = (index: number) => {
    setCells((current) => {
      const next = [...current];
      next[index] = next[index] === palette ? null : palette;
      return next;
    });
  };

  const randomize = () => {
    const keys = PALETTE.map((entry) => entry.key);
    setCells(
      Array.from({ length: 64 }, () =>
        Math.random() < 0.34 ? keys[Math.floor(Math.random() * keys.length)] : null,
      ),
    );
  };

  return (
    <div className="study-live study-modules">
      <div className="modules-stage">
        <div className="modules-grid" role="group" aria-label="Interactive 8 by 8 composition grid">
          {cells.map((cell, index) => (
            <button
              key={index}
              type="button"
              className={`module-cell${cell ? ` module-cell-${cell}` : ''}`}
              aria-label={`Cell ${index + 1}: ${cell ?? 'empty'}`}
              aria-pressed={cell !== null}
              onClick={() => paintCell(index)}
            />
          ))}
        </div>

        <div className="modules-stage-meta" aria-hidden="true">
          <span>08 × 08</span>
          <span>{String(filled).padStart(2, '0')} / 64 filled</span>
        </div>
      </div>

      <div className="study-controls modules-controls">
        <div className="modules-palette" role="group" aria-label="Paint colour">
          {PALETTE.map((entry) => (
            <button
              key={entry.key}
              type="button"
              className={`modules-swatch modules-swatch-${entry.key}`}
              aria-label={entry.label}
              aria-pressed={palette === entry.key}
              onClick={() => setPalette(entry.key)}
            />
          ))}
        </div>

        <button type="button" className="study-button" onClick={randomize}>
          Randomise
        </button>

        <button type="button" className="study-button study-button-quiet" onClick={() => setCells(EMPTY)}>
          Clear
        </button>

        <p className="study-note">Pick a colour, then paint the grid. Click a cell again to clear it.</p>
      </div>
    </div>
  );
}
