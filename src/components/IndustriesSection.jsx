import React from 'react';

const industryList = [
  {
    id: 'startups',
    title: 'Startups & Scale-ups',
    description: 'Strategy, tech, and growth acceleration for early to mid-stage companies.'
  },
  {
    id: 'healthcare',
    title: 'Healthcare & Medtech',
    description: 'Digital transformation, compliance, and patient-centric solutions.'
  },
  {
    id: 'finance',
    title: 'Finance & Banking (BFSI)',
    description: 'Fintech solutions, regulatory compliance, and AI-powered risk management.'
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce & Retail',
    description: 'Platform development, digital marketing, and supply chain optimization.'
  },
  {
    id: 'edtech',
    title: 'Education & EdTech',
    description: 'LMS development, online content strategy, and student placement services.'
  },
  {
    id: 'proptech',
    title: 'Real Estate & PropTech',
    description: 'CRM integration, digital marketing, and property analytics solutions.'
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing & Industry 4.0',
    description: 'IoT consulting, operational efficiency, and automation advisory.'
  },
  {
    id: 'saas',
    title: 'IT & SaaS Companies',
    description: 'Product development, DevOps, growth marketing, and team scaling.'
  }
];

export default function IndustriesSection({ onOpenBooking }) {
  return (
    <section id="industries" className="section-padding" style={{ backgroundColor: 'var(--bg-offwhite)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ maxWidth: '800px', marginBottom: '3.5rem' }}>
          <div className="unai-tag">
            <span>Industries We Serve</span>
          </div>
          <h2 className="unai-section-title">
            Tailored Consulting Solutions for Every Vertical
          </h2>
          <p className="unai-section-desc">
            We bring deep domain expertise and technological rigor to solve sector-specific challenges across 8 key industry verticals.
          </p>
        </div>

        {/* 8 Industry Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.75rem'
        }}>
          {industryList.map((ind, idx) => (
            <div key={ind.id} className="unai-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '2.25rem' }}>
              
              <div>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  color: 'var(--secondary-indigo)',
                  marginBottom: '0.85rem'
                }}>
                  VERTICAL 0{idx + 1}
                </div>

                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '0.75rem', lineHeight: 1.3 }}>
                  {ind.title}
                </h3>

                <p style={{ fontSize: '0.95rem', color: 'var(--text-body)', lineHeight: 1.6, marginBottom: '1.75rem' }}>
                  {ind.description}
                </p>
              </div>

              <div style={{ paddingTop: '1.25rem', borderTop: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-gray)', fontWeight: 600 }}>
                  Custom Advisory
                </span>
                <button
                  onClick={() => onOpenBooking(`Industry Vertical Inquiry: ${ind.title}`)}
                  className="btn-unai-link"
                >
                  Explore Practice →
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
