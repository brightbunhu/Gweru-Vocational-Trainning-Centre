# Gweru Urban Vocational Training Centre — Official Website

Official website for **Gweru Urban Vocational Training Centre (Gweru VTC)**, Zimbabwe — under the Ministry of Youth Empowerment, Development and Vocational Training.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

---

## 📁 Project Structure

```
gweru-vtc/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        ← Sticky responsive navigation
│   │   ├── Footer.jsx        ← Footer with links & contact
│   │   ├── CourseCard.jsx    ← Reusable course card component
│   │   ├── StatCounter.jsx   ← Animated scroll counter
│   │   └── Chatbot.jsx       ← Floating keyword chatbot
│   ├── pages/
│   │   ├── Home.jsx          ← Hero, stats, why choose, courses, gallery, testimonials
│   │   ├── About.jsx         ← History, mission, values, facilities, leadership
│   │   ├── Courses.jsx       ← All 6 courses with search
│   │   ├── Careers.jsx       ← Career paths, salary chart, growth paths
│   │   ├── Gallery.jsx       ← Photo gallery with lightbox & categories
│   │   ├── FAQ.jsx           ← Accordion FAQ
│   │   ├── Contact.jsx       ← Form, map embed, contact info
│   │   └── NotFound.jsx      ← 404 page
│   ├── data/
│   │   ├── courses.js        ← All course data & WhatsApp URL builder
│   │   ├── chatbot.js        ← Chatbot knowledge base & engine
│   │   ├── testimonials.js   ← Graduate testimonials
│   │   └── faq.js            ← FAQ data
│   ├── hooks/
│   │   └── useScrollAnimation.js ← Scroll-triggered animations & counter
│   ├── layouts/
│   │   └── MainLayout.jsx    ← Wraps pages with Navbar, Footer & Chatbot
│   ├── App.jsx               ← Router setup with lazy loading
│   ├── main.jsx              ← React entry point
│   └── index.css             ← Global styles & Tailwind
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## 🎨 Design System

| Token        | Value     | Usage                      |
|--------------|-----------|----------------------------|
| Green        | `#006B3F` | Primary, buttons, headings |
| Gold         | `#F4C300` | Accents, CTAs, highlights  |
| Red          | `#CE1126` | Alerts, badges             |
| Black        | `#000000` | Text                       |
| White        | `#FFFFFF` | Backgrounds                |

---

## 📱 Features

- ✅ **7 Pages** — Home, About, Courses, Careers, Gallery, FAQ, Contact
- ✅ **6 Vocational Courses** — with fees, careers, skills
- ✅ **WhatsApp Integration** — direct application links on every course
- ✅ **Floating Chatbot** — keyword-based, trained on Gweru VTC data
- ✅ **Gallery with Lightbox** — categorised photos with navigation
- ✅ **Salary Chart** — Recharts bar chart of earning potential
- ✅ **Animated Stats** — scroll-triggered counter animations
- ✅ **Accordion FAQ** — 10 questions with smooth animations
- ✅ **Contact Form** — with Google Maps embed
- ✅ **SEO** — meta tags, Open Graph, structured data, robots.txt, sitemap.xml
- ✅ **Mobile-First** — responsive across all screen sizes
- ✅ **Code Splitting** — lazy-loaded pages for fast performance
- ✅ **Framer Motion** — smooth page and scroll animations

---

## 📞 Contact

**Gweru Urban Vocational Training Centre**  
Gweru, Midlands Province, Zimbabwe

- 📞 +263 771 843 456  
- ✉️ gweruvtc@gmail.com  
- ⏰ Mon–Fri: 8:00 AM – 5:00 PM

---

## 👨‍💻 Developer

Developed by **Bright Bunhu**  
🌐 [https://bunhu.biznest.co.zw](https://bunhu.biznest.co.zw)

---

## 🛠️ Tech Stack

| Tech           | Version  |
|----------------|----------|
| React          | 18.x     |
| Vite           | 5.x      |
| Tailwind CSS   | 3.x      |
| Framer Motion  | 11.x     |
| React Router   | 6.x      |
| Recharts       | 2.x      |
| React Icons    | 5.x      |
