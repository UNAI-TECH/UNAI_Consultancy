import React from 'react';

const executiveCouncil = [
  {
    name: 'Dr. Elizabeth Vance, D.Phil',
    role: 'Chief Executive & Managing Partner',
    bio: 'Former Senior Partner at Global AI Advisory; D.Phil in Applied Mathematics from Oxford. Advises multinational boards on sovereign capital deployment and algorithmic strategy.',
    specialty: 'Board Strategic Governance & Capital Allocation'
  },
  {
    name: 'Marcus Thorne, JD / MBA',
    role: 'Managing Partner, Fiduciary Governance & Risk',
    bio: 'Former Deputy General Counsel at Tier-1 Investment Bank; Senior Fellow in Algorithmic Law. Leads regulatory compliance and EU AI Act institutional shielding.',
    specialty: 'Regulatory Defense & Cross-Border Sovereign Data'
  },
  {
    name: 'Dr. Arvind Narayan, Ph.D.',
    role: 'Chief Technology Architect & Principal Fellow',
    bio: 'Former Frontier AI Lab Research Lead; Ph.D. in Computer Science from Stanford. Pioneer in deterministic agent architectures and private inference topologies.',
    specialty: 'Sovereign LLMs & Multi-Agent Topologies'
  },
  {
    name: 'Claire Dubois, MSc',
    role: 'Partner, Cognitive Business Transformation',
    bio: 'Former Head of Cognitive Systems at European Aerospace. Specializes in redesigning high-value knowledge worker workflows for rapid adoption and measurable leverage.',
    specialty: 'Human-in-the-Loop Process Ergonomics'
  }
];

export default function Leadership({ onOpenModal }) {
  return (
    <section id="leadership" className="section-padding" style={{ backgroundColor: '#ffffff', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ maxWidth: '800px', marginBottom: '3.5rem' }}>
          <div className="tcs-section-tag">
            <span>About Us / Leadership</span>
          </div>
          <h2 className="tcs-section-title">
            Executive Leadership & Advisory Council
          </h2>
          <p className="tcs-section-desc">
            Our leadership combines decades of institutional advisory with frontier systems engineering. We believe transformative change requires deep human accountability at the highest level.
          </p>
        </div>

        {/* Leaders Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
          marginBottom: '3.5rem'
        }}>
          {executiveCouncil.map((leader, index) => (
            <div key={index} className="tcs-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              
              <div>
                <div style={{
                  width: '46px',
                  height: '46px',
                  backgroundColor: 'var(--tcs-navy-900)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.95rem',
                  fontWeight: 800,
                  borderRadius: 'var(--radius-xs)',
                  marginBottom: '1.25rem'
                }}>
                  {leader.name.split(' ')[1]?.[0] || 'U'}
                </div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--tcs-navy-950)', marginBottom: '0.35rem' }}>
                  {leader.name}
                </h3>

                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: 'var(--tcs-navy-700)',
                  textTransform: 'uppercase',
                  marginBottom: '1rem'
                }}>
                  {leader.role}
                </div>

                <p style={{ fontSize: '0.875rem', color: 'var(--text-body)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  {leader.bio}
                </p>
              </div>

              <div style={{
                paddingTop: '1rem',
                borderTop: '1px solid var(--border-subtle)',
                fontSize: '0.8rem',
                color: 'var(--text-muted)'
              }}>
                <strong style={{ color: 'var(--tcs-navy-900)', display: 'block', marginBottom: '0.15rem' }}>Core Focus:</strong>
                {leader.specialty}
              </div>

            </div>
          ))}
        </div>

        {/* Corporate Creed Strip */}
        <div style={{
          padding: '2.5rem 3rem',
          backgroundColor: 'var(--bg-surface)',
          borderLeft: '4px solid var(--tcs-navy-900)',
          borderTop: '1px solid var(--border-subtle)',
          borderRight: '1px solid var(--border-subtle)',
          borderBottom: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-xs)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem'
        }}>
          <div style={{ maxWidth: '720px' }}>
            <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--tcs-navy-950)', marginBottom: '0.35rem' }}>
              Building on Intelligence™ — Our Institutional Commitment
            </h4>
            <p style={{ fontSize: '0.925rem', color: 'var(--text-body)', lineHeight: 1.6 }}>
              We uphold the highest fiduciary and ethical standards, ensuring every algorithmic deployment enhances human decision-making, protects client data sovereignty, and drives sustainable enterprise growth.
            </p>
          </div>

          <button
            onClick={() => onOpenModal('Executive Advisory Meeting')}
            className="tcs-btn tcs-btn-primary"
          >
            Meet the Partners
          </button>
        </div>

      </div>
    </section>
  );
}
