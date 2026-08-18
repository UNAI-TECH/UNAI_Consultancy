import React from 'react';

const reasons = [
  {
    title: 'Startup to Enterprise Solutions',
    desc: 'We serve clients at every scale — from early-stage startups to large enterprises — with tailored strategies.'
  },
  {
    title: 'AI-Powered Approach',
    desc: 'Every solution we deliver is enhanced with AI and data intelligence for smarter decision-making.'
  },
  {
    title: 'Data-Driven Strategies',
    desc: 'Our recommendations are backed by rigorous market data, analytics, and industry research.'
  },
  {
    title: 'Global Standards Execution',
    desc: 'We operate at international quality benchmarks while staying locally relevant.'
  },
  {
    title: 'Innovation First Mindset',
    desc: 'We constantly evolve our methodology to stay ahead of technology trends.'
  }
];

export default function WhyChooseUs({ onOpenBooking }) {
  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--bg-white)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ maxWidth: '780px', marginBottom: '3.5rem' }}>
          <div className="unai-tag">
            <span>Why Choose UNAI</span>
          </div>
          <h2 className="unai-section-title">
            Engineered for Impact, Innovation & Trust
          </h2>
          <p className="unai-section-desc">
            We combine strategic rigour, deep technical capability, and AI-driven acceleration to unlock sustainable competitive moats for our clients.
          </p>
        </div>

        {/* 5 Value Pillars Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.75rem',
          marginBottom: '5rem'
        }}>
          {reasons.map((r, idx) => (
            <div key={idx} className="unai-card" style={{ padding: '2.25rem' }}>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                fontWeight: 900,
                color: 'var(--secondary-indigo)',
                marginBottom: '0.75rem'
              }}>
                0{idx + 1}.
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '0.65rem' }}>
                {r.title}
              </h3>
              <p style={{ fontSize: '0.925rem', color: 'var(--text-body)', lineHeight: 1.6 }}>
                {r.desc}
              </p>
            </div>
          ))}
        </div>

        {/* 3.5: Stats / Impact Section (Dark Navy Background Strip) */}
        <div style={{
          backgroundColor: 'var(--primary-navy)',
          color: '#ffffff',
          borderRadius: 'var(--radius-md)',
          padding: '3.5rem 2.5rem',
          marginBottom: '4.5rem',
          boxShadow: 'var(--shadow-lift)'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2.5rem',
            textAlign: 'center'
          }}>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '3.5rem', fontWeight: 800, color: '#ffffff', lineHeight: 1 }}>
                100+
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--accent-cyan)', marginTop: '0.75rem' }}>
                Projects Delivered
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '3.5rem', fontWeight: 800, color: '#ffffff', lineHeight: 1 }}>
                50+
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--accent-cyan)', marginTop: '0.75rem' }}>
                Happy Clients
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '3.5rem', fontWeight: 800, color: '#ffffff', lineHeight: 1 }}>
                10+
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--accent-cyan)', marginTop: '0.75rem' }}>
                Industries Served
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '3.5rem', fontWeight: 800, color: '#ffffff', lineHeight: 1 }}>
                95%
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--accent-cyan)', marginTop: '0.75rem' }}>
                Client Satisfaction
              </div>
            </div>
          </div>
        </div>

        {/* 3.6: CTA Banner (Indigo Gradient Background) */}
        <div style={{
          background: 'linear-gradient(135deg, #1E1B4B 0%, #4F46E5 60%, #06B6D4 100%)',
          color: '#ffffff',
          borderRadius: 'var(--radius-md)',
          padding: '3.5rem 3rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '2rem',
          boxShadow: 'var(--shadow-lg)'
        }}>
          <div style={{ maxWidth: '650px' }}>
            <h3 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', fontWeight: 800, color: '#ffffff', marginBottom: '0.65rem' }}>
              Let's build something extraordinary together.
            </h3>
            <p style={{ fontSize: '1.1rem', color: 'rgba(255, 255, 255, 0.9)' }}>
              Schedule a free 30-minute consultation with our experts today.
            </p>
          </div>

          <button
            onClick={() => onOpenBooking('30-Minute Free Discovery Call')}
            className="btn-unai btn-unai-secondary"
            style={{ padding: '1rem 2.25rem', fontSize: '1rem', fontWeight: 700 }}
          >
            Schedule Free Call →
          </button>
        </div>

      </div>
    </section>
  );
}
