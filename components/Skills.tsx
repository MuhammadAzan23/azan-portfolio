import { useEffect, useRef, useState } from 'react';
import styles from './Skills.module.css';

const categories = [
  {
    name: 'Frontend',
    color: '#00d4ff',
    skills: [
      { name: 'React / Next.js', level: 88 },
      { name: 'HTML / CSS / JS', level: 92 },
      { name: 'TypeScript', level: 75 },
      { name: 'Tailwind CSS', level: 85 },
    ],
  },
  {
    name: 'Backend',
    color: '#00ff88',
    skills: [
      { name: 'Node.js / Express', level: 85 },
      { name: 'MongoDB / Mongoose', level: 82 },
      { name: 'REST API Design', level: 88 },
      { name: 'Authentication / JWT', level: 80 },
    ],
  },
  {
    name: 'AI & Data',
    color: '#a855f7',
    skills: [
      { name: 'Python', level: 80 },
      { name: 'OpenAI API Integration', level: 85 },
      { name: 'Scikit-learn', level: 70 },
      { name: 'Pandas / NumPy', level: 75 },
    ],
  },
  {
    name: 'Networking',
    color: '#ff6b35',
    skills: [
      { name: 'CCNA (3x Certified)', level: 90 },
      { name: 'Network Security', level: 85 },
      { name: 'Routing & Switching', level: 88 },
      { name: 'Enterprise Automation', level: 78 },
    ],
  },
];

const tools = ['Git / GitHub', 'VS Code', 'Postman', 'Linux', 'Docker', 'Cisco Packet Tracer', 'Figma', 'Vercel / Netlify'];

function SkillBar({ name, level, color, animate }: { name: string; level: number; color: string; animate: boolean }) {
  return (
    <div className={styles.skillRow}>
      <div className={styles.skillInfo}>
        <span className={styles.skillName}>{name}</span>
        <span className={styles.skillLevel} style={{ color }}>{level}%</span>
      </div>
      <div className={styles.barTrack}>
        <div
          className={styles.barFill}
          style={{
            width: animate ? `${level}%` : '0%',
            background: `linear-gradient(90deg, ${color}cc, ${color})`,
            boxShadow: animate ? `0 0 12px ${color}55` : 'none',
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className={styles.skills} ref={ref}>
      <div className={styles.container}>
        <div className={styles.sectionLabel}>
          <span className={styles.num}>02</span>
          <span className={styles.divider} />
          <span className={styles.label}>skills.config</span>
        </div>

        <h2 className={styles.heading}>
          My <span className={styles.highlight}>tech stack</span> & expertise
        </h2>

        <div className={styles.grid}>
          {categories.map((cat) => (
            <div key={cat.name} className={styles.card} style={{ '--cat-color': cat.color } as React.CSSProperties}>
              <div className={styles.cardHeader}>
                <span className={styles.cardDot} style={{ background: cat.color }} />
                <h3 className={styles.cardTitle}>{cat.name}</h3>
              </div>
              <div className={styles.skillsList}>
                {cat.skills.map((s) => (
                  <SkillBar key={s.name} {...s} color={cat.color} animate={visible} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tools row */}
        <div className={styles.toolsBlock}>
          <p className={styles.toolsTitle}>
            <span className={styles.mono}>// tools & environment</span>
          </p>
          <div className={styles.toolsList}>
            {tools.map((t) => (
              <span key={t} className={styles.tool}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
