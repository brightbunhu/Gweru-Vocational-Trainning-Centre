import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { WHATSAPP_URL } from '../data/courses.js'

const navLinks = [
  { label: 'Home',    to: '/'       },
  { label: 'About',   to: '/about'  },
  { label: 'Courses', to: '/courses'},
  { label: 'Careers', to: '/careers'},
  { label: 'Gallery', to: '/gallery'},
  { label: 'FAQ',     to: '/faq'    },
  { label: 'Contact', to: '/contact'},
]

export default function Navbar() {
  const [menuOpen, setMenuOpen]   = useState(false)
  const [scrolled, setScrolled]   = useState(false)
  const location                  = useLocation()

  // Close menu on route change
  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  // Change navbar background on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg border-b border-gray-100' : 'bg-transparent'
      }`}
    >
      {/* ── Top bar ── */}
      <div className={`transition-all duration-300 ${scrolled ? 'hidden' : 'block'}`}>
        <div className="bg-[#006B3F] text-white text-xs py-1.5">
          <div className="section-container flex justify-between items-center">
            <span>Ministry of Youth Empowerment, Development and Vocational Training</span>
            <span className="hidden sm:block">📞 +263 771 843 456 | ✉ gweruvtc@gmail.com</span>
          </div>
        </div>
      </div>

      {/* ── Main nav ── */}
      <nav className="section-container">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            {/* Ministry crest placeholder */}
            <div className="w-10 h-10 rounded-full bg-[#006B3F] border-2 border-[#F4C300] flex items-center justify-center text-white font-bold text-sm shadow">
              VTC
            </div>
            <div className="leading-tight">
              <p className={`font-bold text-sm leading-none transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}>
                Gweru VTC
              </p>
              <p className={`text-xs transition-colors ${scrolled ? 'text-gray-500' : 'text-green-100'}`}>
                Midlands Province
              </p>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `nav-link px-3 py-2 rounded-md text-sm font-medium transition-all ${
                    isActive
                      ? 'text-[#006B3F] bg-green-50'
                      : scrolled
                        ? 'text-gray-700 hover:text-[#006B3F] hover:bg-green-50'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 bg-[#25D366] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#1da851] transition-all shadow"
            >
              <span>📱</span> Apply Now
            </a>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              className={`lg:hidden p-2 rounded-md ${scrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
            >
              <div className="w-5 flex flex-col gap-1">
                <span className={`block h-0.5 rounded transition-all duration-300 ${scrolled ? 'bg-gray-700' : 'bg-white'} ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
                <span className={`block h-0.5 rounded transition-all duration-300 ${scrolled ? 'bg-gray-700' : 'bg-white'} ${menuOpen ? 'opacity-0' : ''}`} />
                <span className={`block h-0.5 rounded transition-all duration-300 ${scrolled ? 'bg-gray-700' : 'bg-white'} ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-white border-t border-gray-100 shadow-lg overflow-hidden"
          >
            <div className="section-container py-3 flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-lg font-medium text-sm transition-colors ${
                      isActive ? 'bg-green-50 text-[#006B3F] font-semibold' : 'text-gray-700 hover:bg-gray-50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 btn-whatsapp justify-center"
              >
                📱 Apply via WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
