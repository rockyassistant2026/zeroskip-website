'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function FAQSectionV2() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      q: 'Is it really free?',
      a: 'Yes! Download free and start immediately. Premium features available later.'
    },
    {
      q: 'Does it work without a gym?',
      a: 'Absolutely. AI designs around what you have—no equipment or full gym.'
    },
    {
      q: 'How is this different from YouTube?',
      a: 'Our AI adapts to YOUR goals, fitness level, equipment, and time. Every workout is personalized.'
    },
    {
      q: 'Is it available in Arabic?',
      a: 'Yes! Full Arabic language support is available in settings.'
    },
    {
      q: 'How much time does each workout take?',
      a: 'You control it. From 5-minute quick workouts to 60-minute sessions.'
    },
    {
      q: 'Do I need anything to get started?',
      a: 'Just the app and your phone. Optional: equipment or gym access.'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-5xl font-bold text-center text-white mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Frequently Asked Questions
        </motion.h2>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              className="border border-white/10 rounded-xl overflow-hidden bg-white/5 backdrop-blur-md hover:border-blue-400/50 transition-all"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              viewport={{ once: true }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-4 text-left font-semibold text-white hover:bg-white/5 transition-colors flex justify-between items-center"
              >
                {faq.q}
                <motion.span
                  className="text-2xl text-blue-400"
                  animate={{ rotate: openIndex === idx ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  ▼
                </motion.span>
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    className="px-6 py-4 bg-white/5 text-gray-300 border-t border-white/10"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {faq.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
