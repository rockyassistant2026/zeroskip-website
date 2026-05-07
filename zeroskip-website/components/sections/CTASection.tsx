export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Fitness?</h2>
        <p className="text-xl text-blue-100 mb-12">Your AI coach is waiting. Download now and start your first workout today.</p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            📱 Download on App Store
          </button>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            🤖 Get it on Google Play
          </button>
        </div>

        <div className="text-sm text-blue-100">
          <p>✓ Free to start • ✓ No credit card • ✓ Cancel anytime</p>
        </div>
      </div>
    </section>
  )
}
