import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { faqs } from '../data/faq.js'
import { WHATSAPP_URL } from '../data/courses.js'

function AccordionItem({ faq, isOpen, onToggle }) {
  return (
    <div className={`border rounded-2xl overflow-hidden transition-all ${isOpen ? 'border-[#006B3F] shadow-md' : 'border-gray-200'}`}>
      <button
        onClick={onToggle}
        className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-gray-50 transition-colors"
        aria-expanded={isOpen}
      >
        <span className={`font-semibold text-sm md:text-base ${isOpen ? 'text-[#006B3F]' : 'text-gray-800'}`}>
          {faq.question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-lg font-light transition-colors ${isOpen ? 'bg-[#006B3F] text-white' : 'bg-gray-100 text-gray-500'}`}
        >
          +
        </motion.span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 pt-0">
              <div className="w-full h-px bg-gray-100 mb-4" />
              <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openId, setOpenId] = useState(1) // first item open by default

  const toggle = (id) => setOpenId(prev => (prev === id ? null : id))

  return (
    <>
      {/* ── Hero ── */}
      <div className="hero-bg pt-32 pb-16">
        <div className="section-container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <p className="text-[#F4C300] font-semibold text-sm uppercase tracking-wider mb-2">Got Questions?</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 text-shadow">
              Frequently Asked Questions
            </h1>
            <p className="text-white/80 text-lg">
              Everything you need to know about Gweru VTC courses, fees, applications, and certification.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── FAQ Accordion ── */}
      <section className="bg-gray-50 py-20">
        <div className="section-container max-w-3xl mx-auto">
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
              >
                <AccordionItem
                  faq={faq}
                  isOpen={openId === faq.id}
                  onToggle={() => toggle(faq.id)}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Still have questions ── */}
      <section className="bg-white py-16">
        <div className="section-container max-w-2xl mx-auto text-center">
          <div className="bg-gradient-to-br from-[#006B3F] to-[#004d2d] rounded-3xl p-10 text-white shadow-2xl">
            <div className="text-5xl mb-4">💬</div>
            <h2 className="text-2xl font-bold mb-3">Still Have Questions?</h2>
            <p className="text-green-100 mb-6 text-sm leading-relaxed">
              Our team is ready to help. Reach out to us via WhatsApp, email, or visit us in Gweru — we'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp justify-center"
              >
                📱 WhatsApp Us
              </a>
              <a
                href="mailto:gweruvtc@gmail.com"
                className="bg-white/10 border border-white/30 text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/20 transition-all inline-flex items-center gap-2 justify-center"
              >
                ✉️ Email Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
