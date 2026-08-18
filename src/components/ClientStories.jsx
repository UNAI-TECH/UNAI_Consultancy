import React, { useState } from 'react';

const stories = [
  {
    id: 'swiss-bank',
    sector: 'Global Asset Management',
    client: 'Tier-1 European Investment Institution ($85B AUM)',
    title: 'Autonomous Portfolio Risk Stress-Testing & Sovereign Compliance',
    challenge: 'Portfolio managers spent 65% of analytical hours manually aggregating disparate credit ratings, geopolitical risk filings, and macroeconomic telemetry. Existing commercial AI tools violated Swiss FINMA data residency laws.',
    transformation: 'UNAI engineered a zero-trust, private sovereign LLM cluster with deterministic financial calculation harnesses. PMs interrogate live cross-asset exposures in natural language while maintaining 100% mathematical auditability.',
    metrics: [
      { value: '4 mins', label: 'Stress-Testing Cycle', subtext: 'Down from 3.5 days' },
      { value: '+310%', label: 'Analyst Throughput', subtext: 'Measured across 140 PMs' },
      { value: '100%', label: 'FINMA & GDPR Compliance', subtext: 'Zero data leaves Swiss perimeter' }
    ],
    quote: "UNAI didn't sell us a black-box miracle. They built an auditable intelligence apparatus that our risk committee and regulators fully trust, freeing our senior managers to focus entirely on alpha generation.",
    executive: 'Chief Investment Officer, Zurich Asset Management Group'
  },
  {
    id: 'oncology',
    sector: 'Life Sciences & Oncology',
    client: 'Multinational BioPharma Enterprise',
    title: 'Clinical Trial Evidence Synthesis & FDA Filing Compression',
    challenge: 'Synthesizing thousands of multi-country clinical trial patient records, adverse event logs, and toxicological studies for FDA/EMA filing created massive multi-million dollar patent cliff delays.',
    transformation: 'Architected a human-in-the-loop multi-agent synthesis engine with semantic citation tracing. Every drafted paragraph maps directly to verifiable clinical records, enabling chief medical officers to validate dossiers with instant click-to-source traceability.',
    metrics: [
      { value: '7 Weeks', label: 'Filing Preparation Horizon', subtext: 'Reduced from 9 Months' },
      { value: '0.00%', label: 'Citation Hallucination Rate', subtext: 'Guaranteed via deterministic citation graph' },
      { value: '$84M', label: 'Patent Window Value Preserved', subtext: 'In earlier commercial market entry' }
    ],
    quote: "The precision is extraordinary. In biopharma, a single unverified claim can halt a multi-billion dollar program. UNAI delivered speed without compromising scientific rigor.",
    executive: 'EVP of Regulatory Affairs, Global Oncology Enterprise'
  },
  {
    id: 'maritime',
    sector: 'Global Logistics & Supply Chain',
    client: 'Intercontinental Logistics & Container Fleet Operator',
    title: 'Autonomous Maritime Disruption & Demurrage Mitigation',
    challenge: 'Geopolitical canal closures and weather anomalies caused severe demurrage penalties and stranded cargo, with dispatchers relying on fragmented phone calls and outdated manifests.',
    transformation: 'Deployed a real-time predictive agentic coordinator synthesizing satellite telemetry, port labor strikes, and customs queue velocities to simulate alternative multimodal corridors before bottlenecks materialize.',
    metrics: [
      { value: '$38.5M', label: 'Demurrage Penalty Reduction', subtext: 'Direct cash savings in year one' },
      { value: '<15 Mins', label: 'Rerouting Latency', subtext: 'Down from 18+ hours' },
      { value: '+14.2%', label: 'Fuel & Emissions Efficiency', subtext: 'Optimized speed-to-berth algorithms' }
    ],
    quote: "Our dispatchers went from firefighting crises to proactively orchestrating entire supply routes days before disruptions hit global headlines.",
    executive: 'Chief Operating Officer, Rotterdam Maritime Logistics'
  }
];

export default function ClientStories({ onOpenModal }) {
  const [activeStoryId, setActiveStoryId] = useState(stories[0].id);
  const activeStory = stories.find((s) => s.id === activeStoryId) || stories[0];

  return (
    <section id="stories" className="section-padding" style={{ backgroundColor: 'var(--bg-surface)', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ maxWidth: '800px', marginBottom: '3.5rem' }}>
          <div className="tcs-section-tag">
            <span>Stories of Transformation</span>
          </div>
          <h2 className="tcs-section-title">
            Tangible Value Created at Global Scale
          </h2>
          <p className="tcs-section-desc">
            Explore how global market leaders partner with UNAI to overcome systemic complexity, eliminate operational bottlenecks, and achieve measurable balance-sheet ROI.
          </p>
        </div>

        {/* Story Selector Bar */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          overflowX: 'auto',
          paddingBottom: '0.75rem',
          marginBottom: '2.5rem',
          borderBottom: '1px solid var(--border-subtle)'
        }}>
          {stories.map((story) => {
            const isSelected = story.id === activeStoryId;
            return (
              <button
                key={story.id}
                onClick={() => setActiveStoryId(story.id)}
                style={{
                  padding: '0.85rem 1.5rem',
                  backgroundColor: isSelected ? 'var(--tcs-navy-900)' : '#ffffff',
                  color: isSelected ? '#ffffff' : 'var(--tcs-navy-900)',
                  border: '1px solid',
                  borderColor: isSelected ? 'var(--tcs-navy-900)' : 'var(--border-card)',
                  borderRadius: 'var(--radius-xs)',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  whiteSpace: 'nowrap',
                  transition: 'all var(--transition-fast)'
                }}
              >
                {story.sector}
              </button>
            );
          })}
        </div>

        {/* Active Story Card */}
        <div className="tcs-card animate-in" key={activeStory.id} style={{ padding: '3.5rem' }}>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.25rem' }}>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              color: 'var(--tcs-navy-800)',
              letterSpacing: '0.08em'
            }}>
              Industry Sector: {activeStory.sector}
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>
              {activeStory.client}
            </div>
          </div>

          <h3 style={{
            fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)',
            fontWeight: 800,
            color: 'var(--tcs-navy-950)',
            marginBottom: '2.25rem',
            lineHeight: 1.2
          }}>
            {activeStory.title}
          </h3>

          {/* Challenge & Transformation Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
            marginBottom: '2.5rem',
            paddingBottom: '2.5rem',
            borderBottom: '1px solid var(--border-subtle)'
          }}>
            <div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                marginBottom: '0.5rem'
              }}>
                The Institutional Challenge
              </div>
              <p style={{ fontSize: '1rem', color: 'var(--text-body)', lineHeight: 1.65 }}>
                {activeStory.challenge}
              </p>
            </div>

            <div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: 'var(--tcs-navy-700)',
                marginBottom: '0.5rem'
              }}>
                The UNAI Transformation Strategy
              </div>
              <p style={{ fontSize: '1rem', color: 'var(--text-body)', lineHeight: 1.65 }}>
                {activeStory.transformation}
              </p>
            </div>
          </div>

          {/* Quantified Impact Metrics */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.5rem',
            marginBottom: '2.5rem'
          }}>
            {activeStory.metrics.map((m, idx) => (
              <div key={idx} style={{
                padding: '1.5rem',
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-xs)'
              }}>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '2.25rem',
                  fontWeight: 800,
                  color: 'var(--tcs-navy-950)',
                  lineHeight: 1
                }}>
                  {m.value}
                </div>
                <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--tcs-navy-900)', marginTop: '0.5rem' }}>
                  {m.label}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  {m.subtext}
                </div>
              </div>
            ))}
          </div>

          {/* Testimonial Quote */}
          <div style={{
            padding: '2rem 2.5rem',
            backgroundColor: '#ffffff',
            borderLeft: '3.5px solid var(--tcs-navy-900)',
            borderTop: '1px solid var(--border-subtle)',
            borderRight: '1px solid var(--border-subtle)',
            borderBottom: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-xs)'
          }}>
            <p style={{
              fontSize: '1.1rem',
              fontFamily: 'var(--font-editorial)',
              fontStyle: 'italic',
              color: 'var(--tcs-navy-950)',
              lineHeight: 1.6,
              marginBottom: '1rem'
            }}>
              "{activeStory.quote}"
            </p>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--tcs-navy-800)' }}>
              — {activeStory.executive}
            </div>
          </div>

          {/* Action CTA */}
          <div style={{ marginTop: '2.5rem', textAlign: 'right' }}>
            <button
              onClick={() => onOpenModal(`Full Transformation Dossier: ${activeStory.sector}`)}
              className="tcs-btn tcs-btn-secondary"
            >
              Request Full Case Study Dossier
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
