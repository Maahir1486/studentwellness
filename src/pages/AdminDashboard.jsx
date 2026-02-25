import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Brain, Dumbbell, Apple, Users, BookOpen, 
  TrendingUp, Calendar, Settings, Plus, Edit,
  Trash2, Eye, BarChart3, MessageSquare
} from 'lucide-react'

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  const stats = [
    { label: 'Total Students', value: '1,234', icon: Users, change: '+12% this month' },
    { label: 'Active Programs', value: '8', icon: BookOpen, change: '2 new this week' },
    { label: 'Resources Available', value: '45', icon: Brain, change: '+5 this month' },
    { label: 'Total Sessions', value: '567', icon: Calendar, change: '+89 this week' }
  ]

  const recentActivity = [
    { id: 1, action: 'New student registered', user: 'John Doe', time: '2 minutes ago' },
    { id: 2, action: 'Program completed', user: 'Jane Smith', time: '15 minutes ago' },
    { id: 3, action: 'New appointment scheduled', user: 'Mike Johnson', time: '1 hour ago' },
    { id: 4, action: 'Resource added', user: 'Admin', time: '2 hours ago' }
  ]

  const resources = [
    { id: 1, title: 'Managing Academic Stress', category: 'Mental Health', views: 234, status: 'active' },
    { id: 2, title: 'Quick Workout Routines', category: 'Fitness', views: 189, status: 'active' },
    { id: 3, title: 'Healthy Eating on a Budget', category: 'Nutrition', views: 156, status: 'active' }
  ]

  const programs = [
    { id: 1, name: 'Morning Yoga Flow', enrolled: 45, rating: 4.8, status: 'active' },
    { id: 2, name: 'Stress Management 101', enrolled: 32, rating: 4.6, status: 'active' },
    { id: 3, name: 'Nutrition Essentials', enrolled: 28, rating: 4.7, status: 'active' }
  ]

  return (
    <div className="dashboard">
      <div className="dashboard-layout">
        {/* Sidebar */}
        <aside className="sidebar">
          <div style={{ padding: 'var(--space-md)', borderBottom: '1px solid var(--border)' }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Admin Panel</p>
            <p style={{ fontWeight: '600', marginBottom: 0 }}>Administrator</p>
          </div>
          
          <ul className="sidebar-menu">
            <li className="sidebar-item">
              <button 
                className={`sidebar-link ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
                style={{ width: '100%', border: 'none', background: 'none', textAlign: 'left' }}
              >
                <BarChart3 size={20} />
                Overview
              </button>
            </li>
            <li className="sidebar-item">
              <button 
                className={`sidebar-link ${activeTab === 'resources' ? 'active' : ''}`}
                onClick={() => setActiveTab('resources')}
                style={{ width: '100%', border: 'none', background: 'none', textAlign: 'left' }}
              >
                <Brain size={20} />
                Resources
              </button>
            </li>
            <li className="sidebar-item">
              <button 
                className={`sidebar-link ${activeTab === 'programs' ? 'active' : ''}`}
                onClick={() => setActiveTab('programs')}
                style={{ width: '100%', border: 'none', background: 'none', textAlign: 'left' }}
              >
                <BookOpen size={20} />
                Programs
              </button>
            </li>
            <li className="sidebar-item">
              <button 
                className={`sidebar-link ${activeTab === 'users' ? 'active' : ''}`}
                onClick={() => setActiveTab('users')}
                style={{ width: '100%', border: 'none', background: 'none', textAlign: 'left' }}
              >
                <Users size={20} />
                Users
              </button>
            </li>
            <li className="sidebar-item">
              <button 
                className={`sidebar-link ${activeTab === 'analytics' ? 'active' : ''}`}
                onClick={() => setActiveTab('analytics')}
                style={{ width: '100%', border: 'none', background: 'none', textAlign: 'left' }}
              >
                <TrendingUp size={20} />
                Analytics
              </button>
            </li>
          </ul>
        </aside>

        {/* Main Content */}
        <main className="dashboard-content">
          {activeTab === 'overview' && (
            <>
              <div className="dashboard-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h1>Admin Dashboard</h1>
                    <p>Manage health resources, wellness programs, and track usage metrics</p>
                  </div>
                  <button className="btn btn-primary">
                    <Plus size={18} /> Add Resource
                  </button>
                </div>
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

              {/* Quick Actions */}
              <div style={{ marginBottom: 'var(--space-xl)' }}>
                <h3 style={{ marginBottom: 'var(--space-md)' }}>Quick Actions</h3>
                <div className="grid grid-4">
                  <button className="card" style={{ textAlign: 'center', padding: 'var(--space-lg)', cursor: 'pointer' }}>
                    <Plus size={32} color="var(--primary)" style={{ marginBottom: 'var(--space-sm)' }} />
                    <p style={{ marginBottom: 0 }}>Add Resource</p>
                  </button>
                  <button className="card" style={{ textAlign: 'center', padding: 'var(--space-lg)', cursor: 'pointer' }}>
                    <BookOpen size={32} color="var(--primary)" style={{ marginBottom: 'var(--space-sm)' }} />
                    <p style={{ marginBottom: 0 }}>Create Program</p>
                  </button>
                  <button className="card" style={{ textAlign: 'center', padding: 'var(--space-lg)', cursor: 'pointer' }}>
                    <Users size={32} color="var(--primary)" style={{ marginBottom: 'var(--space-sm)' }} />
                    <p style={{ marginBottom: 0 }}>Manage Users</p>
                  </button>
                  <button className="card" style={{ textAlign: 'center', padding: 'var(--space-lg)', cursor: 'pointer' }}>
                    <BarChart3 size={32} color="var(--primary)" style={{ marginBottom: 'var(--space-sm)' }} />
                    <p style={{ marginBottom: 0 }}>View Reports</p>
                  </button>
                </div>
              </div>

              {/* Recent Activity & Resources */}
              <div className="grid grid-2">
                <div>
                  <h3 style={{ marginBottom: 'var(--space-md)' }}>Recent Activity</h3>
                  <div className="card">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} style={{ 
                        padding: 'var(--space-md) 0', 
                        borderBottom: '1px solid var(--border)',
                        display: 'flex',
                        justifyContent: 'space-between'
                      }}>
                        <div>
                          <p style={{ marginBottom: '4px', fontWeight: '500' }}>{activity.action}</p>
                          <p style={{ marginBottom: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{activity.user}</p>
                        </div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{activity.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 style={{ marginBottom: 'var(--space-md)' }}>Top Resources</h3>
                  <div className="card">
                    {resources.map((resource) => (
                      <div key={resource.id} style={{ 
                        padding: 'var(--space-md) 0', 
                        borderBottom: '1px solid var(--border)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        <div>
                          <p style={{ marginBottom: '4px', fontWeight: '500' }}>{resource.title}</p>
                          <span className="badge badge-info">{resource.category}</span>
                        </div>
                        <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                          {resource.views} views
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'resources' && (
            <>
              <div className="dashboard-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h1>Manage Resources</h1>
                    <p>Add, edit, and manage health and wellness resources</p>
                  </div>
                  <button className="btn btn-primary">
                    <Plus size={18} /> Add Resource
                  </button>
                </div>
              </div>

              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Views</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {resources.map((resource) => (
                      <tr key={resource.id}>
                        <td>{resource.title}</td>
                        <td><span className="badge badge-info">{resource.category}</span></td>
                        <td>{resource.views}</td>
                        <td><span className="badge badge-success">{resource.status}</span></td>
                        <td>
                          <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                            <button className="btn btn-secondary" style={{ padding: 'var(--space-xs)', cursor: 'pointer' }}>
                              <Eye size={16} />
                            </button>
                            <button className="btn btn-secondary" style={{ padding: 'var(--space-xs)', cursor: 'pointer' }}>
                              <Edit size={16} />
                            </button>
                            <button className="btn btn-secondary" style={{ padding: 'var(--space-xs)', cursor: 'pointer', color: 'var(--error)' }}>
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === 'programs' && (
            <>
              <div className="dashboard-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h1>Manage Programs</h1>
                    <p>Create and manage wellness programs</p>
                  </div>
                  <button className="btn btn-primary">
                    <Plus size={18} /> Create Program
                  </button>
                </div>
              </div>

              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Program Name</th>
                      <th>Enrolled</th>
                      <th>Rating</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {programs.map((program) => (
                      <tr key={program.id}>
                        <td>{program.name}</td>
                        <td>{program.enrolled} students</td>
                        <td>{program.rating} ⭐</td>
                        <td><span className="badge badge-success">{program.status}</span></td>
                        <td>
                          <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                            <button className="btn btn-secondary" style={{ padding: 'var(--space-xs)', cursor: 'pointer' }}>
                              <Eye size={16} />
                            </button>
                            <button className="btn btn-secondary" style={{ padding: 'var(--space-xs)', cursor: 'pointer' }}>
                              <Edit size={16} />
                            </button>
                            <button className="btn btn-secondary" style={{ padding: 'var(--space-xs)', cursor: 'pointer', color: 'var(--error)' }}>
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === 'users' && (
            <>
              <div className="dashboard-header">
                <h1>User Management</h1>
                <p>Manage student and admin accounts</p>
              </div>
              <div className="card" style={{ padding: 'var(--space-2xl)', textAlign: 'center' }}>
                <Users size={64} color="var(--text-secondary)" style={{ marginBottom: 'var(--space-md)' }} />
                <h3>User Management</h3>
                <p style={{ color: 'var(--text-secondary)' }}>User management features coming soon</p>
              </div>
            </>
          )}

          {activeTab === 'analytics' && (
            <>
              <div className="dashboard-header">
                <h1>Analytics & Reports</h1>
                <p>View detailed usage metrics and reports</p>
              </div>
              <div className="card" style={{ padding: 'var(--space-2xl)', textAlign: 'center' }}>
                <TrendingUp size={64} color="var(--text-secondary)" style={{ marginBottom: 'var(--space-md)' }} />
                <h3>Analytics Dashboard</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Advanced analytics features coming soon</p>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  )
}

export default AdminDashboard
