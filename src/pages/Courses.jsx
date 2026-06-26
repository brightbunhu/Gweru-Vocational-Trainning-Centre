import { useState } from 'react'
import { motion } from 'framer-motion'
import CourseCard from '../components/CourseCard.jsx'
import { courses, WHATSAPP_URL } from '../data/courses.js'

export default function Courses() {
  const [search, setSearch] = useState('')

  const filtered = courses.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.description.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      {/* ── Hero ── */}
      <div className="hero-bg pt-32 pb-16">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl"
          >
            <p className="text-[#F4C300] font-semibold text-sm uppercase tracking-wider mb-2">Our Programmes</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 text-shadow">
              Vocational Courses
            </h1>
            <p className="text-white/80 text-lg mb-6">
              Choose from 6 industry-aligned, nationally certified courses — all 3 months, all affordable.
            </p>
            {/* Search */}
            <div className="relative max-w-sm">
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search courses..."
                className="w-full px-4 py-3 rounded-xl border-0 bg-white/10 backdrop-blur text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#F4C300] pr-10"
              />
              <span className="absolute right-3 top-3 text-white/60">🔍</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Fee Summary Bar ── */}
      <div className="bg-[#F4C300]">
        <div className="section-container py-3 flex flex-wrap gap-4 items-center justify-between">
          <p className="font-bold text-gray-900 text-sm">Course Fees (per term):</p>
          <div className="flex flex-wrap gap-3">
            {courses.map(c => (
              <span key={c.id} className="text-xs bg-white/60 text-gray-800 font-semibold px-2.5 py-1 rounded-full">
                {c.shortTitle}: {c.feeLabel}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Course Grid ── */}
      <section className="bg-gray-50 py-16">
        <div className="section-container">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">🔍</p>
              <p className="text-gray-500 text-lg">No courses match "{search}"</p>
              <button onClick={() => setSearch('')} className="mt-4 btn-primary">Clear Search</button>
            </div>
          ) : (
            <>
              <p className="text-gray-500 text-sm mb-6">{filtered.length} course{filtered.length !== 1 ? 's' : ''} available</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((course, i) => (
                  <CourseCard key={course.id} course={course} index={i} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* ── Application Info ── */}
      <section className="bg-white py-16">
        <div className="section-container">
          <div className="max-w-3xl mx-auto bg-[#006B3F] rounded-3xl p-8 md:p-12 text-center text-white shadow-2xl">
            <div className="text-5xl mb-4">📱</div>
            <h2 className="text-2xl md:text-3xl font-bold mb-3">How to Apply</h2>
            <p className="text-green-100 mb-8 max-w-md mx-auto text-sm leading-relaxed">
              Applying is simple! Just WhatsApp us with your name and the course you're interested in. We'll guide you through the rest.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                { step: '1', text: 'Click "Apply via WhatsApp"' },
                { step: '2', text: 'Tell us your name & chosen course' },
                { step: '3', text: 'We confirm your enrolment details' },
              ].map(s => (
                <div key={s.step} className="bg-white/10 rounded-2xl p-4">
                  <div className="w-8 h-8 rounded-full bg-[#F4C300] text-gray-900 font-bold text-sm flex items-center justify-center mx-auto mb-2">
                    {s.step}
                  </div>
                  <p className="text-green-100 text-xs">{s.text}</p>
                </div>
              ))}
            </div>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-gold text-base px-8 py-3.5">
              📱 Apply Now via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
