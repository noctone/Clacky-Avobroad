import { useNavigate } from 'react-router-dom'
import { Shield, TrendingUp, Users, Award, ArrowRight, CheckCircle } from 'lucide-react'

const LandingPage = () => {
  const navigate = useNavigate()

  const features = [
    {
      icon: Shield,
      title: 'AI Quality Assurance',
      description: 'Automated AI-powered grading and digital certificates for every produce',
    },
    {
      icon: TrendingUp,
      title: 'Market Insights',
      description: 'Real-time price data and forecasting to help you make informed decisions',
    },
    {
      icon: Users,
      title: 'Expert Community',
      description: 'Connect with agricultural experts and fellow farmers in our forum',
    },
    {
      icon: Award,
      title: 'Secure Escrow',
      description: 'Protected transactions with escrow system ensuring trust and safety',
    },
  ]

  const benefits = [
    'Instant quality certification',
    'Transparent pricing',
    'Secure payments',
    'Global marketplace access',
    'Expert agricultural advice',
    'Real-time market data',
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-primary-900 dark:via-neutral-900 dark:to-secondary-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-tertiary/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🥑</span>
              <span className="text-2xl font-heading font-bold bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">
                Avobroad
              </span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/login')}
                className="btn-secondary"
              >
                Login
              </button>
              <button
                onClick={() => navigate('/register')}
                className="btn-primary"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-primary-100 dark:bg-primary-900 rounded-full">
            <span className="text-primary-800 dark:text-primary-200 font-medium text-sm">
              ✨ Premium Agricultural Marketplace
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-text-primary mb-6 leading-tight">
            Quality Avocados,
            <br />
            <span className="bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">
              Trusted Trade
            </span>
          </h1>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto mb-8 leading-relaxed">
            Connect farmers and buyers with AI-powered quality certification, secure escrow payments, and market insights. Trade with confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/register')}
              className="btn-primary text-lg px-8 py-4 group"
            >
              Start Trading
              <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => navigate('/marketplace')}
              className="btn-outline text-lg px-8 py-4"
            >
              Browse Marketplace
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-bg-secondary/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-text-primary mb-4">
              Why Choose Avobroad?
            </h2>
            <p className="text-lg text-text-secondary">
              Everything you need for successful agricultural trading
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card-hover text-center group"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-secondary-400 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold text-text-primary mb-2">
                  {feature.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-heading font-bold text-text-primary mb-6">
                Trade Smarter with Confidence
              </h2>
              <p className="text-lg text-text-secondary mb-8">
                Avobroad combines cutting-edge AI technology with agricultural expertise to create a trustworthy marketplace for quality produce.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0" />
                    <span className="text-text-primary">{benefit}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => navigate('/register')}
                className="btn-primary mt-8"
              >
                Join Avobroad Today
              </button>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary-400 to-secondary-400 rounded-4xl shadow-strong"></div>
              <div className="absolute inset-0 flex items-center justify-center text-9xl">
                🥑
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary-600 to-secondary-500">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-heading font-bold mb-6">
            Ready to Transform Your Agricultural Business?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of farmers and buyers trading with confidence
          </p>
          <button
            onClick={() => navigate('/register')}
            className="bg-white text-primary-600 px-8 py-4 rounded-lg font-medium text-lg hover:bg-neutral-100 transition-all shadow-medium"
          >
            Get Started for Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-bg-secondary border-t border-border">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-2xl">🥑</span>
            <span className="text-xl font-heading font-bold text-accent">Avobroad</span>
          </div>
          <p className="text-text-tertiary">
            © 2024 Avobroad. Premium Agricultural Marketplace.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
