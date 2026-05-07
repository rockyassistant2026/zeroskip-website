export function HowItWorks() {
  const steps = [
    {
      number: '1',
      title: 'Tell AI Your Goals',
      description: 'How much time you have, what equipment, your fitness level',
      icon: '📝'
    },
    {
      number: '2',
      title: 'AI Creates Your Plan',
      description: 'Personalized workout in 30 seconds based on YOUR preferences',
      icon: '🤖'
    },
    {
      number: '3',
      title: 'Start Your Workout',
      description: 'Follow along with video guidance and adaptive difficulty',
      icon: '💪'
    }
  ]

  const features = [
    {
      icon: '🏠',
      title: 'Any Space',
      description: 'Works at home, gym, or anywhere. No equipment needed.'
    },
    {
      icon: '🤖',
      title: 'AI-Powered',
      description: 'Generates unique workouts every time. Never the same twice.'
    },
    {
      icon: '📈',
      title: 'Adaptive',
      description: 'Gets harder as you progress. Built-in progression system.'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Steps */}
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">How It Works</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {steps.map((step, idx) => (
            <div key={idx} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
                <span className="text-3xl">{step.icon}</span>
              </div>
              <div className="text-5xl font-bold text-blue-600 mb-3">{step.number}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
              
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2">
                  <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="p-8 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
