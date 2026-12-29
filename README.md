# Muhammad Rafli Nurfathan — Personal Portfolio

> **Full-Stack Developer | Web & Mobile** — A modern, bilingual (`ID` / `EN`) personal portfolio featuring a **Liquid Glass** UI, an interactive theme-aware **Pixel Canvas** background, and a built-in **Rafli AI** portfolio assistant powered by **Mastra** and **Google Gemini**.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-13-0055FF?style=flat-square&logo=framer&logoColor=white)
![Mastra](https://img.shields.io/badge/Mastra-AI_Agent-111827?style=flat-square)
![Google Gemini](https://img.shields.io/badge/Gemini-3.5_Flash_Lite-4285F4?style=flat-square&logo=google&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

---

## Features

- **Liquid Glass Design & Dual Theme**
  - Custom WebGL **Liquid Glass Navbar** (`LiquidGlassNavbar.jsx`) with active droplet physics (stretch, split, merge), cursor meniscus, click/scroll ripples, and animated icons.
  - Consistent Liquid Glass surfaces across sections (*About Me*, *Journey*, *Ecosystem & Tools*, *Certificates*, *Projects*, and *Project Detail*).
  - Smooth **Light Mode** and **Dark Mode** switching synced across CSS, canvas background, and WebGL shader.
- **Interactive Pixel Canvas Background**
  - Theme-aware `<canvas>` pixel wave animation (`PixelAnimation.jsx`) with soft center readability masks, adaptive mobile density, tab visibility pausing, and `prefers-reduced-motion` support.
- **Rafli AI Assistant**
  - Header-integrated Liquid Glass chatbot powered by **`@mastra/core`** + **`@ai-sdk/google`** (`gemini-3.5-flash-lite`) via a Vercel Serverless Function (`/api/chat`) and Vite dev middleware.
  - **Token-saving optimizations**: 0-token instant replies for quick prompt chips, 1-hour in-memory cache for repeated single-turn questions, history trimmed to the last 4 messages, `maxOutputTokens: 220`, per-IP rate limiting (15 req/min), and graceful local fallback if the API key is missing or quota is reached.
- **Bilingual Support (`ID` / `EN`)**
  - Instant Indonesian and English switching across navigation, copy, timeline, projects, certificates, and AI assistant via `LanguageContext`.
- **Interactive Portfolio Sections**
  - **Hero & CV Viewer**: Profile introduction, localized location, and in-page PDF CV modal powered by `react-pdf`.
  - **About Me & Lanyard Badge**: Summary bio with a draggable 3D physics Full-Stack lanyard ID badge.
  - **Journey Timeline**: Education, Experience (with a live pulsing *Saat Ini* badge for the current internship and a LinkedIn-style multi-role modal grouping 3 UBHINUS teaching assistant semesters), and Achievements.
  - **Ecosystem & Tools**: Categorized two-column tech stack grid with subtle monochrome-to-color hover icons.
  - **Certificates**: 3D tilt-and-glare main certificate cards (with lightbox preview) plus a unified Dicoding competency card linking to each credential.
  - **Projects Showcase & Detail Pages**: Clean 2-column **Mobile** and **Web** cards with quick `Website` / `Source` pills and dedicated scroll-animated (`framer-motion`, flicker-free one-shot reveals) detail views.
  - **Contact**: Direct links to Email, LinkedIn, and GitHub.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite 7, Tailwind CSS v4, Framer Motion |
| **UI & Media** | Custom WebGL Shader (Liquid Glass Navbar), HTML5 Canvas (Pixel Animation), `react-pdf` |
| **AI Assistant** | Mastra (`@mastra/core`), Vercel AI SDK Google provider (`@ai-sdk/google`), Gemini (`gemini-3.5-flash-lite`) |
| **Backend / Hosting** | Vercel Serverless Functions (`api/chat.js`), Vite Dev Middleware |

---

## Project Structure

```text
portofolio/
├── api/
│   ├── chat.js                 # Vercel serverless handler (Mastra + Gemini, cache, rate limit)
│   └── portfolioContext.js     # Concise system prompt & bilingual local fallback replies
├── public/
│   └── assets/images/          # Logos, project screenshots, certificates, profile photo, CV PDF
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── LiquidGlassNavbar.jsx
│   │   │   └── PixelAnimation.jsx
│   │   ├── home/               # HeroSection, LanyardBadge
│   │   ├── Header.jsx          # Centered Liquid Glass Navbar, Chatbot, Theme & Language toggles
│   │   ├── HomePage.jsx        # Hero & About Me sections
│   │   ├── JourneySection.jsx  # Timeline & Liquid Glass detail modal (multi-role support)
│   │   ├── EcosystemSection.jsx
│   │   ├── CertificatesSection.jsx
│   │   ├── ProjectsSection.jsx # 2-column Mobile & Web project cards
│   │   ├── ProjectDetail.jsx   # Scroll-animated case study / detail view
│   │   ├── PortfolioChatbot.jsx
│   │   ├── CVModal.jsx
│   │   ├── ContactSection.jsx
│   │   └── Footer.jsx
│   ├── context/                # LanguageContext (ID/EN)
│   ├── data/                   # profile, journey, skills, projects, webProjects, certificates JSON
│   ├── i18n/                   # translations.js (ID/EN)
│   ├── utils/                  # Asset path helpers
│   ├── App.jsx
│   ├── index.css               # Tailwind v4 & Liquid Glass styles
│   └── main.jsx
├── .env.example
├── vite.config.js              # Includes /api/chat dev middleware
└── package.json
```

---

## Getting Started (Local Development)

### Prerequisites
- Node.js 20+ and npm

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/mhmmdraflin/mhmmdrafli.portfolio.git
   cd mhmmdrafli.portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables (optional)**

   Copy `.env.example` to `.env.local` and add your free Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey):
   ```env
   GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key_here
   ```
   > Without an API key, the chatbot automatically runs using its built-in bilingual local fallback. Never commit `.env.local` (it is already ignored via `*.local` in `.gitignore`).

4. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173/](http://localhost:5173/) in your browser. Both the UI and `POST /api/chat` run locally via Vite middleware.

5. **Build for production**
   ```bash
   npm run build
   npm run preview
   ```

---

## Deployment (Vercel)

1. Push this repository to GitHub and import it in [Vercel](https://vercel.com/).
2. Vercel auto-detects **Vite** and deploys `api/chat.js` as a Serverless Function.
3. Add your environment variable in **Project Settings → Environment Variables**:
   - Name: `GOOGLE_GENERATIVE_AI_API_KEY`
   - Value: your Gemini API key
4. Trigger a redeploy so **Rafli AI** responds live in production.

---

## Contact

- **Email:** [muhammadraflinurfathan@gmail.com](mailto:muhammadraflinurfathan@gmail.com)
- **LinkedIn:** [linkedin.com/in/mhmmdraflin](https://www.linkedin.com/in/mhmmdraflin/)
- **GitHub:** [github.com/mhmmdraflin](https://github.com/mhmmdraflin)

---

Built by **Muhammad Rafli Nurfathan, S.Kom.** · Samarinda, Indonesia
