import { useState } from 'react';
import styles from './Contact.module.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate send — wire up to EmailJS or Formspree
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('sent');
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.sectionLabel}>
          <span className={styles.num}>04</span>
          <span className={styles.divider} />
          <span className={styles.label}>contact.sh</span>
        </div>

        <div className={styles.grid}>
          {/* Left */}
          <div className={styles.left}>
            <h2 className={styles.heading}>
              Let&apos;s <span className={styles.highlight}>collaborate</span>
            </h2>
            <p className={styles.sub}>
              Open to full-time roles, freelance projects, and open-source collaborations.
              Whether it&apos;s a MERN app, an AI integration, or a secure network setup — I&apos;m in.
            </p>

            <div className={styles.links}>
              <a href="mailto:baltiazan93@gmail.com" className={styles.linkRow}>
                <span className={styles.linkIcon}>✉</span>
                <div>
                  <p className={styles.linkLabel}>Email</p>
                  <p className={styles.linkVal}>baltiazan93@gmail.com</p>
                </div>
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-azan-sa1/"
                target="_blank"
                rel="noreferrer"
                className={styles.linkRow}
              >
                <span className={styles.linkIcon}>in</span>
                <div>
                  <p className={styles.linkLabel}>LinkedIn</p>
                  <p className={styles.linkVal}>muhammad-azan-sa1 ↗</p>
                </div>
              </a>
              <a
                href="https://www.instagram.com/icode.azan/"
                target="_blank"
                rel="noreferrer"
                className={styles.linkRow}
              >
                <span className={styles.linkIcon}>@</span>
                <div>
                  <p className={styles.linkLabel}>Instagram</p>
                  <p className={styles.linkVal}>@icode.azan ↗</p>
                </div>
              </a>
              <a href="https://wa.me/923212866459" target="_blank" rel="noreferrer" className={styles.linkRow}>
                <span className={styles.linkIcon}>WA</span>
                <div>
                  <p className={styles.linkLabel}>WhatsApp</p>
                  <p className={styles.linkVal}>+923212866459 ↗</p>
                </div>
              </a>
            </div>

            <div className={styles.availability}>
              <span className={styles.avDot} />
              <span className={styles.avText}>Available for new opportunities</span>
            </div>
          </div>

          {/* Right: Form */}
          <div className={styles.formCard}>
            <p className={styles.formHeader}>
              <span className={styles.mono}>$ send_message</span>
            </p>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}>
                <label className={styles.fieldLabel}>name</label>
                <input
                  type="text"
                  className={styles.input}
                  placeholder="your_name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div className={styles.field}>
                <label className={styles.fieldLabel}>email</label>
                <input
                  type="email"
                  className={styles.input}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
              <div className={styles.field}>
                <label className={styles.fieldLabel}>message</label>
                <textarea
                  className={styles.textarea}
                  rows={5}
                  placeholder="Let's build something together..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </div>
              <button type="submit" className={styles.submitBtn} disabled={status !== 'idle'}>
                {status === 'idle' && 'send_message()'}
                {status === 'sending' && 'sending...'}
                {status === 'sent' && '✓ message_sent!'}
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className={styles.footer}>
          <p className={styles.footerText}>
            <span className={styles.mono}>// designed & built by</span>{' '}
            <span className={styles.footerName}>Muhammad Azan</span>
            {' · '}
            <span className={styles.footerYear}>{new Date().getFullYear()}</span>
          </p>
          <p className={styles.footerStack}>
            Next.js · TypeScript · CSS Modules
          </p>
        </div>
      </div>
    </section>
  );
}
