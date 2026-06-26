import { motion } from 'framer-motion'
import { getCourseWhatsAppUrl } from '../data/courses.js'

export default function CourseCard({ course, index = 0 }) {
  const waUrl = getCourseWhatsAppUrl(course.title)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="course-card flex flex-col group"
    >
      {/* ── Image ── */}
      <div className="relative overflow-hidden h-48">
        <img
          src={course.image}
          alt={course.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            // Fallback coloured placeholder if image fails
            e.target.style.display = 'none'
            e.target.parentElement.style.background = course.color
          }}
        />
        {/* Fee badge */}
        <div className="absolute top-3 right-3 bg-[#F4C300] text-gray-900 text-xs font-bold px-2.5 py-1 rounded-full shadow">
          {course.feeLabel}
        </div>
        {/* Emoji icon overlay */}
        <div className="absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-white/90 backdrop-blur flex items-center justify-center text-xl shadow">
          {course.icon}
        </div>
      </div>

      {/* ── Content ── */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-gray-900 text-lg mb-1 leading-snug">{course.title}</h3>

        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs bg-green-50 text-[#006B3F] font-semibold px-2.5 py-1 rounded-full border border-green-100">
            ⏱ {course.duration}
          </span>
        </div>

        <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">{course.description}</p>

        {/* Skills */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Skills You'll Gain</p>
          <div className="flex flex-wrap gap-1.5">
            {course.skills.map(skill => (
              <span
                key={skill}
                className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Careers */}
        <div className="mb-5 border-t border-gray-100 pt-4">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Career Opportunities</p>
          <ul className="space-y-1.5">
            {course.careers.map(career => (
              <li key={career.title} className="flex items-center justify-between text-sm">
                <span className="text-gray-700 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#006B3F] inline-block" />
                  {career.title}
                </span>
                <span className="text-[#006B3F] font-medium text-xs">{career.salary}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Apply button */}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp justify-center text-sm w-full"
        >
          📱 Apply via WhatsApp
        </a>
      </div>
    </motion.div>
  )
}
