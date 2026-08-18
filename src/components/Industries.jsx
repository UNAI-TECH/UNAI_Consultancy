import React from 'react';

const industries = [
  {
    id: 'banking',
    title: 'Banking & Financial Markets',
    tagline: 'Autonomous risk modeling, fraud detection, and regulatory stress testing.',
    description: 'We enable Tier-1 banks, asset managers, and sovereign funds to run real-time stress testing, automate credit underwriting, and enforce absolute GDPR and FINMA compliance with zero data leakage.',
    stats: '94% Faster Audit Preparation',
    clients: 'Investment Banks, Asset Managers, Retail Banks'
  },
  {
    id: 'lifesciences',
    title: 'Life Sciences & Healthcare',
    tagline: 'Accelerating clinical trial dossier synthesis and evidence extraction.',
    description: 'Empowering global biopharma pioneers to synthesize multi-thousand patient trial records, draft FDA/EMA regulatory submissions, and run semantic literature extraction without hallucination risks.',
    stats: '7-Month Filing Acceleration',
    clients: 'Global BioPharma, Medical Devices, Hospital Networks'
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing & Industrial',
    tagline: 'Predictive maintenance, autonomous quality vision, and factory orchestration.',
    description: 'Modernizing legacy OT/IT environments with edge-deployed vision models, dynamic equipment failure forecasting, and autonomous production scheduling across multi-country plant networks.',
    stats: '28% Reduction in Unplanned Downtime',
    clients: 'Automotive OEMs, Aerospace, Heavy Machinery'
  },
  {
    id: 'energy',
    title: 'Energy, Resources & Utilities',
    tagline: 'Grid load balancing, renewable forecasting, and asset risk telemetry.',
    description: 'Deploying deterministic optimization algorithms that predict multi-source power generation spikes, automate sub-station anomaly detection, and optimize carbon trading portfolio margins.',
    stats: '$44M Annualized Efficiency Gains',
    clients: 'Power Grids, Renewable Operators, Oil & Gas Majors'
  },
  {
    id: 'retail',
    title: 'Retail & Consumer Goods',
    tagline: 'Hyper-personalized merchandising and real-time inventory re-balancing.',
    description: 'Transforming consumer retail operations with predictive supply-chain demand sensing, dynamic localized pricing engines, and human-in-the-loop customer resolution platforms.',
    stats: '3.6x Inventory Turnaround Velocity',
    clients: 'Global Supermarkets, Luxury Brands, E-Commerce'
  },
  {
    id: 'communications',
    title: 'Communications & Technology',
    tagline: 'Network traffic intelligence, spectrum optimization, and sovereign security.',
    description: 'Engineering intelligent orchestration platforms for telecom providers and cloud infrastructure operators to autonomously resolve network bottlenecks and defend sovereign data boundaries.',
    stats: '99.999% SLA Uptime Defense',
    clients: 'Telcos, Satellite Operators, Cloud Service Providers'
  }
];

export default function Industries({ onOpenModal }) {
  return (
    <section id="industries" className="section-padding" style={{ backgroundColor: '#ffffff', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ maxWidth: '800px', marginBottom: '3.5rem' }}>
          <div className="tcs-section-tag">
            <span>Industries We Serve</span>
          </div>
          <h2 className="tcs-section-title">
            Domain-Specific Intelligence for Regulated Enterprises
          </h2>
          <p className="tcs-section-desc">
            Generic AI models fail in complex corporate environments. We embed deep industry context, regulatory taxonomies, and bespoke compliance rules directly into your sector architectures.
          </p>
        </div>

        {/* Industry Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '2rem'
        }}>
          {industries.map((ind) => (
            <div key={ind.id} className="tcs-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              
              <div>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: 'var(--tcs-navy-800)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '0.75rem'
                }}>
                  {ind.clients}
                </div>

                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--tcs-navy-950)', marginBottom: '0.5rem' }}>
                  {ind.title}
                </h3>

                <p style={{
                  fontSize: '0.95rem',
                  fontFamily: 'var(--font-editorial)',
                  fontStyle: 'italic',
                  color: 'var(--tcs-navy-700)',
                  marginBottom: '1rem',
                  lineHeight: 1.45
                }}>
                  "{ind.tagline}"
                </p>

                <p style={{ fontSize: '0.9rem', color: 'var(--text-body)', lineHeight: 1.6, marginBottom: '1.75rem' }}>
                  {ind.description}
                </p>
              </div>

              <div style={{
                paddingTop: '1.25rem',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  fontWeight: 800,
                  color: 'var(--tcs-navy-900)'
                }}>
                  {ind.stats}
                </div>

                <button
                  onClick={() => onOpenModal(`Industry Briefing: ${ind.title}`)}
                  className="tcs-btn-link"
                >
                  Sector Solutions →
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
