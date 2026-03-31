import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const links = ['about', 'skills', 'projects', 'contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      // Active section detection
      for (const id of [...links].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <a href="#" className={styles.logo}>
        <span className={styles.bracket}>&lt;</span>
        <span className={styles.name}>Azan</span>
        <span className={styles.dot}>.dev</span>
        <span className={styles.bracket}>/&gt;</span>
      </a>

      <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
        {links.map((link) => (
          <li key={link}>
            <a
              href={`#${link}`}
              className={`${styles.link} ${active === link ? styles.active : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              <span className={styles.prefix}>./</span>{link}
            </a>
          </li>
        ))}
        <li>
          <a
            href="mailto:baltiazan93@gmail.com"
            className={styles.cta}
            onClick={() => setMenuOpen(false)}
          >
            hire_me()
          </a>
        </li>
      </ul>

      <button
        className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>
    </nav>
  );
}
