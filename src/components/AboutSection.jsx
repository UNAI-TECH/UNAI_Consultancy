import React from 'react';

const coreValues = [
  {
    title: 'Integrity',
    description: 'We operate with full transparency, honesty, and ethical conduct in every engagement.'
  },
  {
    title: 'Innovation',
    description: 'We embrace emerging technologies and creative thinking to stay ahead of the curve.'
  },
  {
    title: 'Excellence',
    description: 'We hold ourselves to the highest standards in quality, delivery, and client outcomes.'
  },
  {
    title: 'Client Success',
    description: 'Your success is our success. Every strategy we build is centered on your goals.'
  }
];

const missionPoints = [
  'Deliver high-quality consulting services that exceed client expectations',
  'Enable digital transformation for businesses of all sizes and sectors',
  'Build long-term partnerships grounded in trust, transparency, and results',
  'Continuously innovate our offerings to stay ahead of industry evolution',
  'Make world-class consulting accessible to Indian startups and global enterprises alike'
];

const leadershipTeam = [
  {
    name: 'Strategic Advisory Partner',
    role: 'Managing Director & Head of Strategy',
    bio: 'Leads enterprise consulting and growth architecture across startups and mid-market companies.'
  },
  {
    name: 'Chief Technology Consultant',
    role: 'Head of Technology & AI Practice',
    bio: 'Oversees software engineering, AI/ML adoption, and cloud infrastructure modernizations.'
  },
  {
    name: 'Principal Digital Growth Lead',
    role: 'Head of Marketing & Operations',
    bio: 'Specializes in B2B SaaS acquisition funnels, digital performance, and brand scaling.'
  },
  {
    name: 'Director of Talent & Career Prep',
    role: 'Head of HR & Career Coaching',
    bio: 'Mentors professionals and orchestrates campus placement training with leading tech firms.'
  }
];

export default function AboutSection({ onOpenBooking }) {
  return (
    <section id="about" className="section-padding" style={{ backgroundColor: 'var(--bg-white)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ maxWidth: '800px', marginBottom: '3.5rem' }}>
          <div className="unai-tag">
            <span>About UNAI Consultancy</span>
          </div>
          <h2 className="unai-section-title">
            Who We Are & What We Stand For
          </h2>
          <p className="unai-section-desc">
            Backed by UNAI TECH, we combine innovation, technology, and business intelligence to solve real-world challenges for startups, SMEs, and global enterprises.
          </p>
        </div>

        {/* 4.1 & 4.2: Who We Are & Our Story Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '2.5rem',
          marginBottom: '4.5rem'
        }}>
          <div className="unai-card">
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '1rem' }}>
              Who We Are
            </h3>
            <p style={{ fontSize: '1.025rem', color: 'var(--text-body)', lineHeight: 1.7 }}>
              UNAI Consultancy Services is a next-generation consulting firm focused on delivering high-impact solutions across industries. Backed by <strong>UNAI TECH</strong>, we combine innovation, technology, and business intelligence to solve real-world challenges. Our team comprises experienced consultants, technologists, data scientists, digital marketers, and HR specialists who work collaboratively to deliver measurable results for every client.
            </p>
          </div>

          <div className="unai-card">
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '1rem' }}>
              Our Story
            </h3>
            <p style={{ fontSize: '1.025rem', color: 'var(--text-body)', lineHeight: 1.7 }}>
              Founded as a specialized consulting arm of <strong>UNAI TECH</strong>, UNAI Consultancy Services was built to address a gap in the market — a firm that could deliver both deep technology expertise and sharp business strategy under one roof. Since our inception, we have partnered with startups, SMEs, and enterprises across India and internationally, helping them navigate digital transformation, optimize operations, and scale intelligently.
            </p>
          </div>
        </div>

        {/* 4.3 & 4.4: Vision & Mission Section */}
        <div style={{
          padding: '3rem',
          backgroundColor: 'var(--bg-offwhite)',
          border: '1px solid var(--border-light)',
          borderRadius: 'var(--radius-md)',
          marginBottom: '4.5rem'
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '3rem' }} className="vision-mission-grid">
            
            {/* Vision */}
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--secondary-indigo)', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
                Our Vision
              </div>
              <h3 style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--primary-navy)', lineHeight: 1.3, marginBottom: '1rem' }}>
                To become a global leader in consulting by empowering businesses with scalable, intelligent, and future-ready solutions.
              </h3>
              <p style={{ fontSize: '1rem', color: 'var(--text-gray)', lineHeight: 1.65 }}>
                We believe sustainable growth and lasting impact happen when strategic clarity meets cutting-edge technological execution.
              </p>
            </div>

            {/* Mission */}
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--secondary-indigo)', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>
                Our Mission
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {missionPoints.map((point, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.95rem', color: 'var(--text-rich-dark)', lineHeight: 1.5 }}>
                    <span style={{ color: 'var(--accent-cyan)', fontWeight: 800, fontSize: '1.1rem' }}>✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* 4.5: Core Values */}
        <div style={{ marginBottom: '4.5rem' }}>
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 3rem' }}>
            <div className="unai-tag">Our Guiding Principles</div>
            <h3 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-navy)' }}>
              Our Core Values
            </h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {coreValues.map((val, idx) => (
              <div key={idx} className="unai-card" style={{ padding: '2rem' }}>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  color: 'var(--secondary-indigo)',
                  marginBottom: '0.5rem'
                }}>
                  VALUE 0{idx + 1}
                </div>
                <h4 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '0.75rem' }}>
                  {val.title}
                </h4>
                <p style={{ fontSize: '0.925rem', color: 'var(--text-body)', lineHeight: 1.6 }}>
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4.6: Leadership Council */}
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '1rem', marginBottom: '2.5rem' }}>
            <div>
              <div className="unai-tag">Team & Advisors</div>
              <h3 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--primary-navy)' }}>
                Meet the Leadership
              </h3>
            </div>
            <button 
              onClick={() => onOpenBooking('Connect with Leadership')}
              className="btn-unai-link"
            >
              Request Leadership Briefing →
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.75rem' }}>
            {leadershipTeam.map((lead, idx) => (
              <div key={idx} className="unai-card" style={{ padding: '2rem' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--unai-gradient)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1rem',
                  fontWeight: 800,
                  marginBottom: '1.25rem'
                }}>
                  U{idx + 1}
                </div>

                <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '0.25rem' }}>
                  {lead.name}
                </h4>
                
                <div style={{
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--secondary-indigo)',
                  fontWeight: 700,
                  marginBottom: '1rem'
                }}>
                  {lead.role}
                </div>

                <p style={{ fontSize: '0.875rem', color: 'var(--text-body)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  {lead.bio}
                </p>

                <div style={{ paddingTop: '0.85rem', borderTop: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-gray)' }}>UNAI TECH Division</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--secondary-indigo)', fontWeight: 700, cursor: 'pointer' }}>in LinkedIn</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 850px) {
          .vision-mission-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
