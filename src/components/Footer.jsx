import React, { useState } from 'react';
import unaiLogo from '../assets/unai-logo.png';

export default function Footer() {
  const [emailSub, setEmailSub] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (emailSub.trim()) {
      setSubscribed(true);
      setEmailSub('');
    }
  };

  return (
    <footer style={{ backgroundColor: 'var(--primary-navy)', color: '#ffffff', borderTop: '1px solid #1E1B4B' }}>
      <div className="container" style={{ padding: '5rem 2rem 3rem' }}>
        
        {/* 4-Column Grid (Section 12) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr 1.2fr 1.4fr',
          gap: '3rem',
          marginBottom: '4.5rem'
        }} className="footer-pdf-grid">
          
          {/* Column 1: Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <img 
                src={unaiLogo} 
                alt="UNAI Logo" 
                style={{ 
                  height: '38px', 
                  width: 'auto', 
                  objectFit: 'contain',
                  filter: 'brightness(0) invert(1)' 
                }} 
              />
              <div style={{ borderLeft: '1.5px solid rgba(255, 255, 255, 0.2)', paddingLeft: '0.65rem' }}>
                <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 800, textTransform: 'uppercase', color: 'var(--accent-cyan)' }}>
                  A Division of UNAI TECH
                </div>
              </div>
            </div>

            <p style={{ fontSize: '0.95rem', fontWeight: 600, color: '#ffffff', marginBottom: '0.75rem' }}>
              "Transforming Ideas into Intelligent Solutions"
            </p>

            <p style={{ fontSize: '0.85rem', color: '#94A3B8', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              We deliver high-impact, technology-driven consulting solutions to startups, SMEs, and enterprises across industries.
            </p>

            {/* Social Media Links */}
            <div style={{ display: 'flex', gap: '1rem', color: 'var(--accent-cyan)', fontSize: '0.85rem', fontWeight: 700 }}>
              <span style={{ cursor: 'pointer' }}>LinkedIn</span>
              <span>·</span>
              <span style={{ cursor: 'pointer' }}>Instagram</span>
              <span>·</span>
              <span style={{ cursor: 'pointer' }}>Twitter / X</span>
              <span>·</span>
              <span style={{ cursor: 'pointer' }}>YouTube</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <div style={colHeadingStyle}>Quick Links</div>
            <ul style={linkListStyle}>
              <li><a href="#home" style={linkStyle}>Home</a></li>
              <li><a href="#about" style={linkStyle}>About Us</a></li>
              <li><a href="#services" style={linkStyle}>Services</a></li>
              <li><a href="#case-studies" style={linkStyle}>Case Studies</a></li>
              <li><a href="#blog" style={linkStyle}>Blog & Insights</a></li>
              <li><a href="#careers" style={linkStyle}>Careers</a></li>
              <li><a href="#contact" style={linkStyle}>Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <div style={colHeadingStyle}>Core Services</div>
            <ul style={linkListStyle}>
              <li><a href="#services" style={linkStyle}>Software Development</a></li>
              <li><a href="#services" style={linkStyle}>IT Consulting</a></li>
              <li><a href="#services" style={linkStyle}>Digital Marketing</a></li>
              <li><a href="#services" style={linkStyle}>Interview Training</a></li>
              <li><a href="#services" style={{ ...linkStyle, color: 'var(--accent-cyan)', fontWeight: 700 }}>AI & Automation [Premium]</a></li>
              <li><a href="#services" style={{ ...linkStyle, color: '#CBD5E1', fontWeight: 600 }}>View All 10 Services →</a></li>
            </ul>
          </div>

          {/* Column 4: Contact & Newsletter */}
          <div>
            <div style={colHeadingStyle}>Get in Touch</div>
            <div style={{ fontSize: '0.875rem', color: '#CBD5E1', display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.5rem' }}>
              <div>
                <a href="mailto:contact@unaiconsultancy.com" style={{ color: 'var(--accent-cyan)', textDecoration: 'none', fontWeight: 700 }}>
                  contact@unaiconsultancy.com
                </a>
              </div>
              <div>Chennai, Tamil Nadu, India</div>
              <div>Mon – Sat: 9:00 AM – 7:00 PM IST</div>
            </div>

            {/* Newsletter Signup */}
            <div>
              <div style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', color: '#94A3B8', marginBottom: '0.5rem' }}>
                Subscribe to Insights
              </div>

              {!subscribed ? (
                <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.4rem' }}>
                  <input
                    required
                    type="email"
                    placeholder="Your work email"
                    value={emailSub}
                    onChange={(e) => setEmailSub(e.target.value)}
                    style={{
                      flex: 1,
                      padding: '0.55rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid #334155',
                      backgroundColor: '#070a20',
                      color: '#ffffff',
                      fontSize: '0.825rem',
                      outline: 'none'
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      backgroundColor: 'var(--secondary-indigo)',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: 'var(--radius-sm)',
                      padding: '0.55rem 0.85rem',
                      fontSize: '0.825rem',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    Join
                  </button>
                </form>
              ) : (
                <div style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>
                  ✓ Thank you for subscribing!
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Bottom Legal & Copyright Strip */}
        <div style={{
          paddingTop: '2.5rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
          fontSize: '0.825rem',
          color: '#94A3B8'
        }}>
          <div>
            © 2026 UNAI Consultancy Services | A Division of UNAI TECH | All Rights Reserved
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <span style={{ color: '#E2E8F0', cursor: 'pointer' }}>Privacy Policy</span>
            <span style={{ color: '#E2E8F0', cursor: 'pointer' }}>Terms of Service</span>
            <span style={{ color: '#E2E8F0', cursor: 'pointer' }}>Cookie Policy</span>
            <span style={{ color: '#E2E8F0', cursor: 'pointer' }}>Sitemap</span>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 1000px) {
          .footer-pdf-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .footer-pdf-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}

const colHeadingStyle = {
  fontFamily: 'var(--font-mono)',
  fontSize: '0.8rem',
  fontWeight: 800,
  textTransform: 'uppercase',
  color: '#FFFFFF',
  letterSpacing: '0.08em',
  marginBottom: '1.25rem',
  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
  paddingBottom: '0.4rem'
};

const linkListStyle = {
  listStyle: 'none',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.65rem'
};

const linkStyle = {
  textDecoration: 'none',
  color: '#94A3B8',
  fontSize: '0.875rem',
  transition: 'color var(--transition-fast)'
};
