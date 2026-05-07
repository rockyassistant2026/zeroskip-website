export function SocialProof() {
  const testimonials = [
    {
      name: 'Fatima K.',
      location: 'Dubai, UAE',
      text: 'Lost 8kg in 3 months. The AI actually understands my tiny apartment.',
      rating: 5
    },
    {
      name: 'Ahmed M.',
      location: 'Abu Dhabi, UAE',
      text: 'Best fitness app I\'ve tried. No boring, repetitive workouts.',
      rating: 5
    },
    {
      name: 'Sarah L.',
      location: 'London, UK',
      text: 'The personalization is incredible. Feels like having a real coach.',
      rating: 5
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Rating */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">Trusted by 12,400+ Users</h2>
          
          <div className="inline-block">
            <div className="flex items-center gap-4 mb-4">
              <div className="text-5xl">⭐⭐⭐⭐⭐</div>
              <div>
                <div className="text-4xl font-bold text-gray-900">4.9</div>
                <div className="text-gray-600">8,200+ ratings</div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400">⭐</span>
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
              <div className="font-semibold text-gray-900">{testimonial.name}</div>
              <div className="text-sm text-gray-600">{testimonial.location}</div>
            </div>
          ))}
        </div>

        {/* Media Logos */}
        <div className="text-center py-8 border-t border-gray-200">
          <p className="text-gray-600 mb-6 font-semibold">Featured in</p>
          <div className="flex flex-wrap justify-center gap-8 items-center">
            <div className="font-bold text-gray-400">Forbes</div>
            <div className="font-bold text-gray-400">Gulf News</div>
            <div className="font-bold text-gray-400">TechCrunch</div>
            <div className="font-bold text-gray-400">Khaleej Times</div>
          </div>
        </div>
      </div>
    </section>
  )
}
