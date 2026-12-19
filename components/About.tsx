import styles from './About.module.css';

const stats = [
  { label: 'Years Coding', value: '4+' },
  { label: 'Technologies', value: '15+' },
  { label: 'Certifications', value: '3x' },
  { label: 'Passion Level', value: '∞' },
];

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.sectionLabel}>
          <span className={styles.num}>01</span>
          <span className={styles.divider} />
          <span className={styles.label}>about_me.md</span>
        </div>

        <div className={styles.grid}>
          {/* Left: Bio */}
          <div className={styles.bio}>
            <h2 className={styles.heading}>
              The dev who codes<br />
              <span className={styles.highlight}>and secures.</span>
            </h2>
            <div className={styles.text}>
              <p>
                I&apos;m <strong>Muhammad Azan</strong> — a Full Stack Developer and AI/ML enthusiast
                based in Karachi, Pakistan. My journey began as a teenager curious
                about how the web works, and today I build end-to-end solutions
                that are scalable, intelligent, and secure.
              </p>
              <p>
                What sets me apart? I&apos;m triple CCNA certified, which means I don&apos;t
                just write code — I understand the networks it runs on. Whether
                it&apos;s building a MERN application, integrating an OpenAI API, or
                designing a secure enterprise network, I bring a full-stack perspective.
              </p>
              <p>
                Currently pursuing my <span className={styles.mono}>BSc Computer Science</span> at
                Federal Urdu University and sharing daily AI prompts on{' '}
                <span className={styles.cyan}>@azancodecraft</span>.
              </p>
            </div>

            <div className={styles.education}>
              <div className={styles.eduItem}>
                <div className={styles.eduDot} />
                <div>
                  <p className={styles.eduDegree}>BSc Computer Science</p>
                  <p className={styles.eduSchool}>Federal Urdu University, Karachi</p>
                  <p className={styles.eduYear}>2024 — 2028</p>
                </div>
              </div>
              <div className={styles.eduItem}>
                <div className={styles.eduDot} />
                <div>
                  <p className={styles.eduDegree}>Intermediate, Computer Science</p>
                  <p className={styles.eduSchool}>F.G Boys Inter College, Karachi Cantt</p>
                  <p className={styles.eduYear}>2021 — 2023</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Stats + certs */}
          <div className={styles.rightCol}>
            <div className={styles.statsGrid}>
              {stats.map(({ label, value }) => (
                <div key={label} className={styles.statCard}>
                  <span className={styles.statValue}>{value}</span>
                  <span className={styles.statLabel}>{label}</span>
                </div>
              ))}
            </div>

            <div className={styles.certBlock}>
              <p className={styles.certTitle}>
                <span className={styles.mono}>// certifications</span>
              </p>
              {[
                'CCNA: Introduction to Networks',
                'CCNA: Switching, Routing & Wireless Essentials',
                'CCNA: Enterprise Networking, Security & Automation',
              ].map((cert) => (
                <div key={cert} className={styles.certItem}>
                  <span className={styles.certIcon}>✓</span>
                  <span>{cert}</span>
                </div>
              ))}
            </div>

            <div className={styles.contactInfo}>
              <a href="mailto:baltiazan93@gmail.com" className={styles.contactLine}>
                <span className={styles.mono}>email</span>
                <span className={styles.contactVal}>baltiazan93@gmail.com</span>
              </a>
              <a href="https://www.linkedin.com/in/muhammad-azan-sa1/" target="_blank" rel="noreferrer" className={styles.contactLine}>
                <span className={styles.mono}>linkedin</span>
                <span className={styles.contactVal}>muhammad-azan-sa1 ↗</span>
              </a>
              <div className={styles.contactLine}>
                <span className={styles.mono}>location</span>
                <span className={styles.contactVal}>Karachi, Pakistan</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
