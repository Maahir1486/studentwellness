import { Link } from 'react-router-dom'
import { 
  Brain, Dumbbell, Apple, Heart, Calendar, 
  TrendingUp, Clock, BookOpen, Video, MessageCircle,
  ArrowRight, Activity, Smile
} from 'lucide-react'

function StudentDashboard({ user }) {
  const enrolledPrograms = [
    { id: 1, name: 'Morning Yoga Flow', progress: 75, nextSession: 'Today, 7:00 AM' },
    { id: 2, name: 'Stress Management', progress: 45, nextSession: 'Tomorrow, 2:00 PM' }
  ]

  const upcomingAppointments = [
    { id: 1, type: 'Counseling', counselor: 'Dr. Sarah Johnson', date: 'Tomorrow, 10:00 AM' },
    { id: 2, type: 'Nutrition', counselor: 'Ms. Emily Chen', date: 'Friday, 3:00 PM' }
  ]

  const recentResources = [
    { id: 1, title: '10 Tips for Managing Exam Stress', category: 'Mental Health', readTime: '5 min' },
    { id: 2, title: 'Quick & Healthy Breakfast Ideas', category: 'Nutrition', readTime: '8 min' }
  ]

  const stats = [
    { label: 'Programs Enrolled', value: '3', icon: BookOpen, change: '+1 this week' },
    { label: 'Hours Wellness Activity', value: '12', icon: Activity, change: '+2.5 hours' },
    { label: 'Current Streak', value: '7 days', icon: TrendingUp, change: 'Keep it up!' },
    { label: 'Mood Score', value: 'Good', icon: Smile, change: 'Based on check-ins' }
  ]

  return (
    <div className="dashboard">
      <div className="dashboard-layout">
        {/* Sidebar */}
        <aside className="sidebar">
          <div style={{ padding: 'var(--space-md)', borderBottom: '1px solid var(--border)' }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Welcome back,</p>
            <p style={{ fontWeight: '600', marginBottom: 0 }}>{user?.name || 'Student'}</p>
          </div>
          
          <ul className="sidebar-menu">
            <li className="sidebar-item">
              <Link to="/student" className="sidebar-link active">
                <Activity size={20} />
                Dashboard
              </Link>
            </li>
            <li className="sidebar-item">
              <Link to="/resources" className="sidebar-link">
                <Brain size={20} />
                Resources
              </Link>
            </li>
            <li className="sidebar-item">
              <Link to="/programs" className="sidebar-link">
                <BookOpen size={20} />
                Programs
              </Link>
            </li>
            <li className="sidebar-item">
              <Link to="/support" className="sidebar-link">
                <MessageCircle size={20} />
                Support
              </Link>
            </li>
          </ul>
        </aside>

        {/* Main Content */}
        <main className="dashboard-content">
          <div className="dashboard-header">
            <h1>Your Wellness Dashboard</h1>
            <p>Track your progress and stay motivated on your wellness journey</p>
          </div>

          {/* Stats Grid */}
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div className="stat-card" key={index}>
                <h4>{stat.label}</h4>
                <div className="value">{stat.value}</div>
                <div className="change positive">
                  <TrendingUp size={14} />
                  {stat.change}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Access */}
          <div style={{ marginBottom: 'var(--space-xl)' }}>
            <h3 style={{ marginBottom: 'var(--space-md)' }}>Quick Access</h3>
            <div className="grid grid-3">
              <Link to="/resources" className="card" style={{ textAlign: 'center', padding: 'var(--space-xl)' }}>
                <Brain size={40} color="var(--primary)" style={{ marginBottom: 'var(--space-md)' }} />
                <h3>Mental Health</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: 0 }}>Counseling & support</p>
              </Link>
              <Link to="/programs" className="card" style={{ textAlign: 'center', padding: 'var(--space-xl)' }}>
                <Dumbbell size={40} color="var(--primary)" style={{ marginBottom: 'var(--space-md)' }} />
                <h3>Fitness</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: 0 }}>Workouts & programs</p>
              </Link>
              <Link to="/resources" className="card" style={{ textAlign: 'center', padding: 'var(--space-xl)' }}>
                <Apple size={40} color="var(--primary)" style={{ marginBottom: 'var(--space-md)' }} />
                <h3>Nutrition</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: 0 }}>Meal plans & advice</p>
              </Link>
            </div>
          </div>

          {/* Enrolled Programs */}
          <div style={{ marginBottom: 'var(--space-xl)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
              <h3>My Programs</h3>
              <Link to="/programs" className="btn btn-outline" style={{ padding: 'var(--space-sm) var(--space-md)' }}>
                View All
              </Link>
            </div>
            <div className="grid grid-2">
              {enrolledPrograms.map((program) => (
                <div className="card program-card" key={program.id}>
                  <div className="program-image">
                    <Dumbbell size={40} />
                  </div>
                  <div className="program-content">
                    <h3>{program.name}</h3>
                    <div className="program-meta">
                      <span><Clock size={14} /> {program.nextSession}</span>
                    </div>
                    <div className="program-progress">
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-xs)', fontSize: '0.875rem' }}>
                        <span>Progress</span>
                        <span>{program.progress}%</span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${program.progress}%` }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Appointments */}
          <div style={{ marginBottom: 'var(--space-xl)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
              <h3>Upcoming Appointments</h3>
              <Link to="/support" className="btn btn-outline" style={{ padding: 'var(--space-sm) var(--space-md)' }}>
                Schedule New
              </Link>
            </div>
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Provider</th>
                    <th>Date & Time</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {upcomingAppointments.map((apt) => (
                    <tr key={apt.id}>
                      <td>{apt.type}</td>
                      <td>{apt.counselor}</td>
                      <td><Clock size={14} style={{ marginRight: '4px' }} /> {apt.date}</td>
                      <td>
                        <button className="btn btn-secondary" style={{ padding: 'var(--space-xs) var(--space-sm)', fontSize: '0.875rem' }}>
                          <Video size={14} /> Join
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Resources */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
              <h3>Recommended for You</h3>
              <Link to="/resources" className="btn btn-outline" style={{ padding: 'var(--space-sm) var(--space-md)' }}>
                Browse All
              </Link>
            </div>
            <div className="grid grid-2">
              {recentResources.map((resource) => (
                <div className="card resource-card" key={resource.id}>
                  <div className="resource-content">
                    <span className="resource-tag">{resource.category}</span>
                    <h3>{resource.title}</h3>
                    <p>{resource.readTime} read</p>
                    <Link to="/resources" className="resource-link">
                      Read now <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default StudentDashboard
