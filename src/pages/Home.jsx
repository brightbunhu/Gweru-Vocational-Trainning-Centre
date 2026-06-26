import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import StatCounter from '../components/StatCounter.jsx'
import CourseCard from '../components/CourseCard.jsx'
import { courses, WHATSAPP_URL } from '../data/courses.js'
import { testimonials } from '../data/testimonials.js'
import { useScrollAnimation } from '../hooks/useScrollAnimation.js'

// ── Why Choose Section Data ─────────────────────────────────────────────────
const reasons = [
  { icon: '🔧', title: 'Practical Training',         desc: 'Hands-on workshops and labs mean you learn by doing, not just theory.' },
  { icon: '🏭', title: 'Industry-Ready Skills',       desc: 'Curriculum designed with employers to ensure graduates are job-ready.' },
  { icon: '💰', title: 'Affordable Fees',             desc: 'World-class vocational education starting from just $80 per term.' },
  { icon: '🎓', title: 'Certified Programmes',        desc: 'Nationally recognised certificates under the Ministry of Youth Empowerment.' },
  { icon: '🚀', title: 'Entrepreneurship Support',   desc: 'Learn to start and run your own business alongside your trade skills.' },
  { icon: '👩‍🏫', title: 'Expert Trainers',           desc: 'Learn from experienced professionals with real-world industry knowledge.' },
]

// ── Gallery preview images ──────────────────────────────────────────────────
const galleryPreviews = [
  { src: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=75', alt: 'Welding workshop' },
  { src: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&q=75', alt: 'ICT computer lab' },
  { src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&q=75', alt: 'Beauty therapy class' },
  { src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=75', alt: 'Catering class' },
  { src: 'https://images.unsplash.com/photo-1558171813-2609e12c4b82?w=400&q=75', alt: 'Dressmaking class' },
  { src: 'https://images.unsplash.com/photo-1546519638405-a9f1e8f8f8c0?w=400&q=75', alt: 'Sports training' },
]

// ── Section wrapper with scroll animation ───────────────────────────────────
function Section({ children, className = '' }) {
  const { ref, isVisible } = useScrollAnimation(0.1)
  return (
    <section
      ref={ref}
      className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
    >
      {children}
    </section>
  )
}

export default function Home() {
  // Show first 3 courses on home page
  const featuredCourses = courses.slice(0, 3)

  return (
    <>
      {/* ════════════════════════════════════ HERO ══ */}
      <div className="relative min-h-screen flex items-center hero-bg overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-20 right-0 w-96 h-96 rounded-full bg-[#F4C300]/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#CE1126]/10 blur-3xl pointer-events-none" />

        <div className="section-container pt-32 pb-20 relative z-10">
          <div className="max-w-3xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full px-4 py-1.5 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#F4C300] animate-pulse" />
              <span className="text-white/90 text-xs font-medium">Ministry of Youth Empowerment, Development & Vocational Training Zimbabwe</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 leading-tight text-shadow-lg"
            >
              Gweru Urban<br />
              <span className="text-[#F4C300]">Vocational Training</span><br />
              Centre
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-white/80 mb-8 max-w-xl leading-relaxed"
            >
              Empowering Youth Through Skills Development — practical, affordable, and nationally certified vocational training in Gweru, Zimbabwe.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Link to="/courses" className="btn-gold text-base px-8 py-3.5">
                📚 View Courses
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-base px-8 py-3.5"
              >
                📱 Apply via WhatsApp
              </a>
            </motion.div>

            {/* Quick facts */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-12 flex flex-wrap gap-6"
            >
              {[
                { v: '6', l: 'Vocational Courses' },
                { v: '3 months', l: 'Per Term' },
                { v: 'From $80', l: 'Per Term' },
                { v: '100%', l: 'Certified' },
              ].map(f => (
                <div key={f.l} className="text-center">
                  <p className="text-2xl font-extrabold text-[#F4C300]">{f.v}</p>
                  <p className="text-white/70 text-xs">{f.l}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* ════════════════════════════════════ STATS ══ */}
      <Section className="bg-white py-16">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatCounter value={6}   suffix=""   label="Vocational Courses"   icon="📚" />
            <StatCounter value={500} suffix="+"  label="Graduates Trained"    icon="🎓" />
            <StatCounter value={12}  suffix=""   label="Expert Trainers"      icon="👩‍🏫" />
            <StatCounter value={85}  suffix="%"  label="Employment Success"   icon="📈" />
          </div>
        </div>
      </Section>

      {/* ════════════════════════════════════ WHY CHOOSE ══ */}
      <Section className="bg-gray-50 py-20">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[#006B3F] font-semibold text-sm uppercase tracking-wider mb-2">Why Gweru VTC?</p>
            <h2 className="section-heading">Skills That Open Doors</h2>
            <div className="w-16 h-1 bg-[#F4C300] rounded-full mx-auto mb-4" />
            <p className="text-gray-600">
              We combine government-backed certification with hands-on practical training to give you every advantage in Zimbabwe's job market.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 group"
              >
                <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-2xl mb-4 group-hover:bg-[#006B3F] transition-colors">
                  <span>{r.icon}</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{r.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{r.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ════════════════════════════════════ FEATURED COURSES ══ */}
      <Section className="bg-white py-20">
        <div className="section-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[#006B3F] font-semibold text-sm uppercase tracking-wider mb-2">Our Programmes</p>
              <h2 className="section-heading">Popular Courses</h2>
              <div className="w-16 h-1 bg-[#F4C300] rounded-full mt-3" />
            </div>
            <Link to="/courses" className="btn-primary text-sm">
              View All 6 Courses →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course, i) => (
              <CourseCard key={course.id} course={course} index={i} />
            ))}
          </div>
        </div>
      </Section>

      {/* ════════════════════════════════════ GALLERY PREVIEW ══ */}
      <Section className="bg-gray-50 py-20">
        <div className="section-container">
          <div className="text-center mb-10">
            <p className="text-[#006B3F] font-semibold text-sm uppercase tracking-wider mb-2">Campus Life</p>
            <h2 className="section-heading">See Gweru VTC in Action</h2>
            <div className="w-16 h-1 bg-[#F4C300] rounded-full mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
            {galleryPreviews.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="relative overflow-hidden rounded-xl aspect-video group"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="gallery-overlay absolute inset-0 bg-[#006B3F]/60 flex items-center justify-center">
                  <span className="text-white font-semibold text-sm text-center px-3">{img.alt}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/gallery" className="btn-primary">View Full Gallery →</Link>
          </div>
        </div>
      </Section>

      {/* ════════════════════════════════════ TESTIMONIALS ══ */}
      <Section className="bg-[#006B3F] py-20">
        <div className="section-container">
          <div className="text-center mb-12">
            <p className="text-[#F4C300] font-semibold text-sm uppercase tracking-wider mb-2">Success Stories</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">What Our Graduates Say</h2>
            <div className="w-16 h-1 bg-[#F4C300] rounded-full mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-6 text-white"
              >
                {/* Stars */}
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <span key={j} className="text-[#F4C300]">★</span>
                  ))}
                </div>
                <p className="text-white/85 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F4C300] flex items-center justify-center text-gray-900 font-bold text-sm flex-shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-white/60 text-xs">{t.course} · {t.year}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ════════════════════════════════════ CTA BANNER ══ */}
      <Section className="bg-[#F4C300] py-16">
        <div className="section-container text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
            Start Your Journey Today
          </h2>
          <p className="text-gray-700 text-lg mb-8 max-w-xl mx-auto">
            Take the first step towards a skilled, self-reliant future. Apply now through WhatsApp — it's fast, free and easy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-base px-8 py-3.5"
            >
              📱 Apply via WhatsApp
            </a>
            <Link to="/courses" className="btn-primary text-base px-8 py-3.5 bg-gray-900 hover:bg-gray-800">
              📚 Explore Courses
            </Link>
          </div>
        </div>
      </Section>
    </>
  )
}
