import React from 'react';

export default function Hero({ onOpenBooking }) {
  return (
    <section id="home" style={{ backgroundColor: 'var(--bg-white)', position: 'relative', overflow: 'hidden', borderBottom: '1px solid var(--border-light)' }}>
      
      {/* Background Graphic Accent */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '45%',
        height: '100%',
        background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.04) 0%, rgba(6, 182, 212, 0.08) 100%)',
        borderLeft: '1px solid rgba(11, 15, 47, 0.04)',
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ padding: '5rem 2rem 4rem', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '880px' }}>
          
          <div className="unai-tag">
            <span>A Division of UNAI TECH</span>
            <span style={{ opacity: 0.4 }}>/</span>
            <span>Corporate Consulting</span>
          </div>

          <h1 style={{
            fontSize: 'clamp(2.4rem, 4.8vw, 4.1rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-0.035em',
            color: 'var(--primary-navy)',
            marginBottom: '1.5rem'
          }}>
            Empowering Businesses with <span style={{
              background: 'linear-gradient(135deg, #4F46E5 0%, #06B6D4 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Next-Gen Consulting</span> & Digital Solutions
          </h1>

          <p style={{
            fontSize: '1.25rem',
            lineHeight: 1.65,
            color: 'var(--text-body)',
            maxWidth: '740px',
            marginBottom: '2.5rem'
          }}>
            At UNAI Consultancy Services, we help startups, enterprises, and individuals accelerate growth through technology, strategy, and innovation.
          </p>

          {/* Action CTAs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.25rem', marginBottom: '3.5rem' }}>
            <a 
              href="#services" 
              className="btn-unai btn-unai-primary"
              style={{ padding: '1rem 2.25rem', fontSize: '1rem' }}
            >
              Get Started →
            </a>
            
            <button
              onClick={() => onOpenBooking('Hero Discovery Consultation')}
              className="btn-unai btn-unai-secondary"
              style={{ padding: '1rem 2.25rem', fontSize: '1rem' }}
            >
              Book Free Consultation
            </button>
          </div>

        </div>

        {/* 3.2 About Preview Strip (Exact copy from PDF) */}
        <div style={{
          padding: '1.75rem 2.25rem',
          backgroundColor: 'var(--bg-offwhite)',
          borderLeft: '4px solid var(--secondary-indigo)',
          borderTop: '1px solid var(--border-light)',
          borderRight: '1px solid var(--border-light)',
          borderBottom: '1px solid var(--border-light)',
          borderRadius: 'var(--radius-sm)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem'
        }}>
          <div style={{ maxWidth: '850px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--secondary-indigo)', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
              Bridging Ideas & Execution
            </div>
            <p style={{ fontSize: '1rem', color: 'var(--text-rich-dark)', fontWeight: 500, lineHeight: 1.6 }}>
              UNAI Consultancy Services, a part of UNAI TECH, is a modern consulting firm delivering cutting-edge solutions in technology, business strategy, and digital transformation. We bridge the gap between ideas and execution — from concept to launch, from strategy to scale.
            </p>
          </div>

          <a href="#about" className="btn-unai-link" style={{ whiteSpace: 'nowrap' }}>
            Learn About Our Vision →
          </a>
        </div>

      </div>
    </section>
  );
}
