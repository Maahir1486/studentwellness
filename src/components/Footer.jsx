import { Link } from 'react-router-dom'
import { Heart, Mail, Phone, MapPin } from 'lucide-react'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <Heart size={24} />
              <span>StudentWell</span>
            </div>
            <p>
              Your trusted companion for health and wellness. We're here to support you 
              on your journey to a healthier, happier life.
            </p>
          </div>

          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/resources">Resources</Link></li>
              <li><Link to="/programs">Programs</Link></li>
              <li><Link to="/support">Support</Link></li>
              <li><Link to="/login">Login</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Resources</h4>
            <ul className="footer-links">
              <li><Link to="/resources">Mental Health</Link></li>
              <li><Link to="/resources">Fitness</Link></li>
              <li><Link to="/resources">Nutrition</Link></li>
              <li><Link to="/support">Counseling</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Contact</h4>
            <ul className="footer-links">
              <li>
                <a href="mailto:support@studentwell.edu">
                  <Mail size={14} style={{ marginRight: '8px' }} />
                  support@studentwell.edu
                </a>
              </li>
              <li>
                <a href="tel:+1234567890">
                  <Phone size={14} style={{ marginRight: '8px' }} />
                  (123) 456-7890
                </a>
              </li>
              <li>
                <span>
                  <MapPin size={14} style={{ marginRight: '8px' }} />
                  Student Health Center
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 StudentWell. All rights reserved.</p>
          <p>Designed with care for student wellness</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
