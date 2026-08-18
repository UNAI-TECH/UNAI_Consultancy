import React, { useState, useEffect } from 'react';
import unaiLogo from '../assets/unai-logo.png';

export default function Navbar({ onOpenBooking, onOpenSearch }) {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeDropdown = () => setActiveDropdown(null);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 200,
        backgroundColor: '#ffffff',
        boxShadow: isScrolled ? 'var(--shadow-md)' : 'none',
        borderBottom: '1px solid var(--border-light)',
        transition: 'all var(--transition-normal)'
      }}
      onMouseLeave={closeDropdown}
    >
      {/* 1. Top Utility Header */}
      <div style={{
        backgroundColor: 'var(--primary-navy)',
        color: '#ffffff',
        fontSize: '0.775rem',
        padding: '0.4rem 0'
      }} className="navbar-top-strip">
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>A Division of UNAI TECH</span>
            <span style={{ opacity: 0.4 }}>|</span>
            <span style={{ color: '#E2E8F0' }}>Chennai, Tamil Nadu, India</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <a href="mailto:contact@unaiconsultancy.com" style={{ color: '#E2E8F0', textDecoration: 'none' }}>
              contact@unaiconsultancy.com
            </a>
            <span style={{ opacity: 0.4 }}>|</span>
            <a href="#careers" style={{ color: '#E2E8F0', textDecoration: 'none' }}>Careers</a>
            <a href="#blog" style={{ color: '#E2E8F0', textDecoration: 'none' }}>Blog</a>
          </div>
        </div>
      </div>

      {/* 2. Main Nav Bar */}
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '80px' }}>
        
        {/* Brand Mark with Un.Ai Logo */}
        <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <img 
            src={unaiLogo} 
            alt="UNAI Logo" 
            style={{ 
              height: '38px', 
              width: 'auto', 
              objectFit: 'contain',
              display: 'block' 
            }} 
          />
          <div style={{ display: 'flex', flexDirection: 'column', borderLeft: '1.5px solid var(--border-medium)', paddingLeft: '0.75rem' }}>
            <span style={{
              fontSize: '0.825rem',
              fontFamily: 'var(--font-mono)',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--primary-navy)',
              lineHeight: 1.2
            }}>
              Consultancy Services
            </span>
            <span style={{ fontSize: '0.675rem', color: 'var(--secondary-indigo)', letterSpacing: '0.01em', fontWeight: 600 }}>
              Transforming Ideas into Intelligent Solutions
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav style={{ display: 'none', alignItems: 'center', gap: '1.75rem', height: '100%' }} className="desktop-menu">
          <a href="#home" style={mainNavLinkStyle}>Home</a>
          <a href="#about" style={mainNavLinkStyle}>About Us</a>
          
          {/* Services Dropdown */}
          <div 
            style={navItemStyle}
            onMouseEnter={() => setActiveDropdown('services')}
          >
            <a href="#services" style={activeDropdown === 'services' ? navActiveLinkStyle : mainNavLinkStyle}>
              Services ▾
            </a>
          </div>

          <a href="#industries" style={mainNavLinkStyle}>Industries</a>
          <a href="#case-studies" style={mainNavLinkStyle}>Case Studies</a>
          <a href="#testimonials" style={mainNavLinkStyle}>Testimonials</a>
          <a href="#blog" style={mainNavLinkStyle}>Blog</a>
          <a href="#careers" style={mainNavLinkStyle}>Careers</a>
          <a href="#contact" style={mainNavLinkStyle}>Contact</a>
        </nav>

        {/* Actions */}
        <div style={{ display: 'none', alignItems: 'center', gap: '1rem' }} className="desktop-cta">
          <button
            onClick={onOpenSearch}
            aria-label="Search UNAI"
            style={{
              background: 'none',
              border: '1px solid var(--border-medium)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.5rem 0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'var(--text-gray)',
              fontSize: '0.825rem',
              cursor: 'pointer'
            }}
          >
            <span>Search</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--secondary-indigo)', fontWeight: 700 }}>⌘K</span>
          </button>

          <button
            onClick={() => onOpenBooking('General Consultation')}
            className="btn-unai btn-unai-primary"
            style={{ padding: '0.65rem 1.35rem', fontSize: '0.85rem' }}
          >
            Book Free Consultation
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
          className="mobile-btn"
          style={{
            display: 'none',
            background: 'none',
            border: '1px solid var(--primary-navy)',
            color: 'var(--primary-navy)',
            padding: '0.5rem 0.85rem',
            fontWeight: 700,
            fontSize: '0.85rem',
            borderRadius: 'var(--radius-sm)'
          }}
        >
          {mobileOpen ? 'Close ✕' : 'Menu ☰'}
        </button>

      </div>

      {/* Services Mega Dropdown (All 10 Services from Document) */}
      {activeDropdown === 'services' && (
        <div 
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            width: '100%',
            backgroundColor: '#ffffff',
            borderTop: '3px solid var(--secondary-indigo)',
            borderBottom: '1px solid var(--border-medium)',
            boxShadow: 'var(--shadow-lift)',
            padding: '2.5rem 0 3rem',
            zIndex: 190
          }}
          className="animate-in"
          onMouseEnter={() => setActiveDropdown('services')}
          onMouseLeave={closeDropdown}
        >
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr 1fr', gap: '2.5rem' }}>
              
              <div style={{ borderRight: '1px solid var(--border-light)', paddingRight: '2rem' }}>
                <div className="unai-tag">End-to-End Solutions</div>
                <h4 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '0.75rem' }}>
                  Our 10 Core Practices
                </h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-gray)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  From startup incubation to enterprise AI adoption, we deliver strategy, software engineering, marketing, and operational excellence.
                </p>
                <a href="#services" onClick={closeDropdown} className="btn-unai-link">
                  View Full Services Breakdown →
                </a>
              </div>

              <div>
                <div style={megaMenuHeading}>Technology & Engineering</div>
                <ul style={megaMenuList}>
                  <li><a href="#services" onClick={closeDropdown} style={megaMenuLink}>01. Software Development</a></li>
                  <li><a href="#services" onClick={closeDropdown} style={megaMenuLink}>02. IT Consulting & Digital Transformation</a></li>
                  <li><a href="#services" onClick={closeDropdown} style={megaMenuLink}>06. Data Analytics & Business Intelligence</a></li>
                  <li><a href="#services" onClick={closeDropdown} style={{ ...megaMenuLink, color: 'var(--secondary-indigo)', fontWeight: 700 }}>10. AI & Innovation Consulting [Premium]</a></li>
                </ul>
              </div>

              <div>
                <div style={megaMenuHeading}>Strategy & Growth</div>
                <ul style={megaMenuList}>
                  <li><a href="#services" onClick={closeDropdown} style={megaMenuLink}>03. Business & Strategy Consulting</a></li>
                  <li><a href="#services" onClick={closeDropdown} style={megaMenuLink}>04. Digital Marketing Services</a></li>
                  <li><a href="#services" onClick={closeDropdown} style={megaMenuLink}>08. Financial & Risk Consulting</a></li>
                  <li><a href="#services" onClick={closeDropdown} style={megaMenuLink}>09. Operations Consulting</a></li>
                </ul>
              </div>

              <div>
                <div style={megaMenuHeading}>People & Careers</div>
                <ul style={megaMenuList}>
                  <li><a href="#services" onClick={closeDropdown} style={megaMenuLink}>05. Interview Training & Career Services</a></li>
                  <li><a href="#services" onClick={closeDropdown} style={megaMenuLink}>07. HR & Recruitment Consulting</a></li>
                  <li><a href="#case-studies" onClick={closeDropdown} style={megaMenuLink}>Client Portfolio & Case Studies</a></li>
                  <li><a href="#careers" onClick={closeDropdown} style={megaMenuLink}>Join Our Team</a></li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div style={{
          backgroundColor: '#ffffff',
          padding: '1.5rem 2rem 2rem',
          borderBottom: '2px solid var(--primary-navy)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          <a href="#home" onClick={() => setMobileOpen(false)} style={mobileItemStyle}>Home</a>
          <a href="#about" onClick={() => setMobileOpen(false)} style={mobileItemStyle}>About Us</a>
          <a href="#services" onClick={() => setMobileOpen(false)} style={mobileItemStyle}>Our Services</a>
          <a href="#industries" onClick={() => setMobileOpen(false)} style={mobileItemStyle}>Industries We Serve</a>
          <a href="#case-studies" onClick={() => setMobileOpen(false)} style={mobileItemStyle}>Case Studies</a>
          <a href="#testimonials" onClick={() => setMobileOpen(false)} style={mobileItemStyle}>Testimonials</a>
          <a href="#blog" onClick={() => setMobileOpen(false)} style={mobileItemStyle}>Blog</a>
          <a href="#careers" onClick={() => setMobileOpen(false)} style={mobileItemStyle}>Careers</a>
          <a href="#contact" onClick={() => setMobileOpen(false)} style={mobileItemStyle}>Contact Us</a>
          
          <button
            onClick={() => { setMobileOpen(false); onOpenBooking('Mobile Navigation Booking'); }}
            className="btn-unai btn-unai-primary"
            style={{ width: '100%', marginTop: '0.75rem' }}
          >
            Book Free Consultation
          </button>
        </div>
      )}

      <style>{`
        @media (min-width: 1024px) {
          .desktop-menu { display: flex !important; }
          .desktop-cta { display: flex !important; }
        }
        @media (max-width: 1023px) {
          .navbar-top-strip { display: none !important; }
          .mobile-btn { display: block !important; }
        }
      `}</style>
    </header>
  );
}

const navItemStyle = {
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  cursor: 'pointer'
};

const mainNavLinkStyle = {
  color: 'var(--primary-navy)',
  textDecoration: 'none',
  fontSize: '0.9rem',
  fontWeight: 600,
  padding: '0.5rem 0.2rem',
  borderBottom: '2px solid transparent',
  transition: 'all var(--transition-fast)'
};

const navActiveLinkStyle = {
  ...mainNavLinkStyle,
  color: 'var(--secondary-indigo)',
  borderBottom: '2px solid var(--secondary-indigo)'
};

const megaMenuHeading = {
  fontFamily: 'var(--font-mono)',
  fontSize: '0.75rem',
  fontWeight: 700,
  color: 'var(--primary-navy)',
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  marginBottom: '0.75rem',
  paddingBottom: '0.35rem',
  borderBottom: '1px solid var(--border-light)'
};

const megaMenuList = {
  listStyle: 'none',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.65rem'
};

const megaMenuLink = {
  color: 'var(--text-body)',
  textDecoration: 'none',
  fontSize: '0.85rem',
  fontWeight: 500,
  transition: 'color var(--transition-fast)'
};

const mobileItemStyle = {
  color: 'var(--primary-navy)',
  textDecoration: 'none',
  fontSize: '1.05rem',
  fontWeight: 700,
  padding: '0.35rem 0'
};
