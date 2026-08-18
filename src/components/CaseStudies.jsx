import React, { useState } from 'react';

const caseStudies = [
  {
    id: 'banking',
    sector: 'Global Asset Management',
    client: 'Tier-1 European Investment Institution ($85B AUM)',
    title: 'Sovereign Algorithmic Portfolio Risk & Stress-Testing Architecture',
    challenge: 'Portfolio managers spent 65% of analytical hours manually aggregating disparate credit ratings, geopolitical risk filings, and macroeconomic telemetry. Existing commercial AI tools violated stringent Swiss and EU data residency mandates.',
    intervention: 'UNAI engineered a zero-trust, private sovereign LLM cluster with deterministic financial calculation harnesses. PMs interrogate live cross-asset exposures in natural language while maintaining 100% mathematical auditability.',
    metrics: [
      { label: 'Time to Model Stress Scenario', value: '4 mins', subtext: 'Down from 3.5 days' },
      { label: 'Analyst Productivity Uplift', value: '+310%', subtext: 'Measured across 140 PMs' },
      { label: 'Data Residency Compliance', value: '100%', subtext: 'FINMA and GDPR certified' }
    ],
    quote: {
      text: "UNAI didn't sell us a black-box miracle. They built an auditable intelligence apparatus that our risk committee and regulators fully trust, freeing our senior managers to focus entirely on alpha generation.",
      author: 'Chief Investment Officer',
      affiliation: 'Zurich Asset Management Group'
    }
  },
  {
    id: 'pharma',
    sector: 'Global Biopharma',
    client: 'Multinational Oncology & Rare Disease Pioneer',
    title: 'Clinical Trial Evidence Synthesis & Regulatory Dossier Engine',
    challenge: 'Synthesizing thousands of multi-country clinical trial patient records, adverse event logs, and toxicological studies for FDA/EMA filing created massive multi-million dollar patent cliff delays.',
    intervention: 'We architected a human-in-the-loop multi-agent synthesis engine with semantic citation tracing. Every drafted paragraph maps directly to verifiable clinical records, enabling chief medical officers to validate dossiers with instant click-to-source traceability.',
    metrics: [
      { label: 'Filing Preparation Horizon', value: '7 Weeks', subtext: 'Reduced from 9 Months' },
      { label: 'Citation Hallucination Rate', value: '0.00%', subtext: 'Guaranteed via deterministic citation graph' },
      { label: 'Patent Window Value Preserved', value: '$84M', subtext: 'In earlier commercial market entry' }
    ],
    quote: {
      text: "The precision is extraordinary. In biopharma, a single unverified claim can halt a multi-billion dollar program. UNAI delivered speed without compromising a single ounce of scientific rigor.",
      author: 'EVP of Regulatory Affairs',
      affiliation: 'Global Oncology Enterprise'
    }
  },
  {
    id: 'logistics',
    sector: 'Global Supply Chain & Freight',
    client: 'Intercontinental Logistics & Container Fleet Operator',
    title: 'Autonomous Maritime Disruption & Port Congestion Routing',
    challenge: 'Geopolitical canal closures and weather anomalies caused severe demurrage penalties and stranded cargo, with dispatchers relying on fragmented phone calls and outdated manifests.',
    intervention: 'Deployed a real-time predictive agentic coordinator synthesizing satellite telemetry, port labor strikes, and customs queue velocities to simulate alternative multimodal corridors before bottlenecks materialize.',
    metrics: [
      { label: 'Demurrage Penalty Reduction', value: '$38.5M', subtext: 'Direct cash savings in year one' },
      { label: 'Rerouting Latency', value: '<15 Mins', subtext: 'Down from 18+ hours' },
      { label: 'Fuel & Emissions Efficiency', value: '+14.2%', subtext: 'Optimized speed-to-berth algorithms' }
    ],
    quote: {
      text: "Our dispatchers went from firefighting crises to proactively orchestrating entire supply routes days before disruptions hit global headlines.",
      author: 'Chief Operating Officer',
      affiliation: 'Rotterdam Maritime Logistics'
    }
  }
];

export default function CaseStudies({ onOpenModal }) {
  const [selectedCase, setSelectedCase] = useState(caseStudies[0].id);
  const activeCase = caseStudies.find((c) => c.id === selectedCase) || caseStudies[0];

  return (
    <section id="case-studies" className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ maxWidth: '780px', marginBottom: '3.5rem' }}>
          <div className="section-tag">
            <span>03 / Proven Enterprise Impact</span>
          </div>
          <h2 className="section-title">
            Executive Case Studies & Strategic ROI
          </h2>
          <p className="section-desc">
            Measurable balance-sheet transformations delivered for institutions operating under the world's most demanding regulatory and operational conditions.
          </p>
        </div>

        {/* Case Study Selector Tabs */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          overflowX: 'auto',
          paddingBottom: '1rem',
          marginBottom: '2.5rem'
        }}>
          {caseStudies.map((study) => {
            const isSelected = study.id === selectedCase;
            return (
              <button
                key={study.id}
                onClick={() => setSelectedCase(study.id)}
                style={{
                  padding: '0.85rem 1.5rem',
                  backgroundColor: isSelected ? 'var(--ink-950)' : '#ffffff',
                  color: isSelected ? '#ffffff' : 'var(--ink-800)',
                  border: '1px solid',
                  borderColor: isSelected ? 'var(--ink-950)' : 'var(--border-medium)',
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  whiteSpace: 'nowrap',
                  transition: 'all var(--transition-fast)'
                }}
              >
                {study.sector}
              </button>
            );
          })}
        </div>

        {/* Active Case Study Presentation */}
        <div className="grid-card animate-fade" key={activeCase.id} style={{ padding: '3.5rem' }}>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.25rem' }}>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              color: 'var(--accent-navy)',
              letterSpacing: '0.08em'
            }}>
              Client Sector: {activeCase.sector}
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--ink-400)', fontWeight: 500 }}>
              {activeCase.client}
            </div>
          </div>

          <h3 style={{
            fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)',
            fontWeight: 800,
            color: 'var(--ink-950)',
            marginBottom: '2.5rem',
            lineHeight: 1.2
          }}>
            {activeCase.title}
          </h3>

          {/* Challenge & Solution Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
            marginBottom: '3rem',
            paddingBottom: '2.5rem',
            borderBottom: '1px solid var(--border-light)'
          }}>
            <div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: 'var(--ink-400)',
                letterSpacing: '0.08em',
                marginBottom: '0.5rem'
              }}>
                The Institutional Challenge
              </div>
              <p style={{ fontSize: '1.05rem', color: 'var(--ink-700)', lineHeight: 1.7 }}>
                {activeCase.challenge}
              </p>
            </div>

            <div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                color: 'var(--accent-blue)',
                letterSpacing: '0.08em',
                marginBottom: '0.5rem'
              }}>
                The UNAI Strategic Intervention
              </div>
              <p style={{ fontSize: '1.05rem', color: 'var(--ink-700)', lineHeight: 1.7 }}>
                {activeCase.intervention}
              </p>
            </div>
          </div>

          {/* Quantified Metrics */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.5rem',
            marginBottom: '3rem'
          }}>
            {activeCase.metrics.map((m, idx) => (
              <div key={idx} style={{
                padding: '1.5rem',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-sm)'
              }}>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '2.25rem',
                  fontWeight: 800,
                  color: 'var(--ink-950)',
                  lineHeight: 1
                }}>
                  {m.value}
                </div>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--ink-800)', marginTop: '0.5rem' }}>
                  {m.label}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--ink-400)', marginTop: '0.25rem' }}>
                  {m.subtext}
                </div>
              </div>
            ))}
          </div>

          {/* Testimonial Quote */}
          <div style={{
            padding: '2rem 2.5rem',
            backgroundColor: '#ffffff',
            borderLeft: '3px solid var(--ink-950)',
            borderTop: '1px solid var(--border-light)',
            borderRight: '1px solid var(--border-light)',
            borderBottom: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-sm)'
          }}>
            <p style={{
              fontSize: '1.15rem',
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              color: 'var(--ink-800)',
              lineHeight: 1.6,
              marginBottom: '1rem'
            }}>
              "{activeCase.quote.text}"
            </p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--ink-950)' }}>
                {activeCase.quote.author},
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--ink-500)' }}>
                {activeCase.quote.affiliation}
              </span>
            </div>
          </div>

          {/* Bottom Action */}
          <div style={{ marginTop: '2.5rem', textAlign: 'right' }}>
            <button
              onClick={() => onOpenModal(`Deep-Dive Request: ${activeCase.title}`)}
              className="btn btn-secondary"
            >
              Request Full Case Study Dossier & Architecture Deck
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
