# 🎓 SpeakFlow Academy

> **Learn English Smarter, Faster, and with Confidence.**

A world-class EdTech platform for mastering English — built with Next.js 14, TailwindCSS, and Framer Motion.

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env.local
# Fill in your keys (see .env.example for details)

# 3. Run development server
npm run dev

# 4. Open in browser
# http://localhost:3000
```

---

## 📁 Project Structure

```
speakflow-academy/
├── src/
│   ├── app/                        # Next.js App Router pages
│   │   ├── page.tsx                # 🏠 Homepage (all 14 sections)
│   │   ├── layout.tsx              # Root layout + metadata
│   │   ├── globals.css             # Global styles + Tailwind
│   │   ├── dashboard/page.tsx      # 📊 Student Dashboard
│   │   ├── courses/page.tsx        # 📚 Course Catalog
│   │   ├── pricing/page.tsx        # 💳 Pricing Page
│   │   ├── auth/
│   │   │   ├── login/page.tsx      # 🔐 Login
│   │   │   └── register/page.tsx   # ✍️ Multi-step Registration
│   │   └── teacher/[id]/page.tsx   # 👩‍🏫 Teacher Profile
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx          # Sticky nav with dropdown + dark mode
│   │   │   ├── Footer.tsx          # Full footer with newsletter
│   │   │   └── ThemeProvider.tsx   # Dark/light mode wrapper
│   │   │
│   │   └── home/                   # All 14 homepage sections
│   │       ├── HeroSection.tsx         # 🌟 Hero + floating cards + CTAs
│   │       ├── StatsSection.tsx        # 📈 Animated counters
│   │       ├── FeaturesSection.tsx     # ⚡ 12 feature cards
│   │       ├── CourseLevelsSection.tsx # 🎓 Beginner/Intermediate/Advanced
│   │       ├── LiveClassesSection.tsx  # 📡 Live session schedule UI
│   │       ├── AITutorSection.tsx      # 🤖 ARIA chatbot demo
│   │       ├── TestimonialsSection.tsx # ⭐ Testimonial carousel
│   │       ├── PricingSection.tsx      # 💰 4-plan pricing + toggle
│   │       ├── TeachersSection.tsx     # 👩‍🏫 Teacher profiles
│   │       ├── MobileAppSection.tsx    # 📱 App download section
│   │       ├── BlogSection.tsx         # 📝 Blog preview cards
│   │       └── FAQSection.tsx          # ❓ Accordion FAQ
│   │
│   └── lib/
│       ├── utils.ts                # cn(), formatNumber(), formatDate()
│       └── constants.ts            # Site config, plan limits, Stripe IDs
│
├── package.json
├── next.config.js
├── tailwind.config.js              # Custom colors, animations, keyframes
├── tsconfig.json
├── postcss.config.js
└── .env.example
```

---

## 🎨 Design System

### Colors
| Token | Value | Usage |
|-------|-------|-------|
| `primary-600` | `#2563eb` | Buttons, links, focus rings |
| `purple-600` | `#7c3aed` | Gradients, AI section |
| `cyan-400` | `#22d3ee` | Accents, live indicators |

### Key CSS Classes
```css
.gradient-text        /* Blue→Purple→Cyan gradient text */
.glass                /* Glassmorphism card */
.btn-primary          /* Gradient CTA button */
.btn-secondary        /* Outlined button */
.feature-card         /* Hover-lift card with shadow */
.section              /* py-20 + horizontal padding */
.container-custom     /* max-w-7xl mx-auto */
.badge-primary/purple/cyan/green  /* Pill badges */
```

---

## 📄 Pages

| Route | Description |
|-------|-------------|
| `/` | Full homepage — all 14 sections |
| `/dashboard` | Student dashboard with progress, XP, classes |
| `/courses` | Course catalog with filters |
| `/pricing` | 4-plan pricing with monthly/yearly toggle |
| `/auth/login` | Login with Google OAuth |
| `/auth/register` | 3-step onboarding registration |
| `/teacher/[id]` | Teacher profile + booking calendar |

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Styling | TailwindCSS 3.4 |
| Animations | Framer Motion 11 |
| Icons | Lucide React |
| Dark Mode | next-themes |
| Auth | Clerk / Firebase (ready to plug in) |
| Payments | Stripe (keys in `.env.example`) |
| AI Tutor | OpenAI GPT-4o (backend endpoint needed) |
| Database | PostgreSQL via Prisma |
| Deployment | Vercel |

---

## ⚙️ Environment Variables

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
DATABASE_URL=postgresql://...
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
OPENAI_API_KEY=sk-...
RESEND_API_KEY=re_...
```

---

## 🚢 Deploy to Vercel

```bash
npm i -g vercel
vercel --prod
```

Add all environment variables in your Vercel project settings.

---

## 📈 SEO

- Semantic HTML5 throughout
- Metadata API (title, description, OG, Twitter cards)
- Structured keywords: `learn English online`, `IELTS preparation`, `AI English tutor`
- Image optimisation via Next.js `<Image />`
- Lighthouse-optimised font loading (Inter via `next/font/google`)

---

*Built for SpeakFlow Academy · 2026*
