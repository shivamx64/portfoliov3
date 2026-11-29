import { motion, useReducedMotion } from 'motion/react';
import MagneticLink from '../ui/MagneticLink';

const EASE = [0.22, 1, 0.36, 1] as const;

export default function HeroCopy() {
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.08, delayChildren: 0.12 },
    },
  };

  const line = {
    hidden: { y: '112%' },
    show: { y: '0%', transition: { duration: 0.95, ease: EASE } },
  };

  const fade = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
  };

  return (
    <motion.div
      className="hero-copy"
      variants={container}
      initial={reduceMotion ? false : 'hidden'}
      animate="show"
    >
      <motion.div className="hero-kicker" variants={fade}>
        <span className="eyebrow">Portfolio / 2026</span>
        <span className="hero-kicker-rule" aria-hidden="true" />
        <span className="eyebrow">Software engineer — Creative developer</span>
      </motion.div>

      <h1 id="hero-title" className="hero-title" aria-label="Design. Develop. Deploy.">
        <span className="line-mask">
          <motion.span className="hero-line" variants={line} aria-hidden="true">
            DESIGN<span className="hero-dot">.</span>
          </motion.span>
        </span>
        <span className="line-mask">
          <motion.span className="hero-line hero-line-accent" variants={line} aria-hidden="true">
            DEVELOP<span className="hero-dot hero-dot-dark">.</span>
          </motion.span>
        </span>
        <span className="line-mask">
          <motion.span className="hero-line" variants={line} aria-hidden="true">
            DEPLOY<span className="hero-dot">.</span>
          </motion.span>
        </span>
      </h1>

      <motion.div className="hero-intro-grid" variants={fade}>
        <p className="hero-intro">
          I'm Shivam, a software engineer and creative developer building thoughtful digital
          experiences, interfaces, and products.
        </p>
        <p className="hero-sub">
          From designing interfaces to engineering the systems behind them, I enjoy turning
          interesting ideas into things people can actually use.
        </p>
      </motion.div>

      <motion.div className="hero-actions" variants={fade}>
        <MagneticLink href="/work" className="btn btn-primary hero-cta">
          Explore my work
        </MagneticLink>
        <MagneticLink href="/contact" className="btn btn-ghost hero-cta">
          Let's collaborate
        </MagneticLink>
      </motion.div>

      <motion.div className="hero-signoff" variants={fade}>
        <span className="eyebrow">Bengaluru, India / 12.9716° N</span>
        <span className="hero-signoff-line" aria-hidden="true" />
        <span className="eyebrow">Design · Develop · Deploy</span>
      </motion.div>
    </motion.div>
  );
}
