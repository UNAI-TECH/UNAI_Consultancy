import React, { useState, useEffect, useRef } from 'react';
import unaiLogo from '../assets/unai-logo.png';

export default function Navbar({ onOpenBooking, onOpenSearch }) {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background page scrolling when Services dropdown or mobile menu is open
  useEffect(() => {
    if (activeDropdown || mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeDropdown, mobileOpen]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };
    if (activeDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [activeDropdown]);

  const closeDropdown = () => setActiveDropdown(null);

  const handleNavClick = () => {
    setActiveDropdown(null);
    setMobileOpen(false);
  };

  return (
    <header
      ref={headerRef}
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
        padding: '0.4rem 2.5rem'
      }} className="navbar-top-strip">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <a href="mailto:contact@unaiconsultancy.com" onClick={handleNavClick} style={{ color: '#E2E8F0', textDecoration: 'none' }}>
              contact@unaiconsultancy.com
            </a>
            <span style={{ opacity: 0.4 }}>|</span>
            <a href="#careers" onClick={handleNavClick} style={{ color: '#E2E8F0', textDecoration: 'none' }}>Careers</a>
            <a href="#blog" onClick={handleNavClick} style={{ color: '#E2E8F0', textDecoration: 'none' }}>Blog</a>
          </div>
        </div>
      </div>

      {/* 2. Main Nav Bar */}
      <div className="main-navbar-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '80px', padding: '0 2.5rem', width: '100%' }}>
        
        {/* Far Left Corner: Brand Logo (UnAi | CONSULTANCY SERVICES) */}
        <a 
          href="#" 
          onClick={handleNavClick} 
          className="brand-logo-link"
          style={{ 
            textDecoration: 'none', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.85rem', 
            flexShrink: 0 
          }}
        >
          <img 
            src={unaiLogo} 
            alt="UNAI Logo" 
            className="brand-logo-img"
            style={{ 
              height: '38px', 
              width: 'auto', 
              objectFit: 'contain',
              display: 'block' 
            }} 
          />
          <div className="brand-title-box" style={{ display: 'flex', alignItems: 'center', borderLeft: '1.5px solid var(--border-medium)', paddingLeft: '0.85rem', height: '30px' }}>
            <span className="brand-title-text" style={{
              fontSize: '0.875rem',
              fontFamily: 'var(--font-mono)',
              fontWeight: 800,
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              color: 'var(--primary-navy)',
              lineHeight: 1,
              whiteSpace: 'nowrap'
            }}>
              Consultancy Services
            </span>
          </div>
        </a>

        {/* Navigation Links (Arranged across available horizontal space after logo) */}
        <nav 
          style={{ 
            display: 'none', 
            alignItems: 'center', 
            justifyContent: 'space-evenly', 
            flex: 1, 
            margin: '0 2.5rem',
            height: '100%' 
          }} 
          className="desktop-menu"
        >
          <a href="#home" onClick={handleNavClick} style={mainNavLinkStyle}>Home</a>
          <a href="#about" onClick={handleNavClick} style={mainNavLinkStyle}>About Us</a>
          
          {/* Services Dropdown */}
          <div 
            style={navItemStyle}
            onMouseEnter={() => setActiveDropdown('services')}
          >
            <a 
              href="#services" 
              onClick={(e) => {
                if (activeDropdown === 'services') {
                  closeDropdown();
                } else {
                  setActiveDropdown('services');
                }
              }} 
              style={activeDropdown === 'services' ? navActiveLinkStyle : mainNavLinkStyle}
            >
              Services ▾
            </a>
          </div>

          <a href="#industries" onClick={handleNavClick} style={mainNavLinkStyle}>Industries</a>
          <a href="#case-studies" onClick={handleNavClick} style={mainNavLinkStyle}>Case Studies</a>
          <a href="#testimonials" onClick={handleNavClick} style={mainNavLinkStyle}>Testimonials</a>
          <a href="#blog" onClick={handleNavClick} style={mainNavLinkStyle}>Blog</a>
          <a href="#careers" onClick={handleNavClick} style={mainNavLinkStyle}>Careers</a>
          <a href="#contact" onClick={handleNavClick} style={mainNavLinkStyle}>Contact</a>
        </nav>

        {/* Far Right Corner: CTA Button */}
        <div style={{ display: 'none', alignItems: 'center', flexShrink: 0 }} className="desktop-cta">
          <button
            onClick={() => { handleNavClick(); onOpenBooking('General Consultation'); }}
            className="btn-unai btn-unai-primary"
            style={{ padding: '0.65rem 1.35rem', fontSize: '0.85rem', whiteSpace: 'nowrap' }}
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
            maxHeight: 'calc(100vh - 90px)',
            overflowY: 'auto',
            backgroundColor: '#ffffff',
            borderTop: '3px solid var(--secondary-indigo)',
            borderBottom: '1px solid var(--border-medium)',
            boxShadow: 'var(--shadow-lift)',
            padding: '2.5rem 0 3rem',
            zIndex: 190
          }}
          className="animate-in"
          onMouseEnter={() => setActiveDropdown('services')}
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
                <a href="#services" onClick={handleNavClick} className="btn-unai-link">
                  View Full Services Breakdown →
                </a>
              </div>

              <div>
                <div style={megaMenuHeading}>Technology & Engineering</div>
                <ul style={megaMenuList}>
                  <li><a href="#services" onClick={handleNavClick} style={megaMenuLink}>01. Software Development</a></li>
                  <li><a href="#services" onClick={handleNavClick} style={megaMenuLink}>02. IT Consulting & Digital Transformation</a></li>
                  <li><a href="#services" onClick={handleNavClick} style={megaMenuLink}>06. Data Analytics & Business Intelligence</a></li>
                  <li><a href="#services" onClick={handleNavClick} style={{ ...megaMenuLink, color: 'var(--secondary-indigo)', fontWeight: 700 }}>10. AI & Innovation Consulting [Premium]</a></li>
                </ul>
              </div>

              <div>
                <div style={megaMenuHeading}>Strategy & Growth</div>
                <ul style={megaMenuList}>
                  <li><a href="#services" onClick={handleNavClick} style={megaMenuLink}>03. Business & Strategy Consulting</a></li>
                  <li><a href="#services" onClick={handleNavClick} style={megaMenuLink}>04. Digital Marketing Services</a></li>
                  <li><a href="#services" onClick={handleNavClick} style={megaMenuLink}>08. Financial & Risk Consulting</a></li>
                  <li><a href="#services" onClick={handleNavClick} style={megaMenuLink}>09. Operations Consulting</a></li>
                </ul>
              </div>

              <div>
                <div style={megaMenuHeading}>People & Careers</div>
                <ul style={megaMenuList}>
                  <li><a href="#services" onClick={handleNavClick} style={megaMenuLink}>05. Interview Training & Career Services</a></li>
                  <li><a href="#services" onClick={handleNavClick} style={megaMenuLink}>07. HR & Recruitment Consulting</a></li>
                  <li><a href="#case-studies" onClick={handleNavClick} style={megaMenuLink}>Client Portfolio & Case Studies</a></li>
                  <li><a href="#careers" onClick={handleNavClick} style={megaMenuLink}>Join Our Team</a></li>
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
          .main-navbar-container { padding: 0 1.25rem !important; }
        }
        @media (max-width: 768px) {
          .brand-logo-link {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 0.15rem !important;
          }
          .brand-logo-img {
            height: 30px !important;
          }
          .brand-title-box {
            border-left: none !important;
            padding-left: 0 !important;
            height: auto !important;
          }
          .brand-title-text {
            font-size: 0.65rem !important;
            letter-spacing: 0.08em !important;
            line-height: 1 !important;
          }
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
  fontSize: '0.85rem',
  fontWeight: 600,
  letterSpacing: '0.01em',
  padding: '0.5rem 0.15rem',
  borderBottom: '2px solid transparent',
  transition: 'all var(--transition-fast)',
  whiteSpace: 'nowrap'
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
