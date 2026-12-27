import { motion, useReducedMotion } from 'framer-motion';

export default function SplitText({ text, className = '', delay = 0.7, stagger = 0.045 }) {
  const reduceMotion = useReducedMotion();
  return (
    <span className={`split-text${className ? ` ${className}` : ''}`} aria-label={text}>
      {Array.from(text).map((letter, index) => (
        <span className="split-text__mask" aria-hidden="true" key={`${letter}-${index}`}>
          <motion.span
            className="split-text__letter"
            initial={{ y: reduceMotion ? 0 : '110%', rotate: reduceMotion ? 0 : 6, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            transition={{ duration: reduceMotion ? 0.18 : 0.55, delay: reduceMotion ? 0 : delay + index * stagger, ease: [0.16, 1, 0.3, 1] }}
          >
            {letter === ' ' ? '\u00a0' : letter}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
