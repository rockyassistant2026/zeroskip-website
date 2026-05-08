'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export function HowItWorksV2() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const steps = [
    {
      number: '01',
      title: 'Tell AI Your Goals',
      description: 'How much time, what equipment, your fitness level',
      icon: '📝',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      number: '02',
      title: 'AI Creates Your Plan',
      description: 'Personalized workout in 30 seconds',
      icon: '🤖',
      color: 'from-purple-500 to-pink-500'
    },
    {
      number: '03',
      title: 'Start Your Workout',
      description: 'Follow along with video guidance',
      icon: '💪',
      color: 'from-orange-500 to-red-500'
    }
  ]

  const features = [
    { icon: '🏠', title: 'Any Space', description: 'No gym? No problem.' },
    { icon: '🤖', title: 'AI-First', description: 'Unique every time.' },
    { icon: '📈', title: 'Adaptive', description: 'Gets harder as you progress.' }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-5xl font-bold text-center text-white mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          How It Works
        </motion.h2>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20" ref={ref}>
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              className="relative group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              viewport={{ once: true }}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${step.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
              <div className="relative bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-all">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl mb-6">
                  <span className="text-4xl">{step.icon}</span>
                </div>
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-4">
                  {step.number}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              className="bg-white/5 backdrop-blur-md p-8 rounded-xl border border-white/10 hover:border-blue-400/50 transition-all group cursor-pointer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
