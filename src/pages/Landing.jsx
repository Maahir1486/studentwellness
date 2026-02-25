import { Link } from 'react-router-dom'
import { Brain, Dumbbell, Apple, Heart, Shield, Clock, Users, ArrowRight, Sparkles } from 'lucide-react'

function Landing() {
  const features = [
    {
      icon: Brain,
      title: 'Mental Health Support',
      description: 'Access counseling services, stress management techniques, and mental wellness resources tailored for students.'
    },
    {
      icon: Dumbbell,
      title: 'Fitness Programs',
      description: 'Join virtual workout classes, create personalized fitness plans, and track your progress towards health goals.'
    },
    {
      icon: Apple,
      title: 'Nutrition Advice',
      description: 'Get personalized meal plans, nutritional guidance, and healthy recipes to fuel your academic success.'
    }
  ]

  const benefits = [
    {
      icon: Shield,
      title: 'Confidential & Safe',
      description: 'Your privacy is our priority. All resources and consultations are completely confidential.'
    },
    {
      icon: Clock,
      title: '24/7 Access',
      description: 'Access resources anytime, anywhere. Support is available around the clock.'
    },
    {
      icon: Users,
      title: 'Community Support',
      description: 'Connect with peers and wellness experts in a supportive environment.'
    }
  ]

  return (
    <div className="landing">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3xl)', paddingTop: 'var(--space-3xl)' }}>
            <div className="hero-content">
              <span className="hero-badge">
                <Sparkles size={14} style={{ marginRight: '6px' }} />
                Your Wellness Journey Starts Here
              </span>
              <h1>Prioritize Your Health, Excel in Your Studies</h1>
              <p>
                A comprehensive platform designed to support your physical, mental, and emotional well-being. 
                Access resources, join programs, and connect with wellness experts—all in one place.
              </p>
              <div className="hero-buttons">
                <Link to="/login" className="btn btn-primary">
                  Get Started <ArrowRight size={18} />
                </Link>
                <Link to="/resources" className="btn btn-outline">
                  Explore Resources
                </Link>
              </div>
            </div>
            <div className="hero-image" style={{ display: 'none' }}>
              <div style={{ 
                width: '400px', 
                height: '400px', 
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)',
                borderRadius: 'var(--radius-xl)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-xl)'
              }}>
                <Heart size={120} color="white" className="float-animation" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section" style={{ background: 'var(--card-bg)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Comprehensive Wellness Resources</h2>
            <p>Everything you need to maintain a healthy, balanced student life</p>
          </div>

          <div className="grid grid-3">
            {features.map((feature, index) => (
              <div className="card feature-card" key={index}>
                <div className="feature-icon">
                  <feature.icon size={32} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <Link to="/resources" className="resource-link">
                  Learn more <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose StudentWell?</h2>
            <p>We're committed to providing the best support for your wellness journey</p>
          </div>

          <div className="grid grid-3">
            {benefits.map((benefit, index) => (
              <div className="card feature-card" key={index}>
                <div className="feature-icon">
                  <benefit.icon size={32} />
                </div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ background: 'var(--primary)', color: 'white' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ color: 'white', marginBottom: 'var(--space-md)' }}>Ready to Start Your Wellness Journey?</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', maxWidth: '600px', margin: '0 auto var(--space-xl)' }}>
            Join thousands of students who are already benefiting from our comprehensive health and wellness resources.
          </p>
          <Link to="/login" className="btn btn-accent" style={{ fontSize: '1.125rem', padding: 'var(--space-md) var(--space-2xl)' }}>
            Create Free Account
          </Link>
        </div>
      </section>

      <style>{`
        @media (min-width: 1024px) {
          .hero-image {
            display: flex !important;
          }
        }
      `}</style>
    </div>
  )
}

export default Landing
