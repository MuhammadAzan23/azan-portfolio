import { useState } from 'react';
import styles from './Projects.module.css';

type Project = {
  id: string;
  name: string;
  description: string;
  tags: string[];
  status: 'live' | 'building';
  color: string;
  githubUrl?: string;
  liveUrl?: string;
};

const projects: Project[] = [
  {
    id: '01',
    name: 'MERN Chat App',
    description: 'Real-time chat application built with Socket.io, JWT authentication, and MongoDB. Features typing indicators, message history, and room-based conversations.',
    tags: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'JWT'],
    status: 'live',
    color: '#00d4ff',
  },
  {
    id: '02',
    name: 'AI Prompt Generator',
    description: 'OpenAI-powered tool that generates context-aware prompts for developers and content creators. Built with Next.js and deployed on Vercel.',
    tags: ['Next.js', 'OpenAI API', 'Tailwind', 'Vercel'],
    status: 'live',
    color: '#a855f7',
  },
  {
    id: '03',
    name: 'Network Topology Visualizer',
    description: 'A web tool to design and visualize Cisco network topologies. Exports configs compatible with Packet Tracer. Combines CCNA knowledge with React.',
    tags: ['React', 'D3.js', 'CCNA', 'Canvas API'],
    status: 'building',
    color: '#ff6b35',
  },
  {
    id: '04',
    name: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with Stripe payments, admin dashboard, product management, and Cloudinary image handling.',
    tags: ['MERN Stack', 'Stripe', 'Cloudinary', 'Redux'],
    status: 'live',
    color: '#00ff88',
  },
  {
    id: '05',
    name: 'ML Sentiment Analyzer',
    description: 'Python ML pipeline using Scikit-learn to classify text sentiment. Includes a React frontend for real-time analysis via REST API.',
    tags: ['Python', 'Scikit-learn', 'Flask', 'React', 'NLP'],
    status: 'live',
    color: '#a855f7',
  },
  {
    id: '06',
    name: 'Zetta Tech Website',
    description: 'Website built for a networking company.',
    tags: ['Networking', 'Web Design', 'Vercel'],
    status: 'live',
    color: '#00d4ff',
    githubUrl: 'https://github.com/MuhammadAzan23/zetta-tech',
    liveUrl: 'https://zetta-tech.vercel.app/',
  },
];

const statusMap: Record<string, string> = {
  live: '● live',
  building: '◌ building',
};

export default function Projects() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <div className={styles.sectionLabel}>
          <span className={styles.num}>03</span>
          <span className={styles.divider} />
          <span className={styles.label}>projects.json</span>
        </div>

        <h2 className={styles.heading}>
          Things I&apos;ve <span className={styles.highlight}>shipped</span>
        </h2>

        <div className={styles.grid}>
          {projects.map((p) => (
            <div
              key={p.id}
              className={`${styles.card} ${hovered === p.id ? styles.hovered : ''}`}
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
              style={{ '--card-color': p.color } as React.CSSProperties}
            >
              <div className={styles.cardTop}>
                <span className={styles.cardNum}>{p.id}</span>
                <span
                  className={styles.status}
                  style={{ color: p.status === 'live' ? '#00ff88' : '#ff6b35' }}
                >
                  {statusMap[p.status]}
                </span>
              </div>

              <h3 className={styles.cardTitle} style={{ color: p.color }}>
                {p.name}
              </h3>

              <p className={styles.cardDesc}>{p.description}</p>

              <div className={styles.tags}>
                {p.tags.map((t) => (
                  <span key={t} className={styles.tag} style={{ borderColor: `${p.color}40`, color: p.color }}>
                    {t}
                  </span>
                ))}
              </div>

              <div className={styles.cardFooter}>
                {p.githubUrl ? (
                  <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.viewCode}>
                    view_code() ↗
                  </a>
                ) : (
                  <span className={styles.viewCode}>view_code() ↗</span>
                )}
                {p.liveUrl && (
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.viewCode}>
                    live_demo() ↗
                  </a>
                )}
              </div>

              <div className={styles.glowCorner} style={{ background: p.color }} />
            </div>
          ))}
        </div>

        <div className={styles.moreSection}>
          <p className={styles.moreText}>
            <span className={styles.mono}>// more projects on GitHub</span>
          </p>
          <a href="#contact" className={styles.moreBtn}>
            let&apos;s build something together →
          </a>
        </div>
      </div>
    </section>
  );
}
