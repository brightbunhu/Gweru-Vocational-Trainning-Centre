import { useState } from 'react'
import { motion } from 'framer-motion'
import { WHATSAPP_URL } from '../data/courses.js'

const contactInfo = [
  { icon: '📍', label: 'Address',        value: 'Gweru Urban VTC, Gweru, Midlands Province, Zimbabwe', href: null },
  { icon: '📞', label: 'Phone/WhatsApp', value: '+263 771 843 456', href: 'tel:+263771843456' },
  { icon: '✉️', label: 'Email',          value: 'gweruvtc@gmail.com', href: 'mailto:gweruvtc@gmail.com' },
  { icon: '⏰', label: 'Working Hours',  value: 'Monday – Friday: 8:00 AM – 5:00 PM', href: null },
]

function FormField({ label, children, required }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  )
}

export default function Contact() {
  const [form, setForm]       = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading]     = useState(false)

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate form submission (no backend — redirect to WhatsApp as fallback)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  // Build WhatsApp message from form values
  const buildWhatsAppUrl = () => {
    const msg =
      `Hello Gweru VTC!\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nMessage:\n${form.message}`
    return `https://wa.me/263771843456?text=${encodeURIComponent(msg)}`
  }

  return (
    <>
      {/* ── Hero ── */}
      <div className="hero-bg pt-32 pb-16">
        <div className="section-container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <p className="text-[#F4C300] font-semibold text-sm uppercase tracking-wider mb-2">Get in Touch</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 text-shadow">Contact Us</h1>
            <p className="text-white/80 text-lg">We'd love to hear from you. Reach out to us through any of the channels below.</p>
          </motion.div>
        </div>
      </div>

      {/* ── Contact Cards ── */}
      <section className="bg-white py-16">
        <div className="section-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-[#006B3F]/30 transition-colors"
              >
                <div className="text-3xl mb-3">{info.icon}</div>
                <p className="text-xs font-semibold text-[#006B3F] uppercase tracking-wider mb-1">{info.label}</p>
                {info.href ? (
                  <a href={info.href} className="text-gray-800 text-sm font-medium hover:text-[#006B3F] transition-colors">
                    {info.value}
                  </a>
                ) : (
                  <p className="text-gray-800 text-sm">{info.value}</p>
                )}
              </motion.div>
            ))}
          </div>

          {/* Form + Map */}
          <div className="grid lg:grid-cols-2 gap-10">

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Send Us a Message</h2>
              <div className="w-10 h-1 bg-[#F4C300] rounded-full mb-6" />

              {submitted ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center"
                >
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="font-bold text-green-800 text-lg mb-2">Message Received!</h3>
                  <p className="text-green-700 text-sm mb-4">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                  <p className="text-green-600 text-xs mb-4">For a faster response, WhatsApp us directly:</p>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp text-sm justify-center w-full"
                  >
                    💬 Send via WhatsApp
                  </a>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', message: '' }) }}
                    className="mt-3 text-sm text-gray-500 hover:text-gray-700 underline w-full"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField label="Full Name" required>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Your full name"
                        className="form-input"
                      />
                    </FormField>
                    <FormField label="Phone Number">
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+263 7XX XXX XXX"
                        className="form-input"
                      />
                    </FormField>
                  </div>
                  <FormField label="Email Address" required>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="you@example.com"
                      className="form-input"
                    />
                  </FormField>
                  <FormField label="Message" required>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="How can we help you? Ask about courses, fees, or enrolment..."
                      className="form-input resize-none"
                    />
                  </FormField>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full justify-center text-sm py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                        </svg>
                        Sending...
                      </>
                    ) : (
                      '📧 Send Message'
                    )}
                  </button>
                  <p className="text-xs text-gray-400 text-center">
                    Or for instant response,{' '}
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-[#25D366] font-semibold hover:underline">
                      WhatsApp us directly
                    </a>
                  </p>
                </form>
              )}
            </motion.div>

            {/* Google Map + Quick Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-5"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Find Us on the Map</h2>
              <div className="w-10 h-1 bg-[#F4C300] rounded-full mb-6" />

              {/* Embedded Google Map */}
              <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
                <iframe
                  title="Gweru Urban VTC Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30466.44!2d29.8149!3d-19.4500!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1928bffb6e7b4167%3A0x1!2sGweru%2C+Zimbabwe!5e0!3m2!1sen!2szw!4v1700000000000"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Direction button */}
              <a
                href="https://maps.google.com/?q=Gweru+Urban+Vocational+Training+Centre+Zimbabwe"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full justify-center text-sm"
              >
                🗺️ Get Directions on Google Maps
              </a>

              {/* WhatsApp card */}
              <div className="bg-[#25D366]/10 border border-[#25D366]/30 rounded-2xl p-5">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">📱</span>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">Fastest Response via WhatsApp</p>
                    <p className="text-gray-500 text-xs">Typically replies within minutes</p>
                  </div>
                </div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full justify-center text-sm"
                >
                  💬 Open WhatsApp Chat
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
