import React, { useState } from 'react';

const caseStudiesList = [
  {
    id: 1,
    title: 'Startup Growth Transformation',
    clientType: 'B2B SaaS Startup',
    categories: ['Marketing', 'Strategy', 'AI'],
    challenge: 'Low user acquisition, no digital presence, undefined go-to-market strategy.',
    solution: 'AI-driven SEO strategy, targeted social media campaigns, landing page optimization, and weekly growth analytics.',
    result: '0 to 10,000+ active users in 6 months; 3x increase in organic traffic; 40% reduction in customer acquisition cost.',
    servicesUsed: 'Digital Marketing, AI & Automation, Business Strategy',
    metrics: [
      { label: 'Active Users', value: '10,000+' },
      { label: 'Organic Traffic', value: '3x Boost' },
      { label: 'CAC Reduction', value: '-40%' }
    ]
  },
  {
    id: 2,
    title: 'Mobile App Development',
    clientType: 'Consumer Tech Company',
    categories: ['Software'],
    challenge: 'Needed a full-stack mobile application with backend API, payment gateway, and admin dashboard.',
    solution: 'End-to-end mobile app development on React Native with Node.js backend, integrated Razorpay, built custom admin panel.',
    result: 'App launched in 14 weeks; 50,000+ downloads in 3 months; 4.6 star Play Store rating.',
    servicesUsed: 'Software Development, UI/UX Design, API Integration',
    metrics: [
      { label: 'Launch Horizon', value: '14 Weeks' },
      { label: 'Downloads in 3 Mos', value: '50,000+' },
      { label: 'Play Store Rating', value: '4.6 ★' }
    ]
  },
  {
    id: 3,
    title: 'AI Chatbot for Enterprise',
    clientType: 'Mid-size E-Commerce Company',
    categories: ['AI', 'Software'],
    challenge: 'Customer support team overwhelmed; 80% of queries were repetitive.',
    solution: 'Custom AI chatbot using GPT API, trained on product catalog and FAQs, integrated with WhatsApp and website.',
    result: '70% reduction in support tickets; 24/7 customer service coverage; 20% increase in conversion rate.',
    servicesUsed: 'AI & Innovation Consulting, Software Development',
    metrics: [
      { label: 'Support Tickets', value: '-70%' },
      { label: 'Service Coverage', value: '24/7 Live' },
      { label: 'Conversion Rate', value: '+20%' }
    ]
  }
];

export default function CaseStudiesSection({ onOpenBooking }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredStudies = activeFilter === 'All'
    ? caseStudiesList
    : caseStudiesList.filter((c) => c.categories.includes(activeFilter));

  return (
    <section id="case-studies" className="section-padding" style={{ backgroundColor: 'var(--bg-white)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ maxWidth: '800px', marginBottom: '3rem' }}>
          <div className="unai-tag">
            <span>Case Studies & Portfolio</span>
          </div>
          <h2 className="unai-section-title">
            Measurable Client Success & Case Portfolios
          </h2>
          <p className="unai-section-desc">
            Explore how UNAI Consultancy delivers tangible outcomes through agile software engineering, growth marketing, and AI automation.
          </p>
        </div>

        {/* Filter Bar (All | Software | Marketing | AI | Strategy) */}
        <div 
          className="case-study-filters"
          style={{
            display: 'flex',
            gap: '0.75rem',
            flexWrap: 'wrap',
            marginBottom: '3rem'
          }}
        >
          {['All', 'Software', 'Marketing', 'AI', 'Strategy'].map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                className="filter-pill-btn"
                onClick={() => setActiveFilter(filter)}
                style={{
                  padding: '0.65rem 1.35rem',
                  backgroundColor: isActive ? 'var(--primary-navy)' : '#ffffff',
                  color: isActive ? '#ffffff' : 'var(--primary-navy)',
                  border: '1px solid',
                  borderColor: isActive ? 'var(--primary-navy)' : 'var(--border-medium)',
                  borderRadius: 'var(--radius-full)',
                  cursor: 'pointer',
                  fontSize: '0.875rem',
                  fontWeight: 700,
                  transition: 'all var(--transition-fast)'
                }}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <style>{`
          @media (max-width: 600px) {
            .case-study-filters {
              justify-content: center !important;
              gap: 0.6rem !important;
            }
            .filter-pill-btn {
              padding: 0.55rem 1.1rem !important;
              fontSize: 0.825rem !important;
            }
          }
        `}</style>

        {/* Case Studies Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '2.5rem'
        }}>
          {filteredStudies.map((cs) => (
            <div key={cs.id} className="unai-card animate-in" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '2.5rem' }}>
              
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--secondary-indigo)',
                    textTransform: 'uppercase'
                  }}>
                    Case Study 0{cs.id}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-gray)', fontWeight: 600 }}>
                    {cs.clientType}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '1.25rem', lineHeight: 1.25 }}>
                  {cs.title}
                </h3>

                {/* Challenge & Solution */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <strong style={{ fontSize: '0.825rem', color: 'var(--primary-navy)', display: 'block', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Challenge:
                  </strong>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-body)', marginTop: '0.2rem', lineHeight: 1.5 }}>
                    {cs.challenge}
                  </p>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <strong style={{ fontSize: '0.825rem', color: 'var(--secondary-indigo)', display: 'block', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Our Solution:
                  </strong>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-body)', marginTop: '0.2rem', lineHeight: 1.5 }}>
                    {cs.solution}
                  </p>
                </div>

                {/* Key Metrics Strip */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '0.75rem',
                  padding: '1rem',
                  backgroundColor: 'var(--bg-offwhite)',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-sm)',
                  marginBottom: '1.5rem',
                  textAlign: 'center'
                }}>
                  {cs.metrics.map((m, idx) => (
                    <div key={idx}>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.15rem', fontWeight: 800, color: 'var(--primary-navy)' }}>
                        {m.value}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-gray)', marginTop: '0.15rem' }}>
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ fontSize: '0.8rem', color: 'var(--text-gray)', marginBottom: '1.5rem' }}>
                  <strong>Services Used:</strong> {cs.servicesUsed}
                </div>
              </div>

              <div style={{ paddingTop: '1.25rem', borderTop: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.825rem', color: 'var(--accent-cyan)', fontWeight: 700 }}>
                  Verified Case Result
                </span>
                <button
                  onClick={() => onOpenBooking(`Case Study Inquiry: ${cs.title}`)}
                  className="btn-unai-link"
                >
                  Discuss Similar Project →
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
