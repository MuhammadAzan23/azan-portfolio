<div align="center">

<!-- Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=00d4ff&height=200&section=header&text=Muhammad%20Azan&fontSize=50&fontColor=ffffff&fontAlignY=38&desc=Full%20Stack%20Developer%20%7C%20AI%20Enthusiast%20%7C%20CCNA%20Certified&descAlignY=58&descSize=18&animation=fadeIn" width="100%" />

<!-- Badges -->
<p>
  <img src="https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-5.4-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/CSS_Modules-✓-00d4ff?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" />
</p>

<p>
  <img src="https://img.shields.io/badge/CCNA-Certified_×3-FF6B35?style=for-the-badge&logo=cisco&logoColor=white" />
  <img src="https://img.shields.io/badge/Stack-MERN-00FF88?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/AI%2FML-OpenAI_%7C_Scikit--learn-A855F7?style=for-the-badge&logo=openai&logoColor=white" />
  <img src="https://img.shields.io/badge/Status-Open_to_Work-brightgreen?style=for-the-badge" />
</p>

<br/>

**[🌐 Live Demo](https://azancodecraft.vercel.app)** &nbsp;·&nbsp; **[📧 Email Me](mailto:baltiazan93@gmail.com)** &nbsp;·&nbsp; **[💼 LinkedIn](https://www.linkedin.com/in/muhammad-azan-sa1/)** &nbsp;·&nbsp; **[📸 Instagram](https://www.instagram.com/icode.azan/)** &nbsp;·&nbsp; **[💬 WhatsApp](https://wa.me/923212866459)**

</div>

---

## 👨‍💻 About This Project

This is my **personal developer portfolio** — built to stand out in a sea of cookie-cutter templates. It combines a cyber/terminal dark aesthetic with smooth animations, interactive sections, and a design language that speaks directly to developers.

> *"I didn't just want a portfolio. I wanted a dev experience."*

The portfolio showcases who I am as a developer: someone who writes clean frontend code, architects secure backends, integrates AI into real-world tools, and understands the network layer those systems run on. Every design decision — from the JetBrains Mono font to the animated skill bars — was intentional.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🖥️ **Terminal Hero** | Animated typewriter cycling through roles inside a fake zsh terminal window |
| 🖱️ **Custom Cursor** | Glowing cyan dot with a lag-follow ring that expands on hover |
| 📊 **Animated Skill Bars** | IntersectionObserver-triggered progress bars with per-category color theming |
| 🃏 **Project Cards** | Hover-reactive cards with per-card glow, status badges, and color-coded tags |
| 🌐 **Responsive Nav** | Glassmorphism navbar on scroll, active section detection, mobile hamburger |
| 📬 **Contact Form** | Ready to wire up to EmailJS or Formspree — form state + success feedback |
| 🎨 **CSS Variables** | Full design system via CSS custom properties — no CSS-in-JS overhead |
| ⚡ **Performance** | Zero runtime styling libraries · CSS Modules · Static generation via Next.js |
| 📱 **Mobile First** | Fully responsive across all breakpoints |
| 🔁 **Scan Line Effect** | Subtle animated scan line + floating radial orbs for atmosphere |

---

## 🛠️ Tech Stack

### Frontend
![Next.js](https://img.shields.io/badge/Next.js-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)
![CSS Modules](https://img.shields.io/badge/CSS_Modules-000?style=flat-square&logo=css3&logoColor=1572B6)

### Fonts & Design
![JetBrains Mono](https://img.shields.io/badge/JetBrains_Mono-000?style=flat-square&logo=jetbrains&logoColor=white)
![Space Grotesk](https://img.shields.io/badge/Space_Grotesk-4A90D9?style=flat-square)

### Deployment
![Vercel](https://img.shields.io/badge/Vercel-000?style=flat-square&logo=vercel&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)

---

## 📁 Project Structure

```
azan-portfolio/
│
├── 📄 pages/
│   ├── _app.tsx            → Global CSS provider
│   ├── _document.tsx       → Font preloading, HTML shell
│   └── index.tsx           → Main page (composes all sections)
│
├── 🧩 components/
│   ├── Navbar.tsx           → Glassmorphism nav · scroll detection · mobile menu
│   ├── Hero.tsx             → Terminal window · typewriter · CTA buttons
│   ├── About.tsx            → Bio · education timeline · stats · certifications
│   ├── Skills.tsx           → Animated progress bars · scroll-triggered · 4 categories
│   ├── Projects.tsx         → 6 project cards · hover glow · tag chips · status badges
│   ├── Contact.tsx          → Contact form · social links · availability indicator
│   └── CursorEffect.tsx     → Custom cursor · RAF animation loop · hover expand
│
├── 🎨 styles/
│   └── globals.css          → CSS variables · keyframes · grid background · scrollbar
│
├── package.json
├── tsconfig.json
└── next.config.js
```

---

## 🎨 Design System

All colors and typography live in `styles/globals.css` as CSS custom properties — re-theme the whole portfolio by editing a few variables.

```css
:root {
  --bg-primary:    #050a0e;   /* Main background         */
  --accent-cyan:   #00d4ff;   /* Primary · links · CTAs  */
  --accent-green:  #00ff88;   /* Success · availability  */
  --accent-purple: #a855f7;   /* AI/ML · projects        */
  --accent-orange: #ff6b35;   /* Contact · networking    */
  --font-mono: 'JetBrains Mono', monospace;
  --font-sans: 'Space Grotesk', sans-serif;
}
```

---

## 🚀 Getting Started

```bash
# Clone
git clone https://github.com/azancodecraft/azan-portfolio.git
cd azan-portfolio

# Install
npm install

# Dev server → http://localhost:3000
npm run dev

# Production build
npm run build && npm start
```

---

## 🔌 Wire Up the Contact Form

```bash
npm install @emailjs/browser
```

Replace `handleSubmit` in `components/Contact.tsx`:

```ts
import emailjs from '@emailjs/browser';

await emailjs.send(
  'YOUR_SERVICE_ID',
  'YOUR_TEMPLATE_ID',
  { from_name: form.name, from_email: form.email, message: form.message },
  'YOUR_PUBLIC_KEY'
);
```

---

## 🌐 Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect this repo at [vercel.com](https://vercel.com) for auto-deploys on every push.

---

## 📝 Customization Checklist

- [ ] Add real GitHub links to project cards in `Projects.tsx`
- [ ] Wire up the contact form (EmailJS or Formspree)
- [ ] Add your profile photo to `/public/` and use it in `About.tsx`
- [ ] Update OG / meta tags in `pages/index.tsx`
- [ ] Add `/public/favicon.ico`
- [ ] Set live demo URLs on each project card
- [ ] Connect Google Analytics or Vercel Analytics

---

## 🧠 About Me

I'm **Muhammad Azan** — a Full Stack Developer and AI/ML Enthusiast from **Karachi, Pakistan**. Triple CCNA certified, which means I build apps *and* understand the networks they run on.

**Core stack:** React · Next.js · Node.js · Express · MongoDB · Python · OpenAI APIs

- 📚 BSc Computer Science — Federal Urdu University (2024–2028)
- 🤖 Building AI-powered developer tools
- 📡 Daily dev tips & AI prompts on **@azancodecraft**
- 🔍 Open to full-time, freelance & open-source opportunities

---

## 📬 Contact

<div align="center">

| Platform | Link |
|---|---|
| 📧 Email | [baltiazan93@gmail.com](mailto:baltiazan93@gmail.com) |
| 💼 LinkedIn | [muhammad-azan-sa1](https://www.linkedin.com/in/muhammad-azan-sa1/) |
| 📸 Instagram | [@icode.azan](https://www.instagram.com/icode.azan/) |
| 💬 WhatsApp | [+923212866459](https://wa.me/923212866459) |
| 🐙 GitHub | [@azancodecraft](https://github.com/azancodecraft) |

</div>

---

## 📄 License

MIT — free to use as inspiration or a starting point. A credit is appreciated! 🙌

---

<div align="center">
<img src="https://capsule-render.vercel.app/api?type=waving&color=00d4ff&height=100&section=footer&animation=fadeIn" width="100%" />

**Designed & built by Muhammad Azan · @azancodecraft**

*Drop a ⭐ if this helped you — it means a lot!*
</div>

A modern, developer-focused portfolio built with **Next.js 14**, **TypeScript**, and **CSS Modules**.

## ✨ Features
- Cyber/terminal dark aesthetic with animated grid background
- Custom glowing cursor with lag-follow ring effect
- Typewriter role animation in Hero terminal window
- Animated skill bars triggered on scroll
- Hover-reactive project cards with per-card glow
- Fully responsive (mobile-first)
- Smooth scroll with active nav link detection
- Contact form (wire up to EmailJS or Formspree)
- Scanline + floating orb background effects
- CSS Modules — zero runtime CSS-in-JS

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev
# → http://localhost:3000

# Build for production
npm run build
npm start
```

## 📁 Project Structure

```
azan-portfolio/
├── pages/
│   ├── _app.tsx          # Global styles provider
│   ├── _document.tsx     # Font imports
│   └── index.tsx         # Main page
├── components/
│   ├── Navbar.tsx / .module.css
│   ├── Hero.tsx / .module.css       ← Typewriter terminal
│   ├── About.tsx / .module.css
│   ├── Skills.tsx / .module.css     ← Animated bars
│   ├── Projects.tsx / .module.css
│   ├── Contact.tsx / .module.css
│   └── CursorEffect.tsx / .module.css
├── styles/
│   └── globals.css       ← CSS variables, keyframes, grid bg
├── package.json
├── tsconfig.json
└── next.config.js
```

## 🎨 Design System (CSS Variables)
| Variable | Value | Use |
|---|---|---|
| `--accent-cyan` | `#00d4ff` | Primary accent, links, CTAs |
| `--accent-green` | `#00ff88` | Success, availability |
| `--accent-purple` | `#a855f7` | Projects, AI section |
| `--accent-orange` | `#ff6b35` | Contact, warnings |
| `--bg-primary` | `#050a0e` | Main background |
| `--font-mono` | JetBrains Mono | Code, labels |
| `--font-sans` | Space Grotesk | Body text |

## 🔌 Wire Up the Contact Form

Install EmailJS:
```bash
npm install @emailjs/browser
```

Replace the `handleSubmit` in `Contact.tsx`:
```ts
import emailjs from '@emailjs/browser';

const result = await emailjs.send(
  'YOUR_SERVICE_ID',
  'YOUR_TEMPLATE_ID',
  { from_name: form.name, from_email: form.email, message: form.message },
  'YOUR_PUBLIC_KEY'
);
```

## 🌐 Deploy on Vercel
```bash
npm install -g vercel
vercel
```
Or connect this repo at [vercel.com](https://vercel.com) for auto-deploys on every push.

---

## 📝 Customization Checklist

- [ ] Add real GitHub links to project cards in `Projects.tsx`
- [ ] Wire up the contact form (EmailJS or Formspree)
- [ ] Add your profile photo to `/public/` and use it in `About.tsx`
- [ ] Update OG / meta tags in `pages/index.tsx`
- [ ] Add `/public/favicon.ico`
- [ ] Set live demo URLs on each project card
- [ ] Connect Google Analytics or Vercel Analytics

---

## 🧠 About Me

I'm **Muhammad Azan** — a Full Stack Developer and AI/ML Enthusiast from **Karachi, Pakistan**. Triple CCNA certified, which means I build apps *and* understand the networks they run on.

**Core stack:** React · Next.js · Node.js · Express · MongoDB · Python · OpenAI APIs

- 📚 BSc Computer Science — Federal Urdu University (2024–2028)
- 🤖 Building AI-powered developer tools
- 📡 Daily dev tips & AI prompts on **@azancodecraft**
- 🔍 Open to full-time, freelance & open-source opportunities

---

## 📬 Contact

<div align="center">

| Platform | Link |
|---|---|
| 📧 Email | [baltiazan93@gmail.com](mailto:baltiazan93@gmail.com) |
| 💼 LinkedIn | [muhammad-azan-sa1](https://www.linkedin.com/in/muhammad-azan-sa1/) |
| 📸 Instagram | [@icode.azan](https://www.instagram.com/icode.azan/) |
| 💬 WhatsApp | [+923212866459](https://wa.me/923212866459) |
| 🐙 GitHub | [@azancodecraft](https://github.com/azancodecraft) |

</div>

---

## 📄 License

MIT — free to use as inspiration or a starting point. A credit is appreciated! 🙌

---

<div align="center">
<img src="https://capsule-render.vercel.app/api?type=waving&color=00d4ff&height=100&section=footer&animation=fadeIn" width="100%" />

**Designed & built by Muhammad Azan · @azancodecraft**

*Drop a ⭐ if this helped you — it means a lot!*
</div>

# azan-portfolio