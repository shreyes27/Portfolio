import { useEffect, useState } from 'react';
import Reveal from '../../components/ui/Reveal.jsx';
import {
  siCss, siFastapi, siFirebase, siGit, siGithub, siGooglegemini, siHtml5, siJavascript, siModelcontextprotocol,
  siNpm, siOllama, siPython, siPytest, siReact, siRender, siVercel, siVite, siVitest,
} from 'simple-icons';
import { skillGroups } from './skills.js';
import './skills.css';

const iconNames = {
  gemini: siGooglegemini, ollama: siOllama, python: siPython, javascript: siJavascript, react: siReact, html5: siHtml5,
  css3: siCss, vite: siVite, fastapi: siFastapi, firebase: siFirebase, github: siGithub, git: siGit,
  mcp: siModelcontextprotocol, pytest: siPytest, vitest: siVitest, npm: siNpm, vercel: siVercel, render: siRender,
};

// muted accent for each group card
const TONES = ['#4f8f8b', '#7182a8', '#8c7ba6', '#a08a66', '#6f9474'];
const logos = [...new Set(skillGroups.flatMap((group) => group.skills.map((skill) => skill.icon)).filter((name) => iconNames[name]))].map((name) => iconNames[name]);

function Icon({ icon }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" style={{ '--brand': `#${icon.hex}` }}><path d={icon.path} /></svg>;
}

// Order matters: neighbours in this list sit close together.
const NODE_ORDER = ['gemini', 'ollama', 'mcp', 'python', 'pytest', 'fastapi', 'firebase', 'render', 'vercel', 'vite', 'vitest', 'react', 'javascript', 'html5', 'css3', 'npm', 'git', 'github'];
const LINKS = [
  ['gemini', 'ollama'], ['gemini', 'mcp'], ['ollama', 'python'], ['mcp', 'python'], ['python', 'pytest'], ['python', 'fastapi'],
  ['fastapi', 'firebase'], ['fastapi', 'render'], ['firebase', 'vercel'], ['render', 'vercel'], ['vercel', 'vite'], ['vite', 'vitest'],
  ['vite', 'react'], ['react', 'javascript'], ['react', 'firebase'], ['javascript', 'html5'], ['html5', 'css3'],
  ['javascript', 'npm'], ['npm', 'git'], ['git', 'github'],
];
const JITTER = [-5, 4, 2, -3, 6, -6, 3, -2, 5];

function Constellation() {
  const [active, setActive] = useState(null);
  const [narrow, setNarrow] = useState(() => window.matchMedia('(max-width: 700px)').matches);
  useEffect(() => {
    const query = window.matchMedia('(max-width: 700px)');
    const update = () => setNarrow(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const rows = narrow ? 4 : 2;
  const names = NODE_ORDER.filter((name) => logos.includes(iconNames[name]));
  const columns = Math.ceil(names.length / rows);
  const points = Object.fromEntries(names.map((name, i) => {
    const column = Math.floor(i / rows);
    const row = column % 2 ? rows - 1 - (i % rows) : i % rows;
    const x = ((column + 0.5) / columns) * 100 + JITTER[i % JITTER.length] * 0.3;
    const y = ((row + 0.5) / rows) * 100 + JITTER[(i + 3) % JITTER.length] * (narrow ? 0.5 : 1.6);
    const nudge = !narrow && { vercel: [-2, -7], vite: [2.5, 7] }[name];
    return [name, nudge ? { x: x + nudge[0], y: y + nudge[1] } : { x, y }];
  }));
  const linked = (name) => name === active || LINKS.some(([a, b]) => (a === active && b === name) || (b === active && a === name));

  return (
    <div className={`sk-net${active ? ' is-focused' : ''}`}>
      <svg className="sk-net__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {LINKS.filter(([a, b]) => points[a] && points[b]).map(([a, b]) => (
          <line key={`${a}-${b}`} className={active === a || active === b ? 'is-lit' : ''} x1={points[a].x} y1={points[a].y} x2={points[b].x} y2={points[b].y} />
        ))}
      </svg>
      {names.map((name, i) => (
        <button
          type="button"
          key={name}
          className={`sk-node${active && linked(name) ? ' is-lit' : ''}`}
          style={{ left: `${points[name].x}%`, top: `${points[name].y}%` }}
          onMouseEnter={() => setActive(name)}
          onMouseLeave={() => setActive(null)}
          onFocus={() => setActive(name)}
          onBlur={() => setActive(null)}
          aria-label={iconNames[name].title}
        >
          <span className="sk-node__dot" style={{ animationDelay: `${-i * 0.6}s` }}><Icon icon={iconNames[name]} /></span>
          <em>{iconNames[name].title}</em>
        </button>
      ))}
    </div>
  );
}

function spotlight(event) {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--x', `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty('--y', `${event.clientY - box.top}px`);
}

export default function Skills() {
  return (
    <section className="skills-section page-width" id="skills" aria-labelledby="skills-title">
      <Reveal className="sk-heading">
        <p className="section-index">03 / TECHNICAL SKILLS</p>
        <h2 id="skills-title">Toolbox.</h2>
      </Reveal>
      <Constellation />
      <div className="sk-grid">
        {skillGroups.map((group, index) => (
          <Reveal className="sk-cell" key={group.name}>
            <section className="sk-card" aria-label={group.name} style={{ '--tone': TONES[index % TONES.length] }} onMouseMove={spotlight}>
              <h3>{group.name}<span>{String(group.skills.length).padStart(2, '0')}</span></h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill.name}>{iconNames[skill.icon] ? <Icon icon={iconNames[skill.icon]} /> : <i />}{skill.name}</li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>
    </section>
  );
}