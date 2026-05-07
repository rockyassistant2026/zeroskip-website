'use client'

import { useState } from 'react'

export function HeroSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    try {
      // In production, this would call your API
      console.log('Email captured:', email)
      setSubmitted(true)
      setEmail('')
      setTimeout(() => setSubmitted(false), 3000)
    } catch (error) {
      console.error('Error:', error)
    }
  }

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-blue-50 to-white pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Side: Text */}
          <div className="flex flex-col justify-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Your AI Workout Coach.
              <br />
              <span className="text-blue-600">Anywhere.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Generate a custom workout in 30 seconds — no gym required.
            </p>

            {/* Email Form */}
            <form onSubmit={handleSubmit} className="mb-8">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900 placeholder:text-gray-500"
                  required
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
                >
                  Download
                </button>
              </div>
            </form>

            {submitted && (
              <p className="text-green-600 font-semibold mb-4">✅ Check your email for the download link!</p>
            )}

            {/* Trust Indicators */}
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span>✓ Free to start</span>
              <span>✓ No credit card</span>
              <span>✓ Cancel anytime</span>
            </div>

            {/* Rating */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-yellow-400">⭐⭐⭐⭐⭐</span>
                <span className="font-semibold text-gray-900">4.9/5</span>
                <span className="text-gray-600">(12,400 reviews)</span>
              </div>
              <p className="text-gray-600 text-sm">"Best fitness app in UAE" – Forbes</p>
            </div>
          </div>

          {/* Right Side: 3D-like Visualization */}
          <div className="relative h-96 md:h-full min-h-96">
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Simple 3D-like Phone Frame */}
              <div className="relative w-64 h-96 bg-black rounded-3xl shadow-2xl border-8 border-gray-900 overflow-hidden">
                {/* Phone Screen Content */}
                <div className="w-full h-full bg-gradient-to-b from-blue-600 to-purple-600 flex flex-col items-center justify-center p-6 text-white">
                  <div className="text-5xl mb-4">💪</div>
                  <h3 className="text-xl font-bold mb-2 text-center">AI Workout</h3>
                  <p className="text-sm text-center opacity-90">Personalized for you</p>
                  
                  {/* Mock Workout Display */}
                  <div className="mt-6 w-full space-y-3 text-sm">
                    <div className="bg-white bg-opacity-20 p-3 rounded">Push-ups: 10x</div>
                    <div className="bg-white bg-opacity-20 p-3 rounded">Squats: 15x</div>
                    <div className="bg-white bg-opacity-20 p-3 rounded">Rest: 60s</div>
                  </div>
                </div>

                {/* Notch */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 bg-black rounded-b-3xl"></div>
              </div>

              {/* Floating Badge */}
              <div className="absolute top-10 right-10 bg-white rounded-full px-4 py-2 shadow-lg text-sm font-semibold text-gray-900">
                ✨ AI-Powered
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
