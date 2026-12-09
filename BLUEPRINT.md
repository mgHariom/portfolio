# SEC.LAB — Personal Cybersecurity Portfolio Blueprint

> **System Prompt / Workflow Directive for AI Coding Agent (Antigravity):**  
> Act as a senior technical mentor, UI/UX designer, and software architect. Build this project **incrementally milestone-by-milestone** (do not dump the entire codebase at once). Explain architectural choices, maintain strict TypeScript type safety and security hygiene, and match the visual specifications of the **SEC.LAB** dual-theme glassmorphism mockups.

---

## 1. Project Overview & Strategic Positioning

* **Persona:** 2nd-Year Cybersecurity Student, Software Developer, and Technology Enthusiast.
* **Primary Audience:** Internship recruiters, security & software engineers, and technical collaborators.
* **Strategic Positioning ("Builder & Explorer"):** Prioritizes verifiable proof-of-work (custom security tools built, home labs engineered, technical protocol primers) over static coursework lists—balancing offensive curiosity with defensive engineering.
* **Primary Conversion Goal:** Secure **Summer 2027 Cybersecurity / Security Engineering Internships** via immediate project credibility, clear resume access, and frictionless contact.
* **CMS-First Dynamic Copy:** Key hero copy—including the status pill (`OPEN TO SUMMER 2027 INTERNSHIPS`), the main headline (`2nd-Year Cybersecurity Student. Building Secure Systems & Defense Tools.`), the subheadline, and the Resume PDF—must be editable directly in **Sanity Studio** (`siteSettings` singleton) with hardcoded fallback strings so the UI never breaks if CMS fields are empty.

---

## 2. Visual Direction & Design System (`SEC.LAB`)

### Aesthetic Philosophy
* **Low-Density, Product-Grade Glassmorphism:** Inspired by the approachable, workshop-like clarity of `dilum.dev`.
* **Anti-Cliché Rule:** Strictly avoid generic "hacker" tropes (no Matrix binary rain, skulls, hooded figures, or chaotic neon clutter). Use refined isometric network/protocol visuals, numbered modules (`01 / 02 / 03`), and soft atmospheric mesh glows.

### Dual-Theme Color Tokens
Implement via CSS custom properties on `:root` (Frosted Alabaster Light Mode) and `[data-theme="dark"]` (Obsidian Glass Dark Mode) mapped into Tailwind CSS so theme switching is instant and flicker-free.

| Token | Obsidian Glass (`[data-theme="dark"]` — Default) | Frosted Alabaster (`:root` Light Mode) | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#09090B` | `#F8FAFC` | Viewport background canvas |
| `--surface-glass` | `rgba(18, 18, 24, 0.65)` | `rgba(255, 255, 255, 0.72)` | Cards, Floating Navbar, Slide-over Drawer (`backdrop-filter: blur(16px)`) |
| `--surface-glass-hover` | `rgba(28, 28, 38, 0.78)` | `rgba(255, 255, 255, 0.90)` | Interactive card hover elevation |
| `--border-luminous` | `rgba(255, 255, 255, 0.08)` | `rgba(15, 23, 42, 0.08)` | `1px` hairline card & navbar borders |
| `--border-specular` | `rgba(255, 255, 255, 0.12)` | `rgba(255, 255, 255, 0.85)` | Top-edge inset highlight (`inset 0 1px 0 0`) |
| `--text-primary` | `#F4F4F5` | `#0F172A` | Headlines, card titles, primary labels |
| `--text-secondary` | `#A1A1AA` | `#475569` | Body paragraphs, project summaries |
| `--text-muted` | `#71717A` | `#64748B` | Module indices (`01 /`), inactive nav links |
| `--accent-emerald` | `#10B981` | `#10B981` | Primary CTA fill (`View Projects`), live status dots |
| `--accent-emerald-text` | `#34D399` | `#059669` | Status pill uppercase text (`OPEN TO SUMMER 2027 INTERNSHIPS`) |
| `--glow-mesh-1` | `rgba(16, 185, 129, 0.16)` | `rgba(16, 185, 129, 0.18)` | Ambient emerald radial mesh gradient |
| `--glow-mesh-2` | `rgba(6, 182, 212, 0.12)` | `rgba(14, 165, 233, 0.16)` | Ambient sky/cyan radial mesh gradient |

### Typography, Spacing & Component Rules
* **Headings & UI Font:** `Plus Jakarta Sans` or `Inter` (`font-weight: 700`, `letter-spacing: -0.03em`, tight line-height `1.1` on hero display heading).
* **Brand Wordmark Font:** Geometric bold mono/display (`SEC.LAB`).
* **Monospace Accent Font:** `JetBrains Mono` (used for `01 / 02 / 03` module indices, `OPEN TO SUMMER 2027 INTERNSHIPS` status pill, and compact tech stack pills).
* **Button & Pill Rules:**
  * **Primary CTA (`View Projects`):** Solid emerald pill (`rounded-full`, `#10B981` background, dark `#09090B` crisp bold label).
  * **Secondary CTA (`Resume` & Navbar `Contact Me`):** Translucent glass pill (`rounded-full`, `1px` border, transparent/glass fill).
  * **Cards & Isometric Diagram Container:** `16px` (`rounded-2xl`) frosted glass panels with soft ambient drop shadows.
* **Motion Guidelines:** Restrained, purposeful Framer Motion transitions (`cubic-bezier(0.22, 1, 0.36, 1)`), respecting `prefers-reduced-motion`.

---

## 3. Information Architecture & Core Sections

1. **Floating Glass Navbar (`FloatingNavbar.tsx`)**
   * **Left:** Brand wordmark (`SEC.LAB`).
   * **Center:** Numbered anchor links — `01. Projects`, `02. Security Lab`, `03. Skills`, `04. About`.
   * **Right:** Sun/Moon theme switcher + `Contact Me` glass pill CTA (opens Contact Modal).
2. **Hero Section (`HeroSection.tsx`)**
   * **Left Column (CMS-Driven via `siteSettings`):**
     * **Live Status Pill:** Glowing emerald dot + uppercase mono label (`OPEN TO SUMMER 2027 INTERNSHIPS`).
     * **Main Headline (`heroHeadline`):** Default fallback: `"2nd-Year Cybersecurity Student. Building Secure Systems & Defense Tools."`
     * **Subheadline (`heroSubheadline`):** Default fallback: `"Explore hands-on defense primers, interactive network simulations, and zero-trust environments built for the modern web."`
     * **CTAs:** `View Projects` (smooth scroll to `#projects`) and `Resume` (opens Sanity-hosted PDF in new tab with `rel="noopener noreferrer"`).
   * **Right Column (Visual Focal Point):**
     * Floating frosted-glass card titled **`Network Packet & TLS Handshake`** containing an interactive **Isometric Network Packet & TLS 1.3 Handshake SVG Diagram** (isometric nodes, animated packet flow paths, and handshake emblems with hover/click stage inspection).
3. **Numbered Proof-of-Work & Lab Row (`ProofOfWorkSection.tsx`)**
   * 3-column frosted-glass card grid highlighting anchor builds and interactive primers, each featuring a muted index (`01 /`), bold title, glowing emerald status indicator on the top-right, 2-line summary, and compact pill tags:
     * **`01 / PCAP Traffic Analyzer`** — Tags: `Python`, `Wireshark`
     * **`02 / TLS Handshake Primer`** — Tags: `Go`, `TLS`
     * **`03 / Home SIEM & AD Lab`** — Tags: `Wazuh`, `Home Lab`
   * Clicking any card opens the **Slide-Over Glass Drawer** (`ProjectDetailDrawer.tsx`) with URL query sync (`?project=<slug>`).
4. **Security Lab & Write-Ups (`SecurityLabSection.tsx`)**
   * Scannable list/grid of additional lab experiments, detection rules, and protocol primers managed via Sanity (`category == 'Lab' || category == 'Primer'`).
5. **Technical Skills Matrix (`SkillsSection.tsx`)**
   * Clean categorized glass cards (e.g., *Security Operations & Networking*, *Languages & Systems*, *Infrastructure & Tooling*)—no arbitrary percentage bars.
6. **Academic Journey & Certifications (`AboutTimelineSection.tsx`)**
   * Concise narrative on current cybersecurity focus, relevant coursework highlights, and active certifications/milestones.
7. **Slide-Over Project & Primer Drawer (`ProjectDetailDrawer.tsx`)**
   * Backdrop-blurred overlay + right-anchored frosted glass panel (`max-w-2xl`).
   * Supports `Escape` key closing, focus trapping, URL query state (`?project=...`), GitHub/Live links, Portable Text rich write-ups, syntax-highlighted code blocks, and embedded interactive widgets (e.g., interactive TLS 1.3 handshake step-through).
8. **Contact Modal (`ContactModal.tsx`)**
   * Triggered from Navbar or Footer; clean glass modal with client-side validation, honeypot field + Cloudflare Turnstile spam protection, and Web3Forms/Formspree submission.

---

## 4. Technology Stack & Monorepo Architecture

### Stack Summary
* **Frontend (`/web`):** React 19 + Vite + TypeScript + Tailwind CSS + Framer Motion + `lucide-react`
* **CMS (`/studio`):** Sanity Studio v3/v4 + `@sanity/client` + `@portabletext/react` + Sanity TypeGen
* **Contact Delivery:** Serverless form endpoint (Web3Forms or Formspree) + Cloudflare Turnstile
* **Hosting & CI/CD:** Vercel or Cloudflare Pages (for `/web`) + Sanity Hosted Studio (`*.sanity.studio`)

### Monorepo Directory Structure
```text
sec-lab-portfolio/
├── studio/                         # Sanity Studio CMS
│   ├── schemaTypes/
│   │   ├── index.ts
│   │   ├── project.ts              # Builds, Primers, Home Labs
│   │   ├── skillGroup.ts           # Categorized technical skills
│   │   ├── timelineItem.ts         # Education, Certifications, Experience
│   │   └── siteSettings.ts         # Singleton: Hero headline, subheadline, status pill, Resume PDF, Socials
│   ├── sanity.config.ts
│   └── package.json
│
├── web/                            # Vite + React + TypeScript Frontend
│   ├── public/
│   │   └── _headers                # Security headers (CSP, X-Frame-Options, Referrer-Policy)
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/             # FloatingNavbar.tsx, AmbientMesh.tsx, Footer.tsx
│   │   │   ├── hero/               # HeroSection.tsx, IsometricTlsDiagram.tsx
│   │   │   ├── sections/           # ProofOfWorkSection.tsx, SecurityLabSection.tsx, SkillsSection.tsx, AboutTimelineSection.tsx
│   │   │   ├── drawer/             # ProjectDetailDrawer.tsx, PortableTextRenderer.tsx, TlsInteractivePrimer.tsx
│   │   │   └── contact/            # ContactModal.tsx
│   │   ├── hooks/
│   │   │   ├── useTheme.ts         # Persistent Obsidian/Alabaster theme state
│   │   │   └── useProjectDrawer.ts # URL query param (?project=) synchronization
│   │   ├── lib/
│   │   │   ├── sanity.client.ts    # Read-only CDN client (zero exposed tokens)
│   │   │   ├── sanity.queries.ts   # Strongly-typed GROQ queries
│   │   │   └── sanity.types.ts     # Generated via Sanity TypeGen
│   │   ├── styles/
│   │   │   └── tokens.css          # Dual-theme CSS custom properties & glass utilities
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   └── package.json
│
└── README.md                       # Architecture & deployment documentation


5\. Sanity CMS Content Schemas
------------------------------

### 1\. siteSettings (Singleton Document — Controls Hero & Global Metadata)

Configure Sanity Studio desk structure so siteSettings opens directly as a single document (preventing duplicate creation).

*   brandName (string) — Default: "SEC.LAB".
    
*   availabilityText (string) — Default: "OPEN TO SUMMER 2027 INTERNSHIPS".
    
*   isAvailable (boolean) — Controls the glowing green status indicator dot.
    
*   heroHeadline (string, required) — Editable main hero tagline. Initial value: "2nd-Year Cybersecurity Student. Building Secure Systems & Defense Tools."
    
*   heroSubheadline (text, rows: 3) — Editable supporting paragraph below the headline. Initial value: "Explore hands-on defense primers, interactive network simulations, and zero-trust environments built for the modern web."
    
*   primaryCtaLabel (string) — Default: "View Projects".
    
*   secondaryCtaLabel (string) — Default: "Resume".
    
*   resumePdf (file, options: { accept: '.pdf' }) — Direct PDF upload for the Resume button.
    
*   githubUrl (url), linkedinUrl (url), email (string).
    

### 2\. project (Document — Builds, Primers & Home Labs)

*   orderRank (string, e.g., "01", "02", "03") — Display index number.
    
*   title (string, required) — e.g., "PCAP Traffic Analyzer".
    
*   slug (slug, required, source: title).
    
*   category (string, options: 'Build' | 'Primer' | 'Lab').
    
*   status (string, options: 'Active' | 'Completed' | 'In Progress') — Controls card status indicator dot.
    
*   featured (boolean) — Determines inclusion in the top 01 / 02 / 03 Proof-of-Work row.
    
*   summary (text, max 180 chars) — Concise 2-line card description.
    
*   techStack (array of string) — e.g., \["Python", "Wireshark"\].
    
*   interactiveWidget (string, options: 'none' | 'tls-handshake') — Optional interactive embed inside the slide-over drawer.
    
*   repoUrl (url) & liveUrl (url).
    
*   writeup (array of block + code + image) — Rich Portable Text deep dive for the drawer.
    

### 3\. skillGroup (Document)

*   order (number)
    
*   category (string) — e.g., "Network & Defensive Security".
    
*   skills (array of objects: { name: string, tag?: string }).
    

### 4\. timelineItem (Document)

*   order (number)
    
*   type (string, options: 'Education' | 'Certification' | 'Experience').
    
*   title (string) — Degree, certification name, or role.
    
*   organization (string) — University, issuer, or organization.
    
*   period (string) — e.g., "2025 – Present".
    
*   highlights (array of string).
    

6\. Cybersecurity & Engineering Standards
-----------------------------------------

The portfolio implementation itself must demonstrate defensive engineering practices:

1.  **Zero-Token Public Client:** Configure Sanity's production dataset as public read-only for published documents. Initialize @sanity/client with useCdn: true and **no API token** so zero credentials exist in the client bundle. Restrict Sanity CORS origins strictly to http://localhost:5173 and the production domain.
    
2.  **XSS Prevention:** Render CMS rich text exclusively via @portabletext/react with custom React components—never dangerouslySetInnerHTML.
    
3.  **External Link Hygiene:** All external links (GitHub, LinkedIn, Resume PDF, live demos) must enforce target="\_blank" rel="noopener noreferrer".
    
4.  **Contact Form Abuse Prevention:** Validate and sanitize inputs client-side (length caps, strict email regex), include a hidden honeypot field, and integrate Cloudflare Turnstile before dispatching to Web3Forms/Formspree.
    
5.  **HTTP Security Headers (\_headers / vercel.json):**
    
    *   Content-Security-Policy: Restrict default-src 'self', allow connect-src 'self' https://\*.api.sanity.io https://\*.apicdn.sanity.io https://api.web3forms.com, img-src 'self' data: https://cdn.sanity.io, font-src 'self' https://fonts.gstatic.com, and frame-ancestors 'none'.
        
    *   X-Content-Type-Options: nosniff
        
    *   Referrer-Policy: strict-origin-when-cross-origin
        
    *   Permissions-Policy: camera=(), microphone=(), geolocation=()
        

7\. Incremental Development Milestones
--------------------------------------

Execute **one milestone at a time**, verifying each step before advancing:

*   **Milestone 1 — Monorepo & Sanity Schemas:** Initialize /studio and /web; create siteSettings (singleton with heroHeadline & heroSubheadline), project, skillGroup, and timelineItem schemas; seed initial content (01 PCAP, 02 TLS, 03 Home SIEM & AD Lab); run Sanity TypeGen to generate sanity.types.ts.
    
*   **Milestone 2 — SEC.LAB Design System & Theme Engine:** Implement tokens.css matching the Obsidian Glass (#09090B) and Frosted Alabaster (#F8FAFC) color palettes, useTheme hook with OS preference + localStorage sync, and the radial emerald/cyan AmbientMesh background.
    
*   **Milestone 3 — Floating Navbar & Hero + Isometric Visual:** Build FloatingNavbar (SEC.LAB, 01. Projects–04. About, theme toggle, Contact Me pill) and HeroSection pulling availabilityText, heroHeadline, heroSubheadline, and resumePdf from Sanity, paired with the interactive isometric Network Packet & TLS Handshake SVG card.
    
*   **Milestone 4 — Proof-of-Work Row (01 / 02 / 03) & Core Sections:** Connect GROQ queries with loading skeletons and fallback handling to render the 3-column Proof-of-Work row, Security Lab section, Skills matrix, and Timeline.
    
*   **Milestone 5 — Slide-Over Project Drawer & Interactive Primer:** Build ProjectDetailDrawer with backdrop blur, Escape/focus-trap accessibility, URL query sync (?project=), @portabletext/react rendering, and an interactive TLS 1.3 handshake step-through widget.
    
*   **Milestone 6 — Contact Modal & Security Hardening:** Build ContactModal with validation + Turnstile/honeypot protection, audit external links, and configure strict CSP and security headers.
    
*   **Milestone 7 — Lighthouse Audit, Documentation & Deployment:** Verify 95+ Lighthouse scores (Performance, Accessibility, Best Practices, SEO), write architecture README.md, deploy Sanity Studio (\*.sanity.studio), and deploy /web to Vercel or Cloudflare Pages.