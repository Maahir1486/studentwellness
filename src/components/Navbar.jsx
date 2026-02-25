import { Link, useLocation } from 'react-router-dom'
import { Heart, Menu, X, User, LogOut } from 'lucide-react'
import { useState } from 'react'

function Navbar({ user, onLogout }) {
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <Heart size={28} />
          <span>StudentWell</span>
        </Link>

        <div className="navbar-links">
          <Link 
            to="/resources" 
            className={`navbar-link ${isActive('/resources') ? 'active' : ''}`}
          >
            Resources
          </Link>
          <Link 
            to="/programs" 
            className={`navbar-link ${isActive('/programs') ? 'active' : ''}`}
          >
            Programs
          </Link>
          <Link 
            to="/support" 
            className={`navbar-link ${isActive('/support') ? 'active' : ''}`}
          >
            Support
          </Link>
        </div>

        <div className="navbar-actions">
          {user ? (
            <>
              <Link 
                to={user.role === 'admin' ? '/admin' : '/student'} 
                className="btn btn-outline"
              >
                <User size={18} />
                Dashboard
              </Link>
              <button onClick={onLogout} className="btn btn-secondary">
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary">
                Login
              </Link>
              <Link to="/login" className="btn btn-primary">
                Get Started
              </Link>
            </>
          )}
        </div>

        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{ display: 'none' }}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-menu">
          <Link to="/resources" className="mobile-menu-link">Resources</Link>
          <Link to="/programs" className="mobile-menu-link">Programs</Link>
          <Link to="/support" className="mobile-menu-link">Support</Link>
          {user ? (
            <button onClick={onLogout} className="btn btn-primary" style={{ width: '100%' }}>
              Logout
            </button>
          ) : (
            <Link to="/login" className="btn btn-primary" style={{ width: '100%' }}>
              Get Started
            </Link>
          )}
        </div>
      )}

      <style>{`
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: var(--text-primary);
        }
        
        .mobile-menu {
          display: none;
        }
        
        @media (max-width: 768px) {
          .navbar-links {
            display: none;
          }
          
          .navbar-actions {
            display: none;
          }
          
          .mobile-menu-btn {
            display: block;
          }
          
          .mobile-menu {
            display: flex;
            flex-direction: column;
            padding: var(--space-lg);
            background: var(--card-bg);
            border-top: 1px solid var(--border);
          }
          
          .mobile-menu-link {
            padding: var(--space-md);
            color: var(--text-primary);
            font-weight: 500;
          }
        }
      `}</style>
    </nav>
  )
}

export default Navbar
