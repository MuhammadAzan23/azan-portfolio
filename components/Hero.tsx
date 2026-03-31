import { useState, useEffect } from 'react';
import styles from './Hero.module.css';

const roles = [
  'Full Stack Developer',
  'MERN Stack Engineer',
  'AI/ML Enthusiast',
  'Network Security Pro',
  'CCNA Certified',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = isDeleting ? 50 : 90;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(current.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
        if (charIndex + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayText(current.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setRoleIndex((r) => (r + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section className={styles.hero} id="home">
      {/* Decorative orbs */}
      <div className={styles.orb1} />
      <div className={styles.orb2} />

      <div className={styles.scanLine} />

      <div className={styles.content}>
        {/* Terminal window */}
        <div className={styles.terminal}>
          <div className={styles.terminalBar}>
            <span className={styles.dot} style={{ background: '#ff5f57' }} />
            <span className={styles.dot} style={{ background: '#febc2e' }} />
            <span className={styles.dot} style={{ background: '#28c840' }} />
            <span className={styles.termTitle}>~/azan-portfolio — zsh</span>
          </div>
          <div className={styles.terminalBody}>
            <div className={styles.termLine}>
              <span className={styles.prompt}>❯</span>
              <span className={styles.cmd}>whoami</span>
            </div>
            <div className={styles.termLine}>
              <span className={styles.output}>muhammad_azan@azancodecraft</span>
            </div>
            <div className={styles.termLine}>
              <span className={styles.prompt}>❯</span>
              <span className={styles.cmd}>cat role.txt</span>
            </div>
            <div className={styles.termLine}>
              <span className={styles.roleText}>{displayText}</span>
              <span className={styles.cursor} />
            </div>
            <div className={styles.termLine}>
              <span className={styles.prompt}>❯</span>
              <span className={styles.cursor2} />
            </div>
          </div>
        </div>

        {/* Main heading */}
        <div className={styles.heading}>
          <p className={styles.greeting}>
            <span className={styles.slash}>//</span> Hello, world! I&apos;m
          </p>
          <h1 className={styles.name}>
            Muhammad<br />
            <span className={styles.highlight}>Azan</span>
          </h1>
          <p className={styles.tagline}>
            Building the web, securing networks,<br />
            <span className={styles.accent}>and shipping AI-powered solutions.</span>
          </p>

          <div className={styles.badges}>
            {['MERN Stack', 'CCNA', 'AI/ML', 'Open to Work'].map((b) => (
              <span key={b} className={styles.badge}>{b}</span>
            ))}
          </div>

          <div className={styles.actions}>
            <a href="#projects" className={styles.btnPrimary}>
              <span>view_projects()</span>
            </a>
            <a href="#contact" className={styles.btnSecondary}>
              <span>let&apos;s_connect()</span>
            </a>
            <a
              href="https://www.linkedin.com/in/muhammadazan-39b6a62a8"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnGhost}
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator}>
        <span className={styles.scrollText}>scroll_down</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  );
}
