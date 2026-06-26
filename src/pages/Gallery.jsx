import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Gallery images organised by category
const galleryData = {
  All: [],
  Workshops: [
    { src: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80', alt: 'Welding Workshop Session', caption: 'Students practising arc welding techniques' },
    { src: 'https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=800&q=80', alt: 'Metal Fabrication', caption: 'Metal fabrication practical training' },
    { src: 'https://images.unsplash.com/photo-1558171813-2609e12c4b82?w=800&q=80', alt: 'Dressmaking Studio', caption: 'Dressmaking and textiles in action' },
    { src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80', alt: 'Catering Kitchen', caption: 'Culinary arts and catering class' },
    { src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80', alt: 'Beauty Salon Training', caption: 'Hairdressing and beauty therapy practical' },
  ],
  'ICT Labs': [
    { src: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80', alt: 'Computer Lab', caption: 'ICT computer lab with modern equipment' },
    { src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80', alt: 'Students in Computer Lab', caption: 'Students learning IT fundamentals' },
    { src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80', alt: 'Coding Session', caption: 'Practical computer skills session' },
  ],
  Graduation: [
    { src: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&q=80', alt: 'Graduation Ceremony', caption: 'Graduates celebrating their achievement' },
    { src: 'https://images.unsplash.com/photo-1627556592933-0f54af04a975?w=800&q=80', alt: 'Certificate Presentation', caption: 'Certificate presentation ceremony' },
    { src: 'https://images.unsplash.com/photo-1491975474562-1f4e30bc9468?w=800&q=80', alt: 'Graduates Celebrating', caption: 'Proud graduates of Gweru VTC' },
  ],
  'Community Projects': [
    { src: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&q=80', alt: 'Community Outreach', caption: 'Gweru VTC community development project' },
    { src: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80', alt: 'Community Service', caption: 'Students giving back to the community' },
  ],
  'Student Activities': [
    { src: 'https://images.unsplash.com/photo-1546519638405-a9f1e8f8f8c0?w=800&q=80', alt: 'Sports Training', caption: 'Youth sports and recreation training' },
    { src: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=80', alt: 'Student Group', caption: 'Students collaborating on a project' },
    { src: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&q=80', alt: 'Learning Together', caption: 'Peer learning and collaboration' },
  ],
}

// Flatten all images for the "All" category
const allImages = Object.entries(galleryData)
  .filter(([key]) => key !== 'All')
  .flatMap(([, imgs]) => imgs)

galleryData.All = allImages

const categories = Object.keys(galleryData)

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightbox, setLightbox] = useState(null) // { src, alt, caption }

  const images = galleryData[activeCategory] || []

  const openLightbox = (img, index) => setLightbox({ ...img, index, list: images })
  const closeLightbox = () => setLightbox(null)

  const navigate = (dir) => {
    if (!lightbox) return
    const nextIndex = (lightbox.index + dir + lightbox.list.length) % lightbox.list.length
    setLightbox({ ...lightbox.list[nextIndex], index: nextIndex, list: lightbox.list })
  }

  return (
    <>
      {/* ── Hero ── */}
      <div className="hero-bg pt-32 pb-16">
        <div className="section-container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <p className="text-[#F4C300] font-semibold text-sm uppercase tracking-wider mb-2">Campus Life</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 text-shadow">Photo Gallery</h1>
            <p className="text-white/80 text-lg">
              See Gweru VTC in action — workshops, labs, graduations, community projects, and student activities.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── Category Filter ── */}
      <div className="bg-white border-b border-gray-100 sticky top-16 z-30">
        <div className="section-container py-3 flex gap-2 overflow-x-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-[#006B3F] text-white shadow'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat} {cat !== 'All' && `(${galleryData[cat].length})`}
            </button>
          ))}
        </div>
      </div>

      {/* ── Gallery Grid ── */}
      <section className="bg-gray-50 py-12">
        <div className="section-container">
          <p className="text-gray-500 text-sm mb-6">{images.length} photos in {activeCategory}</p>

          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
          >
            {images.map((img, i) => (
              <motion.div
                key={`${activeCategory}-${i}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04 }}
                className="gallery-item relative overflow-hidden rounded-xl aspect-square cursor-pointer group bg-gray-200"
                onClick={() => openLightbox(img, i)}
              >
                <img
                  src={img.src.replace('?w=800', '?w=400')}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="gallery-overlay absolute inset-0 bg-[#006B3F]/70 flex flex-col items-center justify-center p-3">
                  <span className="text-white text-2xl mb-2">🔍</span>
                  <p className="text-white text-xs text-center font-medium">{img.caption}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-4 right-4 text-white text-3xl hover:text-gray-300 transition-colors z-10"
              onClick={closeLightbox}
            >
              ✕
            </button>

            {/* Prev */}
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white text-4xl hover:text-[#F4C300] transition-colors z-10 bg-black/30 rounded-full w-12 h-12 flex items-center justify-center"
              onClick={e => { e.stopPropagation(); navigate(-1) }}
            >
              ‹
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
              />
              <div className="mt-3 text-center">
                <p className="text-white font-medium">{lightbox.alt}</p>
                <p className="text-gray-400 text-sm">{lightbox.caption}</p>
                <p className="text-gray-500 text-xs mt-1">{lightbox.index + 1} / {lightbox.list.length}</p>
              </div>
            </motion.div>

            {/* Next */}
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-4xl hover:text-[#F4C300] transition-colors z-10 bg-black/30 rounded-full w-12 h-12 flex items-center justify-center"
              onClick={e => { e.stopPropagation(); navigate(1) }}
            >
              ›
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
