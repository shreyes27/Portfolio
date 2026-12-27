import { motion, useReducedMotion } from 'framer-motion';
import Reveal from '../../components/ui/Reveal.jsx';
import { practicalWork } from './practicalWork.js';
import './practical-work.css';

function ProjectTileIcon({ type }) {
  if (type === 'match') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10M7 12h6M7 17h4" /><circle cx="17" cy="15" r="4" /><path d="m15.5 15 1 1 2-2" /></svg>;
  if (type === 'update') return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="2" /><path d="M4 10h16M9 10v9m5-5 2-2m0 0 2 2m-2-2v5" /></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l4 4v14H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" /><path d="M14 3v5h5M9 13h6m-6 4h6" /></svg>;
}

export default function PracticalWork() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="more-projects-section page-width" id="practical-work" aria-labelledby="practical-work-title">
      <Reveal className="pw-heading">
        <p className="section-index">02 / PRACTICAL WORK</p>
        <h2 id="practical-work-title">Practical Work</h2>
      </Reveal>
      {practicalWork.map((project) => (
        <div className="pw-card" key={project.name}>
          <div className="pw-intro">
            <p className="pw-label">Spreadsheet automation</p>
            <h3>{project.name}</h3>
            <p className="pw-summary">{project.summary}</p>
          </div>
          <motion.ol
            className="pw-steps"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.18 } } }}
          >
            {project.tiles.map((tile, index) => (
              <motion.li
                className="pw-step"
                key={tile.title}
                variants={{ hidden: { opacity: 0, y: reduceMotion ? 0 : 28 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="pw-icon"><ProjectTileIcon type={tile.icon} /></span>
                <b className="pw-number" aria-hidden="true">0{index + 1}</b>
                <h4>{tile.title}</h4>
                <p>{tile.description}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      ))}
    </section>
  );
}