import React from 'react';

const testimonials = [
  {
    name: 'Vedagiri Venkatraman',
    role: 'Founder & CEO',
    company: 'Enterprise Venture Client',
    quote: 'UNAI Consultancy transformed our business digitally. Their team understood our vision from Day 1 and delivered beyond expectations. Highly recommended for any startup looking to scale fast.',
    rating: 5
  },
  {
    name: 'Vetha Gokul',
    role: 'Head of Growth & Marketing',
    company: 'Digital Commerce Brand',
    quote: 'Highly professional and result-driven team. Their digital marketing strategy tripled our online leads in just 60 days. Worth every rupee invested.',
    rating: 5
  },
  {
    name: 'Nehemiah Nesanathan',
    role: 'Director of Talent Acquisition',
    company: 'Institutional Education Client',
    quote: 'The interview training program was a game-changer for our campus recruits. Placement rate improved by 40%. The trainers are industry veterans who genuinely care about outcomes.',
    rating: 5
  }
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-padding" style={{ backgroundColor: 'var(--bg-offwhite)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ maxWidth: '800px', marginBottom: '3.5rem' }}>
          <div className="unai-tag">
            <span>Client Endorsements</span>
          </div>
          <h2 className="unai-section-title">
            Trusted by Founders, Executives & Educators
          </h2>
          <p className="unai-section-desc">
            Discover what our partners have to say about working with UNAI Consultancy across strategy, digital marketing, and tech consulting.
          </p>
        </div>

        {/* 3-Column Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem'
        }}>
          {testimonials.map((t, idx) => (
            <div key={idx} className="unai-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '2.5rem' }}>
              
              <div>
                {/* 5-Star Rating */}
                <div style={{ color: '#F59E0B', fontSize: '1.2rem', marginBottom: '1.25rem', letterSpacing: '0.15em' }}>
                  ★★★★★
                </div>

                <p style={{
                  fontSize: '1.05rem',
                  fontFamily: 'var(--font-editorial)',
                  fontStyle: 'italic',
                  color: 'var(--text-rich-dark)',
                  lineHeight: 1.65,
                  marginBottom: '2rem'
                }}>
                  "{t.quote}"
                </p>
              </div>

              <div style={{ paddingTop: '1.25rem', borderTop: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--unai-gradient)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  fontFamily: 'var(--font-mono)'
                }}>
                  {t.name.split(' ')[0]?.[0]}
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--primary-navy)' }}>
                    {t.name}
                  </h4>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-gray)' }}>
                    {t.role} · {t.company}
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
