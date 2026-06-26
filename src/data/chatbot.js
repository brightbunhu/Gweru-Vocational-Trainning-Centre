// ── Chatbot Knowledge Base ──────────────────────────────────────────────────
// Keyword-based chatbot trained exclusively on Gweru VTC information.
// Add more intents/responses below as needed.

export const knowledgeBase = [
  // ── Courses ──────────────────────────────────────────────────────────────
  {
    id: 'courses_all',
    keywords: ['courses', 'programs', 'offer', 'study', 'train', 'what do you teach', 'available', 'list'],
    response:
      `We offer 6 vocational courses:\n\n` +
      `1️⃣ Welding & Fabrication — $120/term\n` +
      `2️⃣ Hairdressing & Beauty Therapy — $100/term\n` +
      `3️⃣ Information Technology — $110/term\n` +
      `4️⃣ Catering & Hospitality — $90/term\n` +
      `5️⃣ Youth Sports & Recreation — $80/term\n` +
      `6️⃣ Dressmaking & Textiles — $100/term\n\n` +
      `All courses run for 3 months per term.`,
  },

  // ── Fees ─────────────────────────────────────────────────────────────────
  {
    id: 'fees_general',
    keywords: ['fee', 'fees', 'cost', 'price', 'how much', 'pay', 'payment', 'afford', 'cheap', 'expensive'],
    response:
      `Our course fees per term:\n\n` +
      `• Welding & Fabrication: $120\n` +
      `• IT (Information Technology): $110\n` +
      `• Hairdressing & Beauty: $100\n` +
      `• Dressmaking & Textiles: $100\n` +
      `• Catering & Hospitality: $90\n` +
      `• Sports & Recreation: $80\n\n` +
      `Fees are very affordable and support your skills development!`,
  },

  // ── Specific course fees ──────────────────────────────────────────────────
  {
    id: 'fee_welding',
    keywords: ['welding fee', 'welding cost', 'welding price', 'fabrication fee'],
    response: 'The Welding and Fabrication course costs $120 per term (3 months).',
  },
  {
    id: 'fee_it',
    keywords: ['it fee', 'computer fee', 'ict fee', 'technology fee', 'it cost', 'computer cost'],
    response: 'The Information Technology course costs $110 per term (3 months).',
  },
  {
    id: 'fee_hair',
    keywords: ['hair fee', 'beauty fee', 'hairdressing fee', 'salon fee'],
    response: 'The Hairdressing & Beauty Therapy course costs $100 per term (3 months).',
  },
  {
    id: 'fee_catering',
    keywords: ['catering fee', 'cooking fee', 'hospitality fee', 'chef fee'],
    response: 'The Catering and Hospitality course costs $90 per term (3 months).',
  },
  {
    id: 'fee_sports',
    keywords: ['sports fee', 'recreation fee', 'sport cost'],
    response: 'The Youth Sports and Recreation course costs $80 per term — our most affordable course!',
  },
  {
    id: 'fee_dress',
    keywords: ['dressmaking fee', 'sewing fee', 'textiles fee', 'tailoring fee', 'fashion fee'],
    response: 'The Dressmaking and Textiles course costs $100 per term (3 months).',
  },

  // ── Duration ─────────────────────────────────────────────────────────────
  {
    id: 'duration',
    keywords: ['duration', 'how long', 'months', 'long', 'term', 'period', 'time', 'weeks'],
    response:
      `All our courses run for 3 months (one term). ` +
      `This intensive format ensures you gain practical skills quickly and enter the workforce sooner.`,
  },

  // ── Application ──────────────────────────────────────────────────────────
  {
    id: 'apply',
    keywords: ['apply', 'enrol', 'enroll', 'register', 'admission', 'join', 'start', 'begin', 'intake', 'application'],
    response:
      `To apply to Gweru VTC:\n\n` +
      `📱 WhatsApp us: +263 771 843 456\n` +
      `📧 Email: gweruvtc@gmail.com\n` +
      `🏫 Visit us at: Gweru Urban VTC, Gweru, Midlands Province\n\n` +
      `You can also click the "Apply via WhatsApp" button on any course page!`,
  },

  // ── Location ─────────────────────────────────────────────────────────────
  {
    id: 'location',
    keywords: ['where', 'location', 'address', 'find', 'directions', 'situated', 'gweru', 'midlands'],
    response:
      `📍 Gweru Urban Vocational Training Centre\n` +
      `Gweru, Midlands Province, Zimbabwe\n\n` +
      `We are conveniently located in Gweru city. Visit our Contact page for the Google Map location.`,
  },

  // ── Contact ──────────────────────────────────────────────────────────────
  {
    id: 'contact',
    keywords: ['contact', 'phone', 'call', 'number', 'email', 'reach', 'telephone', 'whatsapp'],
    response:
      `📞 Phone/WhatsApp: +263 771 843 456\n` +
      `📧 Email: gweruvtc@gmail.com\n` +
      `🌐 Website: gweruvtc.co.zw\n\n` +
      `Working Hours: Monday – Friday, 8:00 AM – 5:00 PM`,
  },

  // ── Working Hours ─────────────────────────────────────────────────────────
  {
    id: 'hours',
    keywords: ['hours', 'open', 'time', 'when', 'working', 'office hours', 'close', 'opening'],
    response:
      `⏰ Gweru VTC Working Hours:\n` +
      `Monday to Friday: 8:00 AM – 5:00 PM\n\n` +
      `We are closed on weekends and public holidays. For urgent enquiries, WhatsApp us at +263 771 843 456.`,
  },

  // ── Certification ─────────────────────────────────────────────────────────
  {
    id: 'certificate',
    keywords: ['certificate', 'certification', 'qualify', 'qualification', 'diploma', 'accredited', 'recognised', 'recognized'],
    response:
      `✅ Yes! All Gweru VTC courses lead to a nationally recognised certification.\n\n` +
      `Our programmes are under the Ministry of Youth Empowerment, Development and Vocational Training Zimbabwe, ` +
      `ensuring your qualification is credible and respected by employers across Zimbabwe.`,
  },

  // ── Careers ──────────────────────────────────────────────────────────────
  {
    id: 'careers',
    keywords: ['career', 'job', 'work', 'employment', 'earn', 'salary', 'opportunity', 'business'],
    response:
      `Our courses open doors to great careers:\n\n` +
      `🔥 Welding → Welder, Fabricator, Technician\n` +
      `💻 IT → IT Support, Computer Operator, Data Clerk\n` +
      `💇 Beauty → Hairdresser, Salon Owner, Beauty Therapist\n` +
      `🍽️ Catering → Chef, Caterer, Restaurant Assistant\n` +
      `⚽ Sports → Coach, Fitness Instructor, Coordinator\n` +
      `🧵 Dressmaking → Tailor, Fashion Designer, Garment Technician`,
  },

  // ── Ministry ──────────────────────────────────────────────────────────────
  {
    id: 'ministry',
    keywords: ['ministry', 'government', 'department', 'minister', 'official'],
    response:
      `Gweru VTC operates under the Ministry of Youth Empowerment, Development and Vocational Training Zimbabwe. ` +
      `This ensures all our programmes are government-accredited and nationally recognised.`,
  },

  // ── Greetings ─────────────────────────────────────────────────────────────
  {
    id: 'greeting',
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'greetings'],
    response:
      `Hello! 👋 Welcome to Gweru Urban Vocational Training Centre.\n\n` +
      `I can help you with information about our courses, fees, location, how to apply, and more.\n` +
      `What would you like to know?`,
  },

  // ── Thanks ────────────────────────────────────────────────────────────────
  {
    id: 'thanks',
    keywords: ['thank', 'thanks', 'thank you', 'appreciate', 'helpful'],
    response:
      `You're very welcome! 😊 At Gweru VTC, we are committed to empowering youth through skills development. ` +
      `Feel free to WhatsApp us on +263 771 843 456 if you need further assistance.`,
  },
]

// ── Chatbot Engine ──────────────────────────────────────────────────────────
// Scores each knowledge base entry by counting keyword matches and returns
// the best matching response.
export function getResponse(userMessage) {
  const msg = userMessage.toLowerCase().trim()

  let bestMatch = null
  let bestScore = 0

  for (const entry of knowledgeBase) {
    let score = 0
    for (const keyword of entry.keywords) {
      if (msg.includes(keyword.toLowerCase())) {
        score += keyword.split(' ').length // multi-word keywords score higher
      }
    }
    if (score > bestScore) {
      bestScore = score
      bestMatch = entry
    }
  }

  if (bestMatch && bestScore > 0) {
    return bestMatch.response
  }

  // Fallback
  return (
    `I'm not sure about that specific question. 🤔\n\n` +
    `Please contact Gweru Urban Vocational Training Centre directly on WhatsApp for further assistance:\n` +
    `📱 +263 771 843 456\n` +
    `📧 gweruvtc@gmail.com`
  )
}
