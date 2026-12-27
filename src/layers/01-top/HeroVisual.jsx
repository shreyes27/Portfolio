import { motion, useReducedMotion } from 'framer-motion';

export default function HeroVisual({ name }) {
  const reduceMotion = useReducedMotion();
  return (
    <div className="hero-visual">
      <img className="hero-logo" src={`${import.meta.env.BASE_URL}logo15.webp`} alt="" aria-hidden="true" />
      <motion.figure
        className="hero-portrait"
        initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: reduceMotion ? 0 : 0.45, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="frame-dash" aria-hidden="true" />
        <span className="frame-line" aria-hidden="true" />
        <span className="frame-fill" aria-hidden="true" />
        <img
          className="hero-portrait__image"
          src={`${import.meta.env.BASE_URL}profile-cutout.png`}
          alt={name}
          width="1180"
          height="1333"
          fetchPriority="high"
        />
        <span className="frame-orbit" aria-hidden="true" />
        <span className="frame-tag frame-tag--top" aria-hidden="true">{'{ AI }'}</span>
        <span className="frame-tag frame-tag--bottom" aria-hidden="true">{'</> full-stack'}</span>
      </motion.figure>
    </div>
  );
}