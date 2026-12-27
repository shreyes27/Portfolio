import { useEffect, useLayoutEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { flushSync } from 'react-dom';
import './top.css';

// Put your own profile links here
const GITHUB_URL = 'https://github.com/shreyes27';
const LINKEDIN_URL = 'https://www.linkedin.com/in/shreyes-kanchan-b17581250/';
const FULL_NAME = 'Shreyes Kanchan';

function Wordmark({ initials, reduceMotion }) {
  const [open, setOpen] = useState(false);
  const [length, setLength] = useState(0);
  useEffect(() => {
    if (!open || length >= FULL_NAME.length) return undefined;
    const timer = setTimeout(() => setLength(reduceMotion ? FULL_NAME.length : length + 1), 55);
    return () => clearTimeout(timer);
  }, [open, length, reduceMotion]);
  const show = () => { if (window.matchMedia('(hover: hover)').matches) setOpen(true); };
  const hide = () => { setOpen(false); setLength(0); };
  return (
    <a className="wordmark" href="#top" aria-label={`${FULL_NAME}, home`} onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide}>
      {open ? FULL_NAME.slice(0, length) : initials}
    </a>
  );
}

function SunIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>;
}

function MoonIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.7 15.1A8.5 8.5 0 0 1 8.9 3.3a8.5 8.5 0 1 0 11.8 11.8Z" /></svg>;
}

export default function Navbar({ initials, theme, onToggleTheme }) {
  const [activeSection, setActiveSection] = useState('');
  const [hovered, setHovered] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  const dark = theme === 'dark';
  useLayoutEffect(() => { document.documentElement.dataset.hx = theme; }, [theme]);
  const links = [
    { label: 'Projects', href: '#work' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  // New theme spreads as a circle from the toggle button.
  const toggleTheme = (event) => {
    if (reduceMotion || !document.startViewTransition) { onToggleTheme(); return; }
    const box = event.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const root = document.documentElement;
    root.classList.add('theme-switching');
    const transition = document.startViewTransition(() => flushSync(onToggleTheme));
    transition.finished.finally(() => root.classList.remove('theme-switching'));
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 450, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'both', pseudoElement: '::view-transition-new(root)' },
      );
    }).catch(() => {});
  };

  const moveGlow = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - box.left}px`);
  };

  // Active section = the lowest section that has crossed 40% of the screen.
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 40);
      const line = window.innerHeight * 0.4;
      let current = '';
      let best = -Infinity;
      ['work', 'skills', 'about', 'experience', 'education', 'contact'].forEach((id) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line && top > best) { best = top; current = `#${id}`; }
      });
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActiveSection(atBottom && window.scrollY > 0 ? '#contact' : current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    const onResize = () => { if (window.innerWidth > 900) setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const external = (link) => (link.external ? { target: '_blank', rel: 'noreferrer' } : {});
  const spring = reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 34 };

  return (
    <>
      <motion.header
        onMouseMove={moveGlow}
        className={`site-header${scrolled ? ' is-scrolled' : ''}`}
        initial={{ opacity: 0, y: reduceMotion ? 0 : -90 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: reduceMotion ? 0 : 3.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <Wordmark initials={initials} reduceMotion={reduceMotion} />
        <nav className="primary-nav" aria-label="Main navigation" onMouseLeave={() => setHovered(null)}>
          {links.map((link) => {
            const active = activeSection === link.href;
            return (
              <a key={link.href} className={`primary-nav__link${active ? ' is-active' : ''}`} href={link.href} {...external(link)} onMouseEnter={() => setHovered(link.href)} aria-current={active ? 'location' : undefined}>
                {hovered === link.href && <motion.span className="nav-hover" layoutId="nav-hover" transition={spring} />}
                {active && <motion.span className="nav-active" layoutId="nav-active" transition={spring} />}
                {link.label}
              </a>
            );
          })}
        </nav>
        <div className="site-header__actions">
          <a className="social-link" href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" /></svg>
          </a>
          <a className="social-link" href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4v12H4zM6 3a2.2 2.2 0 1 1 0 4.4A2.2 2.2 0 0 1 6 3Zm4 6h3.8v1.7c.6-1 1.9-2 3.8-2 3 0 3.4 2 3.4 4.6V21h-4v-6.9c0-1.3-.2-2.4-1.5-2.4-1.5 0-1.5 1.200-1.5 2.500V21h-4z" /></svg>
          </a>
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} aria-pressed={dark}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={dark ? 'sun' : 'moon'}
                className="theme-toggle__icon"
                initial={{ opacity: 0, rotate: reduceMotion ? 0 : -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: reduceMotion ? 0 : 90 }}
                transition={{ duration: 0.25 }}
              >{dark ? <SunIcon /> : <MoonIcon />}</motion.span>
            </AnimatePresence>
          </button>
          <button className={`mobile-menu-toggle${menuOpen ? ' is-open' : ''}`} type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation">
            <span className="mobile-menu-toggle__icon" aria-hidden="true"><span /><span /><span /></span>
            <span>Menu</span>
          </button>
        </div>
        <motion.span className="site-header__progress" style={{ scaleX: progress }} aria-hidden="true" />
      </motion.header>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav id="mobile-navigation" className="mobile-menu" aria-label="Mobile navigation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mobile-menu__links">
              {links.map((link, index) => (
                <motion.a
                  key={link.href}
                  className={`mobile-menu__link${activeSection === link.href ? ' is-active' : ''}`}
                  href={link.href}
                  {...external(link)}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: reduceMotion ? 0 : -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduceMotion ? 0 : index * 0.05 }}
                >
                  <span>{link.label}</span>
                  <span className="mobile-menu__index" aria-hidden="true">0{index + 1}</span>
                </motion.a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}