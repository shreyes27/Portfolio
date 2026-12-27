import { useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import './experience.css';

const milestones = [
  { date: 'May–July 2025', year: '2025', icon: 'work', title: 'Software Developer Intern', organization: 'Androcoders', kind: 'Experience', points: ['Software development internship', 'Internship period: May–July 2025'] },
  { date: '2022–2026', year: '2022', icon: 'study', title: 'B.Tech in Computer Science and Engineering', focus: 'Artificial Intelligence', organization: 'UIET, CSJMU Kanpur', kind: 'Education', points: ['Bachelor of Technology', 'Computer Science and Engineering', 'AI specialization'] },
];

function NodeIcon({ type }) {
  return type === 'work'
    ? <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18" /></svg>
    : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5Z" /><path d="M6 11v5c3 3 9 3 12 0v-5M22 9v6" /></svg>;
}

function spotlight(event) {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--x', `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty('--y', `${event.clientY - box.top}px`);
}

function TimelineEntry({ entry, index, reduceMotion }) {
  const side = index % 2 === 0 ? 'left' : 'right';
  const from = reduceMotion ? 0 : side === 'left' ? -56 : 56;
  const reveal = { initial: { opacity: 0, x: from }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true, amount: 0.35 }, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } };
  return (
    <li className={`xp-item xp-item--${side}`}>
      <motion.span
        className="xp-node"
        initial={{ scale: reduceMotion ? 1 : 0, rotate: reduceMotion ? 0 : -90 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ type: 'spring', stiffness: 220, damping: 18 }}
      >
        <NodeIcon type={entry.icon} />
      </motion.span>
      <motion.article className="xp-card" id={entry.kind === 'Experience' ? 'experience' : 'education'} onMouseMove={spotlight} {...reveal}>
        <p className="xp-meta"><b>{entry.kind}</b>{entry.date}</p>
        <h3>{entry.title}</h3>
        {entry.focus && <p className="xp-focus">{entry.focus}</p>}
        <p className="xp-org">{entry.organization}</p>
        <ul>{entry.points.map((point) => <li key={point}>{point}</li>)}</ul>
      </motion.article>
      <motion.p className="xp-year" aria-hidden="true" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 }}>{entry.year}</motion.p>
    </li>
  );
}

export default function Experience() {
  const timelineRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 70%', 'end 55%'] });
  return (
    <section className="experience-section page-width" aria-labelledby="experience-title">
      <header className="xp-heading">
        <p className="section-index">04 / EXPERIENCE & EDUCATION</p>
        <h2 id="experience-title">The path so far.</h2>
      </header>
      <div className="xp-timeline" ref={timelineRef}>
        <span className="xp-line" aria-hidden="true" />
        <motion.span className="xp-line xp-line--fill" style={{ scaleY: reduceMotion ? 1 : scrollYProgress }} aria-hidden="true" />
        <ol>{milestones.map((entry, index) => <TimelineEntry entry={entry} index={index} reduceMotion={reduceMotion} key={entry.kind} />)}</ol>
      </div>
    </section>
  );
}