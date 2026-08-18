import React from 'react';

const insightsData = [
  {
    category: 'Annual Flagship Report',
    readTime: '38 Min Read',
    title: 'The 2026 Sovereign Enterprise AI Index',
    excerpt: 'An empirical analysis of 250+ Fortune 500 AI deployments evaluating total cost of ownership (TCO), private inference economics, and data isolation strategies.',
    author: 'UNAI Research & Strategic Computing Practice',
    date: 'February 2026'
  },
  {
    category: 'Executive Monograph',
    readTime: '18 Min Read',
    title: 'The Fiduciary AI Imperative: Boardroom Oversight & Fiduciary Defense',
    excerpt: 'How corporate directors and audit committees must establish algorithmic accountability, verify non-hallucinatory workflows, and shield against EU AI Act liability.',
    author: 'Marcus Thorne, JD/MBA & Practice Council',
    date: 'January 2026'
  },
  {
    category: 'Engineering Brief',
    readTime: '22 Min Read',
    title: 'Deterministic Multi-Agent Architectures in Regulated Environments',
    excerpt: 'A technical blueprint for designing air-gapped agent networks with strict mathematical boundary validation and zero third-party telemetry leaks.',
    author: 'Dr. Arvind Narayan, Ph.D. & Systems Lab',
    date: 'January 2026'
  }
];

export default function Insights({ onOpenModal }) {
  return (
    <section id="insights" className="section-padding" style={{ backgroundColor: 'var(--bg-surface)', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ maxWidth: '800px', marginBottom: '3.5rem' }}>
          <div className="tcs-section-tag">
            <span>Perspectives & Research</span>
          </div>
          <h2 className="tcs-section-title">
            Frontier Thinking for Strategic Leadership
          </h2>
          <p className="tcs-section-desc">
            Explore unvarnished technical research, board advisory dossiers, and empirical benchmarks produced by UNAI Managing Fellows and research labs.
          </p>
        </div>

        {/* Insights Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '2rem',
          marginBottom: '3.5rem'
        }}>
          {insightsData.map((item, idx) => (
            <div key={idx} className="tcs-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--tcs-navy-800)',
                    textTransform: 'uppercase'
                  }}>
                    {item.category}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {item.readTime}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--tcs-navy-950)', lineHeight: 1.3, marginBottom: '0.85rem' }}>
                  {item.title}
                </h3>

                <p style={{ fontSize: '0.925rem', color: 'var(--text-body)', lineHeight: 1.6, marginBottom: '1.75rem' }}>
                  {item.excerpt}
                </p>
              </div>

              <div style={{
                paddingTop: '1.25rem',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--tcs-navy-900)' }}>
                    {item.author}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {item.date}
                  </div>
                </div>

                <button
                  onClick={() => onOpenModal(`Download Research: ${item.title}`)}
                  className="tcs-btn-link"
                >
                  Access Report →
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Subscribe Banner */}
        <div style={{
          backgroundColor: '#ffffff',
          border: '1px solid var(--border-subtle)',
          padding: '2.5rem',
          borderRadius: 'var(--radius-xs)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '2rem'
        }}>
          <div>
            <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--tcs-navy-950)' }}>
              Subscribe to UNAI Executive Perspectives
            </h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
              Quarterly research digests and confidential frontier briefings delivered directly to C-suite leaders.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <input
              type="email"
              placeholder="Enter corporate email address"
              style={{
                padding: '0.75rem 1rem',
                border: '1px solid var(--border-card)',
                borderRadius: 'var(--radius-xs)',
                fontSize: '0.9rem',
                minWidth: '280px',
                outline: 'none',
                fontFamily: 'var(--font-sans)'
              }}
            />
            <button
              onClick={() => onOpenModal('Newsletter Subscription')}
              className="tcs-btn tcs-btn-primary"
            >
              Subscribe
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
