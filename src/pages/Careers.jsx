import { motion } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts'
import { courses, WHATSAPP_URL } from '../data/courses.js'

// Salary chart data derived from course careers
const salaryData = [
  { name: 'Welding',    min: 300, max: 700 },
  { name: 'IT',         min: 250, max: 500 },
  { name: 'Beauty',     min: 200, max: 450 },
  { name: 'Catering',   min: 250, max: 600 },
  { name: 'Sports',     min: 200, max: 500 },
  { name: 'Dressmaking',min: 200, max: 500 },
]

const demandColors = { 'Very High': '#006B3F', 'High': '#4CAF50', 'Medium': '#F4C300' }

const growthPaths = [
  {
    course: 'Welding & Fabrication',
    icon: '🔥',
    path: ['Welding Trainee', 'Qualified Welder', 'Senior Fabricator', 'Workshop Supervisor', 'Workshop Owner'],
  },
  {
    course: 'Information Technology',
    icon: '💻',
    path: ['Data Entry Clerk', 'IT Support Technician', 'Systems Administrator', 'IT Manager', 'Tech Entrepreneur'],
  },
  {
    course: 'Hairdressing & Beauty',
    icon: '💇',
    path: ['Salon Assistant', 'Qualified Hairdresser', 'Senior Stylist', 'Salon Manager', 'Salon Chain Owner'],
  },
  {
    course: 'Catering & Hospitality',
    icon: '🍽️',
    path: ['Kitchen Assistant', 'Chef de Partie', 'Sous Chef', 'Head Chef', 'Catering Business Owner'],
  },
]

export default function Careers() {
  return (
    <>
      {/* ── Hero ── */}
      <div className="hero-bg pt-32 pb-16">
        <div className="section-container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <p className="text-[#F4C300] font-semibold text-sm uppercase tracking-wider mb-2">Career Pathways</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 text-shadow">Career Opportunities</h1>
            <p className="text-white/80 text-lg">
              Discover the exciting career paths and earning potential that open up after completing a Gweru VTC course.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── Careers by Course ── */}
      <section className="bg-gray-50 py-20">
        <div className="section-container">
          <div className="text-center mb-12">
            <p className="text-[#006B3F] font-semibold text-sm uppercase tracking-wider mb-2">By Course</p>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Career Opportunities by Programme</h2>
            <div className="w-12 h-1 bg-[#F4C300] rounded-full mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses.map((course, i) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="p-5 border-b border-gray-100 flex items-center gap-3" style={{ borderLeftColor: course.color, borderLeftWidth: 4 }}>
                  <span className="text-2xl">{course.icon}</span>
                  <div>
                    <h3 className="font-bold text-gray-900">{course.title}</h3>
                    <p className="text-xs text-gray-500">{course.duration} · {course.feeLabel}</p>
                  </div>
                </div>
                <div className="p-5 space-y-3">
                  {course.careers.map(career => (
                    <div key={career.title} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: course.color }} />
                        <span className="font-medium text-gray-800 text-sm">{career.title}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[#006B3F]">{career.salary}</span>
                        <span
                          className="text-xs px-2 py-0.5 rounded-full font-medium"
                          style={{
                            background: demandColors[career.demand] + '20',
                            color: demandColors[career.demand],
                          }}
                        >
                          {career.demand}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-5 pb-5">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#25D366] font-semibold hover:underline flex items-center gap-1"
                  >
                    📱 Apply for {course.shortTitle} →
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Salary Chart ── */}
      <section className="bg-white py-20">
        <div className="section-container">
          <div className="text-center mb-12">
            <p className="text-[#006B3F] font-semibold text-sm uppercase tracking-wider mb-2">Earning Potential</p>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Salary Ranges by Course (USD/month)</h2>
            <div className="w-12 h-1 bg-[#F4C300] rounded-full mx-auto mb-4" />
            <p className="text-gray-500 text-sm">Indicative salary ranges for Zimbabwe market, 2024.</p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salaryData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} unit="$" />
                <Tooltip
                  formatter={(val, name) => [`$${val}`, name === 'min' ? 'Min Salary' : 'Max Salary']}
                  contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb' }}
                />
                <Bar dataKey="min" name="Min" radius={[4, 4, 0, 0]}>
                  {salaryData.map((_, i) => <Cell key={i} fill="#e8f5e9" />)}
                </Bar>
                <Bar dataKey="max" name="Max" radius={[4, 4, 0, 0]}>
                  {salaryData.map((_, i) => <Cell key={i} fill="#006B3F" />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-4">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="w-3 h-3 rounded-sm bg-[#e8f5e9] border border-gray-200 inline-block" /> Min Salary
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="w-3 h-3 rounded-sm bg-[#006B3F] inline-block" /> Max Salary
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Career Growth Paths ── */}
      <section className="bg-gray-50 py-20">
        <div className="section-container">
          <div className="text-center mb-12">
            <p className="text-[#006B3F] font-semibold text-sm uppercase tracking-wider mb-2">Career Progression</p>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Career Growth Path</h2>
            <div className="w-12 h-1 bg-[#F4C300] rounded-full mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {growthPaths.map((gp, i) => (
              <motion.div
                key={gp.course}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-2xl">{gp.icon}</span>
                  <h3 className="font-bold text-gray-900">{gp.course}</h3>
                </div>
                <div className="flex items-center gap-0">
                  {gp.path.map((step, j) => (
                    <div key={step} className="flex items-center flex-1">
                      <div className="flex flex-col items-center text-center flex-1">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow"
                          style={{ background: j === gp.path.length - 1 ? '#F4C300' : '#006B3F', color: j === gp.path.length - 1 ? '#1a1a1a' : 'white' }}
                        >
                          {j + 1}
                        </div>
                        <p className="text-xs text-gray-600 mt-1 leading-tight px-1">{step}</p>
                      </div>
                      {j < gp.path.length - 1 && (
                        <div className="h-0.5 bg-gray-200 flex-shrink-0 w-3" />
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[#006B3F] py-16">
        <div className="section-container text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Start Your Career Journey at Gweru VTC</h2>
          <p className="text-green-100 mb-8 max-w-lg mx-auto">
            Your career starts with the right skills. Enrol in a Gweru VTC course today.
          </p>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-gold text-base px-8 py-3.5">
            📱 Apply via WhatsApp
          </a>
        </div>
      </section>
    </>
  )
}
