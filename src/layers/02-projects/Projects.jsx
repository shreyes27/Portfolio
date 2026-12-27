import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { siGithub } from 'simple-icons';
import Reveal from '../../components/ui/Reveal.jsx';
import { featuredProjects } from './projects.js';
import './projects.css';

function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const count = useMotionValue(reduceMotion ? value : 0);
  const rounded = useTransform(count, (current) => Math.round(current).toLocaleString('en-US'));
  useEffect(() => {
    if (!inView) return undefined;
    if (reduceMotion) { count.set(value); return undefined; }
    const controls = animate(count, value, { duration: 1.2, ease: 'easeOut' });
    return () => controls.stop();
  }, [count, inView, reduceMotion, value]);
  return <motion.span ref={ref}>{rounded}</motion.span>;
}

function ProjectShot({ project }) {
  const reduceMotion = useReducedMotion();
  const [[index, direction], setSlide] = useState([0, 1]);
  const [failed, setFailed] = useState({});
  const images = project.images ?? [1, 2, 3, 4].map((n) => `projects/${project.visual}-${n}.webp`);
  const file = images[index];
  const go = (step) => setSlide([(index + step + images.length) % images.length, step]);
  const shift = reduceMotion ? 0 : 40;

  // Auto next every 5s, only while the card is on screen and not hovered.
  const ref = useRef(null);
  const onScreen = useInView(ref, { amount: 0.4 });
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!onScreen || paused || reduceMotion) return undefined;
    const timer = setTimeout(() => setSlide([(index + 1) % images.length, 1]), 5000);
    return () => clearTimeout(timer);
  }, [index, onScreen, paused, reduceMotion, images.length]);

  return (
    <figure className="pj-shot" ref={ref} onPointerEnter={(event) => { if (event.pointerType === 'mouse') setPaused(true); }} onPointerLeave={() => setPaused(false)}>
      <div className="pj-shot__bar">
        <span /><span /><span /><em>{project.name}</em>
        <small>{index + 1} / {images.length}</small>
      </div>
      <div className="pj-shot__screen">
        <AnimatePresence initial={false}>
          <motion.div
            key={file}
            className="pj-slide"
            initial={{ opacity: 0, x: shift * direction }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -shift * direction }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            {failed[file]
              ? <p>Add screenshot<code>public/{file}</code></p>
              : <img src={`${import.meta.env.BASE_URL}${file}`} alt={`${project.name} screenshot ${index + 1}`} width="1600" height="900" loading="lazy" decoding="async" onError={() => setFailed((current) => ({ ...current, [file]: true }))} />}
          </motion.div>
        </AnimatePresence>
        <button type="button" className="pj-arrow pj-arrow--prev" onClick={() => go(-1)} aria-label="Previous photo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" /></svg></button>
        <button type="button" className="pj-arrow pj-arrow--next" onClick={() => go(1)} aria-label="Next photo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></button>
        <div className="pj-dots">
          {images.map((image, i) => (
            <button type="button" key={image} className={i === index ? 'is-active' : ''} onClick={() => setSlide([i, i > index ? 1 : -1])} aria-label={`Show photo ${i + 1}`} />
          ))}
        </div>
      </div>
    </figure>
  );
}

function ProjectCard({ project, index }) {
  const reduceMotion = useReducedMotion();
  const spotlight = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--x', `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty('--y', `${event.clientY - box.top}px`);
  };
  const number = String(index + 1).padStart(2, '0');
  return (
    <motion.article
      className="pj-card"
      aria-label={project.name}
      onMouseMove={spotlight}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="pj-number" aria-hidden="true">{number}</span>
      <header className="pj-head">
        <div>
          <p className="pj-type">{project.type}</p>
          <h3>{project.name}</h3>
        </div>
        <div className="pj-actions">
          {project.links.map((link) => {
            const live = link.label.toLowerCase().includes('live');
            return (
              <a key={link.href} className={`pj-btn ${live ? 'pj-btn--live' : ''}`} href={link.href} target="_blank" rel="noreferrer" aria-label={`${link.label} for ${project.name}`}>
                {live ? <i aria-hidden="true" /> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d={siGithub.path} /></svg>}
                {live ? 'Live Demo' : 'GitHub'}
                <b aria-hidden="true">↗</b>
              </a>
            );
          })}
        </div>
      </header>
      <p className="pj-summary">{project.summary}</p>
      <div className="pj-showcase">
        <ProjectShot project={project} />
        <div className="pj-stats">
          {project.stats.map((stat) => <div key={stat.label}><strong><CountUp value={stat.value} /></strong><span>{stat.label}</span></div>)}
        </div>
      </div>
      <ol className="pj-points">
        {project.decisions.map((decision, i) => <li key={decision}><span>0{i + 1}</span>{decision}</li>)}
      </ol>
      <footer className="pj-foot">
        <p>{project.evidence}</p>
        <ul className="pj-tags">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
      </footer>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section className="selected-work page-width" id="work" aria-labelledby="work-title">
      <Reveal className="selected-work__heading">
        <p className="section-index">01 / SELECTED WORK</p>
        <h2 id="work-title">Things I’ve built.</h2>
        <p>AI and developer tools that make complex workflows easier to understand.</p>
      </Reveal>
      <div className="project-stack">
        {featuredProjects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}
      </div>
    </section>
  );
}