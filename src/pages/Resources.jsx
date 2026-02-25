import { useState } from 'react'
import { Brain, Dumbbell, Apple, Search, BookOpen, Video, Clock, ArrowRight, Filter } from 'lucide-react'

function Resources() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = [
    { id: 'all', label: 'All Resources', icon: BookOpen },
    { id: 'mental', label: 'Mental Health', icon: Brain },
    { id: 'fitness', label: 'Fitness', icon: Dumbbell },
    { id: 'nutrition', label: 'Nutrition', icon: Apple }
  ]

  const resources = [
    {
      id: 1,
      title: 'Understanding and Managing Test Anxiety',
      category: 'mental',
      description: 'Learn effective strategies to cope with exam stress and perform at your best.',
      readTime: '8 min',
      type: 'Article',
      featured: true
    },
    {
      id: 2,
      title: 'Building a Sustainable Exercise Routine',
      category: 'fitness',
      description: 'Create a workout plan that fits your schedule and keeps you motivated.',
      readTime: '10 min',
      type: 'Video'
    },
    {
      id: 3,
      title: 'Nutrition Basics for Students',
      category: 'nutrition',
      description: 'Healthy eating tips that won\'t break your budget or take too much time.',
      readTime: '12 min',
      type: 'Article'
    },
    {
      id: 4,
      title: 'Mindfulness Meditation Guide',
      category: 'mental',
      description: 'A beginner\'s guide to meditation and mindfulness practices for daily life.',
      readTime: '15 min',
      type: 'Guide'
    },
    {
      id: 5,
      title: 'Quick Desk Stretches',
      category: 'fitness',
      description: 'Simple stretches you can do at your desk to relieve tension and stay energized.',
      readTime: '5 min',
      type: 'Video'
    },
    {
      id: 6,
      title: 'Meal Prep for Busy Students',
      category: 'nutrition',
      description: 'Save time and money with these easy meal prep strategies and recipes.',
      readTime: '10 min',
      type: 'Article'
    },
    {
      id: 7,
      title: 'Sleep Hygiene Tips',
      category: 'mental',
      description: 'Improve your sleep quality with these evidence-based tips.',
      readTime: '7 min',
      type: 'Article'
    },
    {
      id: 8,
      title: 'Home Workout Without Equipment',
      category: 'fitness',
      description: 'Effective bodyweight exercises you can do anywhere, no gym required.',
      readTime: '20 min',
      type: 'Video'
    },
    {
      id: 9,
      title: 'Understanding Food Labels',
      category: 'nutrition',
      description: 'Learn how to make healthier food choices by understanding nutrition labels.',
      readTime: '6 min',
      type: 'Guide'
    }
  ]

  const filteredResources = resources.filter(resource => {
    const matchesCategory = activeCategory === 'all' || resource.category === activeCategory
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div style={{ paddingTop: '72px' }}>
      {/* Hero Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)', 
        color: 'white',
        padding: 'var(--space-3xl) 0'
      }}>
        <div className="container">
          <div style={{ maxWidth: '600px' }}>
            <h1 style={{ color: 'white', marginBottom: 'var(--space-md)' }}>Health & Wellness Resources</h1>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.125rem', marginBottom: 'var(--space-xl)' }}>
              Explore our comprehensive library of articles, videos, and guides to support your health journey.
            </p>
            <div style={{ position: 'relative', maxWidth: '500px' }}>
              <Search size={20} style={{ 
                position: 'absolute', 
                left: '16px', 
                top: '50%', 
                transform: 'translateY(-50%)',
                color: 'var(--text-secondary)' 
              }} />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ 
                  width: '100%',
                  padding: 'var(--space-md) var(--space-md) var(--space-md) 48px',
                  borderRadius: 'var(--radius-full)',
                  border: 'none',
                  fontSize: '1rem'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section style={{ background: 'var(--card-bg)', padding: 'var(--space-lg) 0', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: 'var(--space-md)', flexWrap: 'wrap', alignItems: 'center' }}>
            <Filter size={20} color="var(--text-secondary)" />
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className="btn"
                style={{
                  background: activeCategory === category.id ? 'var(--primary)' : 'var(--secondary)',
                  color: activeCategory === category.id ? 'white' : 'var(--text-primary)'
                }}
              >
                <category.icon size={18} />
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="section">
        <div className="container">
          <div style={{ marginBottom: 'var(--space-xl)' }}>
            <p style={{ color: 'var(--text-secondary)' }}>
              Showing {filteredResources.length} resources
            </p>
          </div>

          {filteredResources.length > 0 ? (
            <div className="grid grid-3">
              {filteredResources.map((resource) => (
                <div 
                  className="card resource-card" 
                  key={resource.id}
                  style={{ 
                    border: resource.featured ? '2px solid var(--accent)' : 'none'
                  }}
                >
                  <div 
                    className="resource-image"
                    style={{ 
                      background: resource.category === 'mental' 
                        ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                        : resource.category === 'fitness'
                        ? 'linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)'
                        : 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)'
                    }}
                  >
                    {resource.category === 'mental' && <Brain size={48} color="white" />}
                    {resource.category === 'fitness' && <Dumbbell size={48} color="white" />}
                    {resource.category === 'nutrition' && <Apple size={48} color="white" />}
                  </div>
                  <div className="resource-content">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-sm)' }}>
                      <span className="resource-tag" style={{ 
                        background: resource.category === 'mental' ? 'rgba(102, 126, 234, 0.1)' :
                                   resource.category === 'fitness' ? 'rgba(27, 77, 62, 0.1)' :
                                   'rgba(56, 239, 125, 0.1)',
                        color: resource.category === 'mental' ? '#667eea' :
                               resource.category === 'fitness' ? 'var(--primary)' :
                               '#11998e'
                      }}>
                        {resource.category === 'mental' ? 'Mental Health' :
                         resource.category === 'fitness' ? 'Fitness' : 'Nutrition'}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        {resource.type === 'Video' ? <Video size={12} /> : <BookOpen size={12} />}
                        {resource.type}
                      </span>
                    </div>
                    <h3>{resource.title}</h3>
                    <p>{resource.description}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={14} /> {resource.readTime}
                      </span>
                      <a href="#" className="resource-link">
                        Read now <ArrowRight size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
              <BookOpen size={64} color="var(--text-secondary)" style={{ marginBottom: 'var(--space-md)' }} />
              <h3>No resources found</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Resources
