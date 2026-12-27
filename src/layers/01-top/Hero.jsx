import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import HeroVisual from './HeroVisual.jsx';
import MagneticButton from '../../components/ui/MagneticButton.jsx';

const PHRASES = ['building AI agents', 'shipping full-stack apps', 'training ML models'];

function Terminal({ still }) {
  const [step, setStep] = useState({ index: 0, length: 0, deleting: false });
  const phrase = PHRASES[step.index];

  useEffect(() => {
    if (still) return undefined;
    const full = step.length === phrase.length && !step.deleting;
    const timer = setTimeout(() => {
      setStep(({ index, length, deleting }) => {
        if (full) return { index, length, deleting: true };
        if (deleting && length === 0) return { index: (index + 1) % PHRASES.length, length: 0, deleting: false };
        return { index, length: length + (deleting ? -1 : 1), deleting };
      });
    }, full ? 1600 : step.deleting ? 30 : 65);
    return () => clearTimeout(timer);
  }, [step, still, phrase]);

  return (
    <p className="hero__terminal" aria-label={`Currently ${PHRASES.join(', ')}`}>
      <b aria-hidden="true">$</b>
      <span aria-hidden="true">{still ? PHRASES[0] : phrase.slice(0, step.length)}</span>
      <i aria-hidden="true" />
    </p>
  );
}

export default function Hero({ profile }) {
  const reduceMotion = useReducedMotion();
  const rise = (delay) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 14 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: reduceMotion ? 0 : delay * 1.5, duration: 0.85, ease: [0.16, 1, 0.3, 1] },
  });

  const letters = (word, start) => [...word].map((letter, i) => (
    <motion.span
      key={i}
      aria-hidden="true"
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: '0.5em', filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ delay: reduceMotion ? 0 : start * 1.5 + i * 0.08, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
    >{letter}</motion.span>
  ));

  return (
    <section className="hero page-width" id="top" aria-labelledby="hero-title">
      <div className="hero__copy">
        <motion.p className="hero__availability" {...rise(0.2)}>
          <span aria-hidden="true" /> Available for AI & full-stack roles
        </motion.p>

        <motion.p className="hero__hello" {...rise(0.25)}>Hi, I’m</motion.p>

        <h1 id="hero-title" className="hero-name" aria-label="Shreyes Kanchan">
          <span className="hero-name__line">{letters('Shreyes', 0.3)}</span>
          <span className="hero-name__line hero-name__last">{letters('Kanchan.', 0.65)}</span>
        </h1>

        <motion.p className="hero__role" {...rise(1)}>{profile.role}</motion.p>
        <motion.p className="hero__intro" {...rise(1.1)}>{profile.intro}</motion.p>
        <motion.div {...rise(1.2)}><Terminal still={reduceMotion} /></motion.div>

        <motion.div className="hero__actions" {...rise(1.3)}>
          <MagneticButton href="#work" variant="primary">View Work <span aria-hidden="true">↘</span></MagneticButton>
          <MagneticButton href="#contact" variant="secondary">Contact <span aria-hidden="true">↘</span></MagneticButton>
          <MagneticButton href={`${import.meta.env.BASE_URL}SK_Resume.pdf`} download onClick={() => window.open(`${import.meta.env.BASE_URL}SK_Resume.pdf`, '_blank', 'noopener')} variant="secondary">Resume <span aria-hidden="true">↗</span></MagneticButton>
        </motion.div>

        <motion.div className="hero-scroll-cue" aria-hidden="true" {...rise(1.6)}>
          <span className="hero-scroll-cue__mouse"><span /></span>
          <span>Scroll to explore</span>
        </motion.div>
      </div>

      <HeroVisual name={profile.name} />
    </section>
  );
}