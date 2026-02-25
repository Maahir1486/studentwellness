import { useState } from 'react'
import { Brain, MessageCircle, Phone, Mail, Clock, Calendar, Video, Users, ArrowRight, Send, CheckCircle } from 'lucide-react'

function Support() {
  const [showModal, setShowModal] = useState(false)
  const [modalType, setModalType] = useState('')
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const supportServices = [
    {
      id: 1,
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Chat with a wellness counselor in real-time for immediate support.',
      availability: 'Available 24/7',
      action: 'Start Chat',
      color: '#667eea'
    },
    {
      id: 2,
      icon: Calendar,
      title: 'Book Appointment',
      description: 'Schedule a one-on-one session with a counselor or nutritionist.',
      availability: 'Next available: Tomorrow',
      action: 'Book Now',
      color: 'var(--primary)'
    },
    {
      id: 3,
      icon: Video,
      title: 'Video Counseling',
      description: 'Connect with wellness experts via secure video conferencing.',
      availability: 'Available Mon-Fri',
      action: 'Schedule',
      color: '#11998e'
    },
    {
      id: 4,
      icon: Phone,
      title: 'Crisis Hotline',
      description: 'Immediate support for urgent mental health concerns.',
      availability: '24/7 Emergency',
      action: 'Call Now',
      color: 'var(--error)'
    }
  ]

  const faqs = [
    {
      question: 'How do I schedule an appointment with a counselor?',
      answer: 'You can book an appointment through the "Book Appointment" section or visit the Student Health Center in person. First-time appointments typically take 30 minutes.'
    },
    {
      question: 'Are counseling sessions confidential?',
      answer: 'Yes, all counseling sessions are completely confidential. Your privacy is protected under federal law, and no information will be shared without your explicit consent.'
    },
    {
      question: 'How much do wellness services cost?',
      answer: 'Most basic wellness services are covered by your student health fee. Specialized programs may have additional costs, which will be clearly communicated before enrollment.'
    },
    {
      question: 'Can I get nutrition advice for specific dietary needs?',
      answer: 'Yes, our nutritionists can provide personalized advice for various dietary requirements including vegetarian, vegan, gluten-free, and allergen-specific needs.'
    }
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    setFormSubmitted(true)
    setTimeout(() => {
      setShowModal(false)
      setFormSubmitted(false)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 2000)
  }

  const openModal = (type) => {
    setModalType(type)
    setShowModal(true)
  }

  return (
    <div style={{ paddingTop: '72px' }}>
      {/* Hero Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
        color: 'white',
        padding: 'var(--space-3xl) 0'
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
            <h1 style={{ color: 'white', marginBottom: 'var(--space-md)' }}>Support Services</h1>
            <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.125rem', marginBottom: 'var(--space-xl)' }}>
              We're here to help you thrive. Access a variety of support services tailored to your needs.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center' }}>
              <button 
                className="btn" 
                style={{ background: 'white', color: '#667eea' }}
                onClick={() => openModal('chat')}
              >
                <MessageCircle size={18} /> Get Support Now
              </button>
              <button 
                className="btn" 
                style={{ background: 'transparent', border: '2px solid white', color: 'white' }}
                onClick={() => openModal('appointment')}
              >
                <Calendar size={18} /> Book Appointment
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Support Services Grid */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>How Can We Help You?</h2>
            <p>Choose the support option that works best for you</p>
          </div>

          <div className="grid grid-2">
            {supportServices.map((service) => (
              <div className="card support-card" key={service.id}>
                <div 
                  className="support-icon" 
                  style={{ background: `${service.color}20`, color: service.color }}
                >
                  <service.icon size={28} />
                </div>
                <div className="support-content" style={{ flex: 1 }}>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={14} /> {service.availability}
                    </span>
                    <button 
                      className="btn btn-primary"
                      style={{ padding: 'var(--space-sm) var(--space-md)', fontSize: '0.875rem' }}
                      onClick={() => openModal(service.id === 1 ? 'chat' : service.id === 2 ? 'appointment' : service.id === 3 ? 'video' : 'crisis')}
                    >
                      {service.action}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section style={{ background: 'var(--error)', padding: 'var(--space-lg) 0', color: 'white' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-md)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
            <Phone size={24} />
            <div>
              <h3 style={{ color: 'white', fontSize: '1.125rem', marginBottom: '4px' }}>In Crisis? Need Immediate Help?</h3>
              <p style={{ marginBottom: 0, opacity: 0.9 }}>Our crisis hotline is available 24/7</p>
            </div>
          </div>
          <button className="btn" style={{ background: 'white', color: 'var(--error)' }}>
            <Phone size={18} /> Call 1-800-XXX-XXXX
          </button>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <p>Quick answers to common questions about our services</p>
          </div>

          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="card" 
                style={{ marginBottom: 'var(--space-md)' }}
              >
                <h3 style={{ fontSize: '1.125rem', marginBottom: 'var(--space-sm)' }}>{faq.question}</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 0 }}>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section style={{ background: 'var(--secondary)', padding: 'var(--space-3xl) 0' }}>
        <div className="container">
          <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ marginBottom: 'var(--space-md)' }}>Send Us a Message</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-xl)' }}>
              Have a question? We're here to help. Send us a message and we'll respond as soon as possible.
            </p>
            
            <div className="card" style={{ textAlign: 'left' }}>
              <form onSubmit={handleSubmit}>
                <div className="grid grid-2" style={{ gap: 'var(--space-md)' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Name</label>
                    <input 
                      type="text" 
                      className="form-input"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Email</label>
                    <input 
                      type="email" 
                      className="form-input"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <select 
                    className="form-select"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Question</option>
                    <option value="counseling">Counseling</option>
                    <option value="nutrition">Nutrition</option>
                    <option value="fitness">Fitness</option>
                    <option value="feedback">Feedback</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea 
                    className="form-textarea"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <Send size={18} /> Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            {formSubmitted ? (
              <div style={{ textAlign: 'center', padding: 'var(--space-xl)' }}>
                <CheckCircle size={64} color="var(--success)" style={{ marginBottom: 'var(--space-md)' }} />
                <h3>Message Sent!</h3>
                <p style={{ color: 'var(--text-secondary)' }}>We'll get back to you as soon as possible.</p>
              </div>
            ) : (
              <>
                <div className="modal-header">
                  <h3>
                    {modalType === 'chat' && 'Start Live Chat'}
                    {modalType === 'appointment' && 'Book Appointment'}
                    {modalType === 'video' && 'Schedule Video Session'}
                    {modalType === 'crisis' && 'Crisis Support'}
                  </h3>
                  <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">Name</label>
                    <input 
                      type="text" 
                      className="form-input"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input 
                      type="email" 
                      className="form-input"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Preferred Time</label>
                    <select className="form-select">
                      <option>As soon as possible</option>
                      <option>This afternoon</option>
                      <option>Tomorrow morning</option>
                      <option>This week</option>
                    </select>
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    {modalType === 'crisis' ? 'Get Immediate Help' : 'Submit Request'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Support
