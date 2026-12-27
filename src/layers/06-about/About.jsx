import { motion, useReducedMotion } from 'framer-motion';
import './about.css';

const hobbies = [
  { label: 'Badminton', path: 'M14 10 4 20m9-12 3 8 5-5-8-3Zm3-3a3 3 0 1 1 4 4' },
  { label: 'Video editing', path: 'M4 5h16v14H4zM4 10h16M8 5l3 5m2-5 3 5m-6 3 5 2.5-5 2.5z' },
  { label: 'Hindi & English novels', path: 'M12 6c-2-2-5-2-9-1v14c4-1 7-1 9 1 2-2 5-2 9-1V5c-4-1-7-1-9 1Zm0 0v14' },
];
const principles = ['Clean UX', 'Ship fast', 'AI-first'];

export default function About() {
  const reduceMotion = useReducedMotion();
  const rise = (delay = 0) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
  });
  return (
    <section className="about-section page-width" id="about" aria-labelledby="about-title">
      <header className="ab-heading">
        <p className="section-index">05 / ABOUT ME</p>
        <h2 id="about-title">Behind the <span>code.</span></h2>
      </header>
      <div className="ab-grid">
        <motion.article className="ab-card ab-story" {...rise()}>
          <p className="ab-lead">I’m <mark>Shreyes Kanchan</mark>, a Full-Stack AI Engineer from Kanpur. I studied Computer Science and Engineering with a focus on Artificial Intelligence at UIET, CSJMU.</p>
          <p>What drew me to full-stack work was being able to take an idea I had in my head and build the whole thing myself, from how the AI works to what someone sees on screen.</p>
          <ul className="ab-principles" aria-label="Design principles">{principles.map((item) => <li key={item}>{item}</li>)}</ul>
        </motion.article>

        <motion.article className="ab-card ab-craft" {...rise(0.12)}>
          <h3>I care deeply about UI/UX.</h3>
          <p>I often picture how an interface should look and feel before I know how to build it. Figuring that out is one of my favourite parts. I’ll try a different layout, rethink a transition, or learn a new tool to get a detail right. <strong>AI Codebase Onboarder</strong> is the project where I put the most of myself into that process.</p>
        </motion.article>

        <motion.article className="ab-card ab-life" {...rise(0.2)}>
          <h3>Away from the keyboard</h3>
          <p>I enjoy a close game of badminton, editing videos, and getting lost in a good Hindi or English novel.</p>
          <ul>
            {hobbies.map((hobby) => (
              <li key={hobby.label}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={hobby.path} /></svg>
                {hobby.label}
              </li>
            ))}
          </ul>
        </motion.article>
      </div>
    </section>
  );
}