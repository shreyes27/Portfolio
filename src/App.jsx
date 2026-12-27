import { useEffect, useState } from 'react';
import Navbar from './layers/01-top/Navbar.jsx';
import Hero from './layers/01-top/Hero.jsx';
import Projects from './layers/02-projects/Projects.jsx';
import PracticalWork from './layers/03-practical-work/PracticalWork.jsx';
import Skills from './layers/04-skills/Skills.jsx';
import Experience from './layers/05-experience/Experience.jsx';
import About from './layers/06-about/About.jsx';
import Contact, { Footer } from './layers/07-contact/Contact.jsx';
import AuroraBackground from './components/ui/AuroraBackground.jsx';
import { profile } from './data/profile.js';

function getInitialTheme() {
  let theme;
  try {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') theme = saved;
  } catch {
    // The system preference still works when storage is unavailable.
  }
  theme ??= window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  return theme;
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch {
      // Theme changes remain available for this visit.
    }
  }

  return (
    <>
      <AuroraBackground />
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar initials={profile.initials} theme={theme} onToggleTheme={toggleTheme} resumeAvailable={profile.resumeAvailable} resumePath={profile.resumePath} />
      <main id="main">
        <Hero profile={profile} />
        <Projects />
        <PracticalWork />
        <Skills />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
