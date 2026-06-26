import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation.js'
import { WHATSAPP_URL } from '../data/courses.js'

const values = [
  { icon: '🎯', title: 'Excellence',      desc: 'We uphold the highest standards in vocational training and learner outcomes.' },
  { icon: '🤝', title: 'Integrity',       desc: 'Honest, transparent and ethical conduct in everything we do.' },
  { icon: '🌱', title: 'Empowerment',     desc: 'Equipping youth with skills to be self-reliant and community contributors.' },
  { icon: '🔬', title: 'Innovation',      desc: 'Embracing modern methods and technologies in skills training.' },
  { icon: '🌍', title: 'Inclusivity',     desc: 'Open to all youth regardless of background, gender or ability.' },
  { icon: '🏆', title: 'Accountability',  desc: 'Taking full responsibility for learner success and institutional performance.' },
]

const facilities = [
  { icon: '🔧', title: 'Welding Workshop',       desc: 'Fully equipped welding workshop with arc, MIG, and TIG welding stations for practical hands-on training.' },
  { icon: '💻', title: 'ICT Computer Lab',        desc: 'Modern computer laboratory with internet connectivity and the latest software for IT training.' },
  { icon: '💇', title: 'Beauty Therapy Salon',   desc: 'Professional salon setup with hairdressing stations, beauty equipment, and industry-grade products.' },
  { icon: '🍽️', title: 'Catering Kitchen',      desc: 'Commercial-grade kitchen equipped for culinary arts and hospitality training.' },
  { icon: '🧵', title: 'Dressmaking Studio',     desc: 'Dressmaking studio with industrial and domestic sewing machines and pattern-drafting tables.' },
  { icon: '⚽', title: 'Sports Grounds',          desc: 'Outdoor sports facilities for physical training and recreation coaching practice.' },
]

const leadership = [
  { name: 'Mr T. Mhuriro',      role: 'Centre Manager',             initials: 'TM' },
  { name: 'Ms R. Chikwanda',    role: 'Head of Training',           initials: 'RC' },
  { name: 'Mr S. Moyo',         role: 'Welding & Fabrication',      initials: 'SM' },
  { name: 'Ms P. Dube',         role: 'Beauty Therapy Instructor',  initials: 'PD' },
  { name: 'Mr F. Mutasa',       role: 'IT Instructor',              initials: 'FM' },
  { name: 'Ms N. Ncube',        role: 'Catering Instructor',        initials: 'NN' },
]

export default function About() {
  return (
    <>
      {/* ── Hero ── */}
      <div className="hero-bg pt-32 pb-20">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="text-[#F4C300] font-semibold text-sm uppercase tracking-wider mb-3">About Us</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 text-shadow">
              About Gweru Urban VTC
            </h1>
            <p className="text-white/80 text-lg leading-relaxed">
              Empowering Zimbabwe's youth with practical vocational skills since our establishment under the Ministry of Youth Empowerment, Development and Vocational Training.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── History & Mission ── */}
      <section className="bg-white py-20">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-[#006B3F] font-semibold text-sm uppercase tracking-wider mb-2">Our Story</p>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">History of Gweru VTC</h2>
              <div className="w-12 h-1 bg-[#F4C300] rounded-full mb-5" />
              <p className="text-gray-600 leading-relaxed mb-4">
                Gweru Urban Vocational Training Centre was established by the Ministry of Youth Empowerment, Development and Vocational Training Zimbabwe to address youth unemployment and skills gaps in the Midlands Province and across Zimbabwe.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Located in Gweru, the capital of the Midlands Province, the Centre has grown to become a leading vocational training institution, offering a range of practical, affordable, and nationally certified programmes.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We have trained hundreds of graduates who are now contributing meaningfully to Zimbabwe's economy — as employees, entrepreneurs, and community leaders.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-5"
            >
              {/* Mission */}
              <div className="bg-[#006B3F] text-white p-6 rounded-2xl shadow-lg">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">🎯</span>
                  <h3 className="text-lg font-bold">Our Mission</h3>
                </div>
                <p className="text-green-100 text-sm leading-relaxed">
                  To provide high-quality, affordable vocational training that equips Zimbabwe's youth with practical skills, entrepreneurship knowledge, and nationally recognised qualifications for meaningful employment and self-reliance.
                </p>
              </div>

              {/* Vision */}
              <div className="bg-[#F4C300] text-gray-900 p-6 rounded-2xl shadow-lg">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">🌟</span>
                  <h3 className="text-lg font-bold">Our Vision</h3>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  To be the leading vocational training centre in Zimbabwe, producing skilled, innovative, and entrepreneurial graduates who drive national economic development and uphold Zimbabwean values.
                </p>
              </div>

              {/* Stats strip */}
              <div className="bg-gray-50 rounded-2xl p-5 grid grid-cols-3 gap-4 text-center border border-gray-100">
                {[
                  { v: '6', l: 'Courses' },
                  { v: '500+', l: 'Graduates' },
                  { v: '85%', l: 'Employed' },
                ].map(s => (
                  <div key={s.l}>
                    <p className="text-2xl font-extrabold text-[#006B3F]">{s.v}</p>
                    <p className="text-xs text-gray-500">{s.l}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Core Values ── */}
      <section className="bg-gray-50 py-20">
        <div className="section-container">
          <div className="text-center mb-12">
            <p className="text-[#006B3F] font-semibold text-sm uppercase tracking-wider mb-2">What We Stand For</p>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Our Core Values</h2>
            <div className="w-12 h-1 bg-[#F4C300] rounded-full mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="text-3xl mb-3">{v.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Facilities ── */}
      <section className="bg-white py-20">
        <div className="section-container">
          <div className="text-center mb-12">
            <p className="text-[#006B3F] font-semibold text-sm uppercase tracking-wider mb-2">Training Environment</p>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Our Facilities</h2>
            <div className="w-12 h-1 bg-[#F4C300] rounded-full mx-auto mb-4" />
            <p className="text-gray-600 max-w-xl mx-auto text-sm">
              Modern, well-equipped workshops and labs designed to give students real-world training experience.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100 hover:border-[#006B3F]/30 transition-colors"
              >
                <div className="text-3xl flex-shrink-0">{f.icon}</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1 text-sm">{f.title}</h3>
                  <p className="text-gray-600 text-xs leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Leadership ── */}
      <section className="bg-gray-50 py-20">
        <div className="section-container">
          <div className="text-center mb-12">
            <p className="text-[#006B3F] font-semibold text-sm uppercase tracking-wider mb-2">Our Team</p>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Leadership & Instructors</h2>
            <div className="w-12 h-1 bg-[#F4C300] rounded-full mx-auto" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {leadership.map((l, i) => (
              <motion.div
                key={l.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="text-center bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-16 h-16 rounded-full bg-[#006B3F] flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">
                  {l.initials}
                </div>
                <p className="font-semibold text-gray-900 text-sm">{l.name}</p>
                <p className="text-[#006B3F] text-xs mt-1">{l.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[#006B3F] py-16">
        <div className="section-container text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Ready to Join Gweru VTC?</h2>
          <p className="text-green-100 mb-8 max-w-lg mx-auto">Start your journey today. Apply via WhatsApp or visit us in Gweru.</p>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-gold text-base px-8 py-3.5">
            📱 Apply via WhatsApp
          </a>
        </div>
      </section>
    </>
  )
}
