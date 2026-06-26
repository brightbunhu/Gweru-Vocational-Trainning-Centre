// ── Course Data ─────────────────────────────────────────────────────────────
// Central data store for all courses offered at Gweru VTC
// Update fees, durations and careers here as needed.

export const courses = [
  {
    id: 1,
    slug: 'welding-fabrication',
    title: 'Welding and Fabrication',
    shortTitle: 'Welding',
    icon: '🔥',
    color: '#CE1126',
    bgColor: '#fff5f5',
    duration: '3 Months',
    fee: 120,
    feeLabel: '$120 per term',
    description:
      'Master the art of metal joining and fabrication. This hands-on course covers arc welding, MIG/TIG welding, cutting techniques, and metal fabrication for construction and manufacturing industries.',
    skills: ['Arc Welding', 'MIG/TIG Welding', 'Metal Cutting', 'Blueprint Reading', 'Safety Practices'],
    careers: [
      { title: 'Welder', salary: '$300–$600/month', demand: 'High' },
      { title: 'Metal Fabricator', salary: '$350–$700/month', demand: 'High' },
      { title: 'Workshop Technician', salary: '$280–$500/month', demand: 'Medium' },
    ],
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80',
  },
  {
    id: 2,
    slug: 'hairdressing-beauty',
    title: 'Hairdressing and Beauty Therapy',
    shortTitle: 'Beauty Therapy',
    icon: '💇',
    color: '#9C27B0',
    bgColor: '#fdf5ff',
    duration: '3 Months',
    fee: 100,
    feeLabel: '$100 per term',
    description:
      'Learn cutting-edge hairdressing, hair treatment, skin care, and beauty therapy techniques. Start your own salon or join a beauty salon with full confidence and professional certification.',
    skills: ['Hair Cutting & Styling', 'Hair Colouring', 'Facial Treatments', 'Manicure & Pedicure', 'Business Skills'],
    careers: [
      { title: 'Hairdresser', salary: '$200–$450/month', demand: 'High' },
      { title: 'Salon Owner', salary: '$400–$1000/month', demand: 'High' },
      { title: 'Beauty Therapist', salary: '$250–$500/month', demand: 'Medium' },
    ],
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80',
  },
  {
    id: 3,
    slug: 'information-technology',
    title: 'Information Technology',
    shortTitle: 'IT',
    icon: '💻',
    color: '#006B3F',
    bgColor: '#f0faf5',
    duration: '3 Months',
    fee: 110,
    feeLabel: '$110 per term',
    description:
      'Gain foundational and practical ICT skills including computer hardware, software, internet usage, Microsoft Office, and basic networking. Ideal for entry-level tech roles and digital entrepreneurship.',
    skills: ['Computer Basics', 'MS Office Suite', 'Internet & Email', 'Basic Networking', 'Data Entry'],
    careers: [
      { title: 'IT Support Technician', salary: '$250–$500/month', demand: 'Very High' },
      { title: 'Computer Operator', salary: '$200–$400/month', demand: 'High' },
      { title: 'Data Clerk', salary: '$180–$350/month', demand: 'High' },
    ],
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80',
  },
  {
    id: 4,
    slug: 'catering-hospitality',
    title: 'Catering and Hospitality',
    shortTitle: 'Catering',
    icon: '🍽️',
    color: '#F4C300',
    bgColor: '#fffcf0',
    duration: '3 Months',
    fee: 90,
    feeLabel: '$90 per term',
    description:
      'Develop culinary arts and hospitality service skills. Learn food preparation, hygiene, restaurant operations, and customer service. Perfect for entering the growing hospitality industry.',
    skills: ['Food Preparation', 'Culinary Arts', 'Food Safety & Hygiene', 'Customer Service', 'Menu Planning'],
    careers: [
      { title: 'Chef', salary: '$250–$600/month', demand: 'High' },
      { title: 'Caterer', salary: '$200–$800/month', demand: 'High' },
      { title: 'Restaurant Assistant', salary: '$180–$350/month', demand: 'Medium' },
    ],
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
  },
  {
    id: 5,
    slug: 'youth-sports-recreation',
    title: 'Youth Sports and Recreation',
    shortTitle: 'Sports & Recreation',
    icon: '⚽',
    color: '#2196F3',
    bgColor: '#f0f7ff',
    duration: '3 Months',
    fee: 80,
    feeLabel: '$80 per term',
    description:
      'Learn sports coaching, fitness training, recreation management, and community sports programme development. Ideal for those passionate about sport and community youth development.',
    skills: ['Sports Coaching', 'Fitness Training', 'First Aid', 'Recreation Management', 'Team Leadership'],
    careers: [
      { title: 'Sports Coach', salary: '$200–$500/month', demand: 'Medium' },
      { title: 'Fitness Instructor', salary: '$200–$450/month', demand: 'Medium' },
      { title: 'Recreation Coordinator', salary: '$220–$400/month', demand: 'Medium' },
    ],
    image: 'https://images.unsplash.com/photo-1546519638405-a9f1e8f8f8c0?w=600&q=80',
  },
  {
    id: 6,
    slug: 'dressmaking-textiles',
    title: 'Dressmaking and Textiles',
    shortTitle: 'Dressmaking',
    icon: '🧵',
    color: '#E91E63',
    bgColor: '#fff0f5',
    duration: '3 Months',
    fee: 100,
    feeLabel: '$100 per term',
    description:
      'Develop professional dressmaking and textile skills including pattern drafting, sewing techniques, fabric selection, and garment construction. Launch your own fashion business or work in the textile industry.',
    skills: ['Pattern Drafting', 'Sewing & Stitching', 'Fabric Selection', 'Garment Construction', 'Fashion Design Basics'],
    careers: [
      { title: 'Tailor', salary: '$200–$500/month', demand: 'High' },
      { title: 'Fashion Designer', salary: '$300–$800/month', demand: 'Medium' },
      { title: 'Garment Technician', salary: '$250–$500/month', demand: 'Medium' },
    ],
    image: 'https://images.unsplash.com/photo-1558171813-2609e12c4b82?w=600&q=80',
  },
]

// WhatsApp application link
export const WHATSAPP_NUMBER = '263771843456'
export const WHATSAPP_MESSAGE = 'Hello, I would like to apply for a course at Gweru Urban Vocational Training Centre.'
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

// Specific course application
export const getCourseWhatsAppUrl = (courseTitle) => {
  const msg = `Hello, I would like to apply for ${courseTitle} at Gweru Urban Vocational Training Centre.`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`
}
