import { useEffect, useRef } from 'react';
import './studies.css';

type Dot = {
  x: number;
  y: number;
  ox: number;
  oy: number;
  dx: number;
  dy: number;
};

export default function FieldStudy() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dots: Dot[] = [];
    let frame = 0;
    let visible = true;
    let pointer = { x: -9999, y: -9999, active: false };

    const paint = () => {
      context.clearRect(0, 0, width, height);

      for (const dot of dots) {
        const distanceX = dot.ox - pointer.x;
        const distanceY = dot.oy - pointer.y;
        const distance = Math.hypot(distanceX, distanceY);
        const radius = Math.min(150, Math.max(90, width * 0.16));

        let targetX = 0;
        let targetY = 0;
        let force = 0;

        if (pointer.active && distance < radius && distance > 0.01) {
          force = 1 - distance / radius;
          const push = force * force * 26;
          targetX = (distanceX / distance) * push;
          targetY = (distanceY / distance) * push;
        }

        dot.dx += (targetX - dot.dx) * 0.085;
        dot.dy += (targetY - dot.dy) * 0.085;
        dot.x = dot.ox + dot.dx;
        dot.y = dot.oy + dot.dy;

        context.beginPath();
        context.arc(dot.x, dot.y, 1.25 + force * 1.2, 0, Math.PI * 2);
        context.fillStyle =
          force > 0.02
            ? `rgba(248, 251, 255, ${0.5 + force * 0.5})`
            : 'rgba(128, 191, 255, 0.68)';
        context.fill();
      }
    };

    const setup = () => {
      const rect = stage.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const gap = width < 620 ? 21 : 27;
      dots = [];

      for (let y = gap * 0.7; y < height; y += gap) {
        for (let x = gap * 0.7; x < width; x += gap) {
          dots.push({ x, y, ox: x, oy: y, dx: 0, dy: 0 });
        }
      }

      if (reduceMotion) paint();
    };

    const loop = () => {
      if (!visible || reduceMotion) return;
      paint();
      frame = requestAnimationFrame(loop);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      pointer = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        active: true,
      };
    };

    const onPointerLeave = () => {
      pointer = { x: -9999, y: -9999, active: false };
    };

    setup();

    const resizeObserver = new ResizeObserver(() => {
      setup();
      if (reduceMotion) paint();
    });
    resizeObserver.observe(stage);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        cancelAnimationFrame(frame);
        if (visible && !reduceMotion) loop();
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(stage);

    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerleave', onPointerLeave);

    if (!reduceMotion) loop();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div className="study-live study-field" ref={stageRef}>
      <canvas
        ref={canvasRef}
        className="study-canvas"
        role="img"
        aria-label="A field of dots that moves away from the pointer and settles back into a grid."
      />
      <div className="study-field-hint" aria-hidden="true">
        <span>Move pointer</span>
        <span>Field / 01</span>
      </div>
    </div>
  );
}
