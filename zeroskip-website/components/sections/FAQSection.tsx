'use client'

import { useState } from 'react'

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      q: 'Is it really free?',
      a: 'Yes! Download for free and start immediately. Premium features available later, but all core AI features are free.'
    },
    {
      q: 'Does it work without a gym?',
      a: 'Absolutely. The AI designs around what you have—no equipment, bodyweight workouts, or full gym. You choose.'
    },
    {
      q: 'How is this different from YouTube workouts?',
      a: 'YouTube is one-size-fits-all. Our AI adapts to YOUR goals, fitness level, equipment, and time. Every workout is personalized.'
    },
    {
      q: 'Is it available in Arabic?',
      a: 'Yes! Full Arabic language support is available in settings.'
    },
    {
      q: 'How much time does each workout take?',
      a: 'You control it. From 5-minute quick workouts to 60-minute sessions. You set the duration.'
    },
    {
      q: 'Do I need anything to get started?',
      a: 'Just the app and your phone. Optional: dumbbells, mat, or gym access—but they\'re not required.'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Frequently Asked Questions</h2>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-4 text-left font-semibold text-gray-900 hover:bg-gray-50 transition-colors flex justify-between items-center"
              >
                {faq.q}
                <span className={`text-2xl transform transition-transform ${openIndex === idx ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </button>
              {openIndex === idx && (
                <div className="px-6 py-4 bg-gray-50 text-gray-700 border-t border-gray-200">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
