import { Link } from 'react-router-dom'
import { WHATSAPP_URL } from '../data/courses.js'

const quickLinks = [
  { label: 'Home',    to: '/'       },
  { label: 'About',   to: '/about'  },
  { label: 'Courses', to: '/courses'},
  { label: 'Careers', to: '/careers'},
  { label: 'Gallery', to: '/gallery'},
  { label: 'FAQ',     to: '/faq'    },
  { label: 'Contact', to: '/contact'},
]

const courseLinks = [
  'Welding & Fabrication',
  'Hairdressing & Beauty',
  'Information Technology',
  'Catering & Hospitality',
  'Sports & Recreation',
  'Dressmaking & Textiles',
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* ── CTA Banner ── */}
      <div className="bg-gradient-to-r from-[#006B3F] via-[#004d2d] to-[#006B3F]">
        <div className="section-container py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white mb-1">Ready to Start Your Journey?</h3>
            <p className="text-green-100">Join hundreds of graduates who transformed their lives at Gweru VTC.</p>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap bg-[#F4C300] text-gray-900 font-bold px-8 py-3 rounded-lg hover:bg-[#c9a000] transition-all shadow-lg text-sm"
          >
            📱 Apply via WhatsApp
          </a>
        </div>
      </div>

      {/* ── Main Footer ── */}
      <div className="section-container py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#006B3F] border-2 border-[#F4C300] flex items-center justify-center text-white font-bold text-sm">
                VTC
              </div>
              <div>
                <p className="font-bold text-white text-sm">Gweru Urban VTC</p>
                <p className="text-xs text-gray-500">Midlands Province, Zimbabwe</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Empowering youth through practical skills development under the Ministry of Youth Empowerment, 
              Development and Vocational Training Zimbabwe.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {[
                { icon: '📘', label: 'Facebook', href: '#' },
                { icon: '🐦', label: 'Twitter',  href: '#' },
                { icon: '📸', label: 'Instagram', href: '#' },
                { icon: '▶️', label: 'YouTube',   href: '#' },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 bg-gray-800 hover:bg-[#006B3F] rounded-lg flex items-center justify-center text-base transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map(link => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-gray-400 hover:text-[#F4C300] transition-colors flex items-center gap-2"
                  >
                    <span className="text-[#006B3F]">›</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Our Courses</h4>
            <ul className="space-y-2">
              {courseLinks.map(c => (
                <li key={c}>
                  <Link
                    to="/courses"
                    className="text-sm text-gray-400 hover:text-[#F4C300] transition-colors flex items-center gap-2"
                  >
                    <span className="text-[#006B3F]">›</span> {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <span className="text-[#F4C300] mt-0.5">📍</span>
                <span>Gweru Urban VTC, Gweru, Midlands Province, Zimbabwe</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#F4C300]">📞</span>
                <a href="tel:+263771843456" className="hover:text-[#F4C300] transition-colors">+263 771 843 456</a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#F4C300]">✉️</span>
                <a href="mailto:gweruvtc@gmail.com" className="hover:text-[#F4C300] transition-colors">gweruvtc@gmail.com</a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#F4C300]">⏰</span>
                <span>Mon – Fri: 8:00 AM – 5:00 PM</span>
              </li>
            </ul>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 bg-[#25D366] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#1da851] transition-all"
            >
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-gray-800">
        <div className="section-container py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {year} Gweru Urban Vocational Training Centre. All rights reserved.</p>
          <p>
            Developed by{' '}
            <a
              href="https://bunhu.biznest.co.zw"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F4C300] hover:underline font-medium"
            >
              Bright Bunhu
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
