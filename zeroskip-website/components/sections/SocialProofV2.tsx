'use client'

import { motion } from 'framer-motion'

export function SocialProofV2() {
  const testimonials = [
    {
      name: 'Fatima K.',
      location: 'Dubai, UAE',
      text: 'Lost 8kg in 3 months. The AI actually understands my tiny apartment.',
      rating: 5,
      avatar: '👩'
    },
    {
      name: 'Ahmed M.',
      location: 'Abu Dhabi, UAE',
      text: 'Best fitness app I\'ve tried. No boring, repetitive workouts.',
      rating: 5,
      avatar: '👨'
    },
    {
      name: 'Sarah L.',
      location: 'London, UK',
      text: 'The personalization is incredible. Feels like having a real coach.',
      rating: 5,
      avatar: '👩‍🦰'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-slate-800 to-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Rating */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold text-white mb-8">Trusted by 12,400+ Users</h2>
          
          <div className="inline-block">
            <motion.div
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl px-8 py-6"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex items-center gap-6">
                <div className="text-6xl">⭐⭐⭐⭐⭐</div>
                <div>
                  <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-200">
                    4.9
                  </div>
                  <div className="text-gray-400">8,200+ ratings</div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-xl hover:border-blue-400/50 transition-all group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center gap-2 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">⭐</span>
                ))}
              </div>
              <p className="text-gray-300 mb-6 italic">"{testimonial.text}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="text-3xl">{testimonial.avatar}</div>
                <div>
                  <div className="font-bold text-white">{testimonial.name}</div>
                  <div className="text-sm text-gray-400">{testimonial.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Media Logos */}
        <motion.div
          className="text-center py-8 border-t border-gray-700"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-400 mb-6 font-semibold">Featured in</p>
          <div className="flex flex-wrap justify-center gap-8 items-center">
            {['Forbes', 'Gulf News', 'TechCrunch', 'Khaleej Times'].map((brand, idx) => (
              <motion.div
                key={idx}
                className="font-bold text-gray-500 hover:text-white transition-colors"
                whileHover={{ scale: 1.1 }}
              >
                {brand}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
