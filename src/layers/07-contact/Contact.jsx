import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { siGithub } from 'simple-icons';
import { profile } from '../../data/profile.js';
import './contact.css';

const LINKEDIN_URL = 'https://www.linkedin.com/in/shreyes-kanchan-b17581250/';
const PHONE = '8545847470';
const FORM_KEY = '4e8e4ab0-5f24-4c4d-ac50-d3cf672482ba'; // paste your free Web3Forms access key here
const RESUME_PATH = `${import.meta.env.BASE_URL}SK_Resume.pdf`;
const linkedinPath = 'M5 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3.3 9h3.4v12H3.3zM9 9h3.3v1.7c.5-.9 1.8-2 3.8-2 3.5 0 4.2 2.3 4.2 5.3v7h-3.4v-6.2c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3V21H9z';

const contactCards = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: 'email', tone: '#4f8f8b', copy: profile.email, hint: 'Write to me' },
  { label: 'LinkedIn', value: 'shreyes-kanchan', href: LINKEDIN_URL, icon: 'linkedin', tone: '#7182a8', hint: 'Connect' },
  { label: 'GitHub', value: profile.github.replace(/^https?:\/\//, ''), href: profile.github, icon: 'github', tone: '#8c7ba6', hint: 'See my code' },
  { label: 'Mobile', value: `+91 ${PHONE}`, href: `tel:+91${PHONE}`, icon: 'mobile', tone: '#6f9474', copy: `+91${PHONE}`, hint: 'Call me' },
];

function ContactIcon({ type }) {
  if (type === 'github') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={siGithub.path} /></svg>;
  if (type === 'linkedin') return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={linkedinPath} /></svg>;
  const path = type === 'mobile' ? 'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm3 15h2' : 'M3 5h18v14H3zM4 7l8 6 8-6';
  return <svg className="is-line" viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg>;
}

function LocalTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(id);
  }, []);
  const time = now.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' });
  return <p className="ct-status">Kanpur · {time} IST</p>;
}

function MessageForm() {
  const [status, setStatus] = useState('');
  async function send(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (!FORM_KEY) {
      // No key yet: open the visitor's mail app with the message filled in.
      const body = `${data.message}\n\n${data.name} (${data.email})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio message')}&body=${encodeURIComponent(body)}`;
      return;
    }
    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, access_key: FORM_KEY, subject: 'Portfolio message' }),
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }
  return (
    <form className="ct-form" onSubmit={send}>
      <div className="ct-form__intro">
        <h3>Send a quick message</h3>
        <span>Have a role or a project in mind? Tell me about it.</span>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <LocalTime />
      </div>
      <div className="ct-form__fields">
      <input name="name" placeholder="Your name" aria-label="Your name" autoComplete="name" required />
      <input name="email" type="email" placeholder="Your email" aria-label="Your email" autoComplete="email" required />
      <textarea name="message" rows="4" placeholder="Your message" aria-label="Your message" required />
      <input type="checkbox" name="botcheck" tabIndex="-1" aria-hidden="true" hidden />
      <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message ↗'}</button>
      <p role="status">{status === 'sent' ? 'Message sent. Thank you!' : status === 'error' ? 'Could not send. Please email me instead.' : ''}</p>
      </div>
    </form>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width site-footer__inner">
        <p><strong>{profile.name}</strong>© {new Date().getFullYear()}</p>
        <a className="back-to-top" href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}

export default function Contact() {
  const reduceMotion = useReducedMotion();
  const [copied, setCopied] = useState('');
  const timer = useRef(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy(value) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(''), 1800);
    } catch {
      // The card link still works without clipboard access.
    }
  }

  return (
    <section className="contact-section page-width" id="contact" aria-labelledby="contact-title">
      <div className="ct-panel">
        <p className="section-index">06 / GET IN TOUCH</p>
        <h2 id="contact-title">Let’s build <span>something.</span></h2>
        <div className="ct-top">
          <p className="ct-status"><i aria-hidden="true" />Open to AI and full-stack roles.</p>
          <a className="ct-resume" href={RESUME_PATH} download onClick={() => window.open(RESUME_PATH, '_blank', 'noopener')}>Download Resume ↓</a>
        </div>
        <div className="ct-grid">
          {contactCards.map((card, index) => (
            <motion.div
              className="ct-cell"
              key={card.label}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: reduceMotion ? 0 : index * 0.1 }}
            >
              <a className="ct-card" style={{ '--tone': card.tone }} href={card.href} target={card.href.startsWith('https') ? '_blank' : undefined} rel="noopener noreferrer">
                <span className="ct-icon"><ContactIcon type={card.icon} /></span>
                <strong>{card.label}</strong>
                <span className="ct-value">{card.value}</span>
                <em>{card.hint} <b aria-hidden="true">↗</b></em>
              </a>
              {card.copy && <button type="button" className="ct-copy" onClick={() => copy(card.copy)} aria-label={`Copy ${card.label}`}>{copied === card.copy ? 'Copied ✓' : 'Copy'}</button>}
            </motion.div>
          ))}
        </div>
        <MessageForm />
        <AnimatePresence>
          {copied && <motion.p className="ct-toast" role="status" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>Copied ✓</motion.p>}
        </AnimatePresence>
      </div>
    </section>
  );
}