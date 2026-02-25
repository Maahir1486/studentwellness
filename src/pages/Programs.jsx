import { useState } from 'react'
import { Dumbbell, Brain, Apple, Clock, Users, Calendar, Play, ArrowRight, Star } from 'lucide-react'

function Programs() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [showEnrolled, setShowEnrolled] = useState(false)

  const categories = [
    { id: 'all', label: 'All Programs' },
    { id: 'fitness', label: 'Fitness' },
    { id: 'mental', label: 'Mental Health' },
    { id: 'nutrition', label: 'Nutrition' }
  ]

  const programs = [
    {
      id: 1,
      title: 'Morning Yoga Flow',
      category: 'fitness',
      description: 'Start your day with energizing yoga sequences designed for all skill levels.',
      duration: '30 min',
      sessions: '7 days',
      enrolled: 45,
      rating: 4.8,
      instructor: 'Sarah Johnson',
      level: 'Beginner',
      image: 'yoga'
    },
    {
      id: 2,
      title: 'Stress Management 101',
      category: 'mental',
      description: 'Learn practical techniques to manage academic stress and improve focus.',
      duration: '45 min',
      sessions: '4 weeks',
      enrolled: 32,
      rating: 4.6,
      instructor: 'Dr. Emily Chen',
      level: 'All Levels',
      image: 'stress'
    },
    {
      id: 3,
      title: 'Nutrition Essentials',
      category: 'nutrition',
      description: 'Understand the fundamentals of healthy eating and meal planning.',
      duration: '60 min',
      sessions: '6 weeks',
      enrolled: 28,
      rating: 4.7,
      instructor: 'Ms. Lisa Park',
      level: 'Beginner',
      image: 'nutrition'
    },
    {
      id: 4,
      title: 'HIIT Workouts',
      category: 'fitness',
      description: 'High-intensity interval training sessions to boost your metabolism.',
      duration: '20 min',
      sessions: '12 sessions',
      enrolled: 67,
      rating: 4.9,
      instructor: 'Mike Thompson',
      level: 'Intermediate',
      image: 'hiit'
    },
    {
      id: 5,
      title: 'Mindfulness Meditation',
      category: 'mental',
      description: 'Guided meditation sessions for inner peace and mental clarity.',
      duration: '15 min',
      sessions: 'Daily',
      enrolled: 89,
      rating: 4.8,
      instructor: 'Dr. Anna Lee',
      level: 'All Levels',
      image: 'meditation'
    },
    {
      id: 6,
      title: 'Meal Prep Masterclass',
      category: 'nutrition',
      description: 'Learn to prepare healthy meals in advance for busy weeks.',
      duration: '90 min',
      sessions: '3 sessions',
      enrolled: 41,
      rating: 4.5,
      instructor: 'Chef James Wilson',
      level: 'Intermediate',
      image: 'mealprep'
    }
  ]

  const filteredPrograms = programs.filter(program => {
    const matchesCategory = activeCategory === 'all' || program.category === activeCategory
    return matchesCategory
  })

  const getCategoryIcon = (category) => {
    switch(category) {
      case 'fitness': return <Dumbbell size={40} />;
      case 'mental': return <Brain size={40} />;
      case 'nutrition': return <Apple size={40} />;
      default: return <Dumbbell size={40} />;
    }
  }

  const getGradient = (category) => {
    switch(category) {
      case 'fitness': return 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)';
      case 'mental': return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
      case 'nutrition': return 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)';
      default: return 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)';
    }
  }

  return (
    <div style={{ paddingTop: '72px' }}>
      {/* Hero Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, var(--secondary) 0%, var(--background) 100%)', 
        padding: 'var(--space-3xl) 0'
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
            <h1 style={{ marginBottom: 'var(--space-md)' }}>Wellness Programs</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', marginBottom: 'var(--space-xl)' }}>
              Join structured programs designed by wellness experts to help you achieve your health goals.
            </p>
            
            {/* Category Filter */}
            <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className="btn"
                  style={{
                    background: activeCategory === category.id ? 'var(--primary)' : 'var(--card-bg)',
                    color: activeCategory === category.id ? 'white' : 'var(--text-primary)',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-xl)' }}>
            <p style={{ color: 'var(--text-secondary)' }}>
              {filteredPrograms.length} programs available
            </p>
            <button 
              className="btn btn-outline"
              onClick={() => setShowEnrolled(!showEnrolled)}
            >
              {showEnrolled ? 'Show All Programs' : 'Show Enrolled Only'}
            </button>
          </div>

          <div className="grid grid-3">
            {filteredPrograms.map((program) => (
              <div className="card program-card" key={program.id}>
                <div 
                  className="program-image"
                  style={{ background: getGradient(program.category) }}
                >
                  {getCategoryIcon(program.category)}
                </div>
                <div className="program-content">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-sm)' }}>
                    <span className="resource-tag" style={{ 
                      background: program.category === 'mental' ? 'rgba(102, 126, 234, 0.1)' :
                                 program.category === 'fitness' ? 'rgba(27, 77, 62, 0.1)' :
                                 'rgba(56, 239, 125, 0.1)',
                      color: program.category === 'mental' ? '#667eea' :
                             program.category === 'fitness' ? 'var(--primary)' :
                             '#11998e',
                      textTransform: 'capitalize'
                    }}>
                      {program.category}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.875rem' }}>
                      <Star size={14} fill="var(--warning)" color="var(--warning)" />
                      {program.rating}
                    </span>
                  </div>
                  
                  <h3>{program.title}</h3>
                  <p style={{ fontSize: '0.875rem' }}>{program.description}</p>
                  
                  <div className="program-meta" style={{ flexWrap: 'wrap' }}>
                    <span><Clock size={14} /> {program.duration}</span>
                    <span><Calendar size={14} /> {program.sessions}</span>
                    <span><Users size={14} /> {program.enrolled} enrolled</span>
                  </div>

                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginTop: 'var(--space-md)',
                    paddingTop: 'var(--space-md)',
                    borderTop: '1px solid var(--border)'
                  }}>
                    <div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '2px' }}>Instructor</p>
                      <p style={{ fontWeight: '600', fontSize: '0.875rem', marginBottom: 0 }}>{program.instructor}</p>
                    </div>
                    <span className="badge badge-info">{program.level}</span>
                  </div>

                  <button 
                    className="btn btn-primary" 
                    style={{ width: '100%', marginTop: 'var(--space-md)' }}
                  >
                    <Play size={18} /> Enroll Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ background: 'var(--primary)', padding: 'var(--space-3xl) 0', color: 'white' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ color: 'white', marginBottom: 'var(--space-md)' }}>Can't Find What You're Looking For?</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', maxWidth: '500px', margin: '0 auto var(--space-xl)' }}>
            Our wellness team can create personalized programs tailored to your specific needs and goals.
          </p>
          <button className="btn btn-accent" style={{ fontSize: '1rem' }}>
            Request Custom Program <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </div>
  )
}

export default Programs
