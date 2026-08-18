import React, { useState } from 'react';

const practicesData = [
  {
    id: 'strategy',
    number: '01',
    title: 'Enterprise AI Strategy & Capital Allocation',
    tagline: 'Moving from fragmented pilots to defensible market dominance.',
    description: 'Most enterprises suffer from "pilot purgatory"—dozens of disconnected AI experiments that drain capital without generating EBITDA impact. We define an ironclad 3-year AI roadmap aligned directly with your core balance sheet levers.',
    deliverables: [
      'Board-level AI Opportunity & Threat Landscape Assessment',
      'High-ROI Use Case Prioritization & Capital Modeling',
      'Total Cost of Ownership (TCO) & Compute Infrastructure Blueprint',
      'Make vs. Buy vs. Fine-Tune Decision Framework'
    ],
    timeline: '6 to 10 Weeks',
    stakeholders: 'CEO, CFO, Chief Strategy Officer, Board of Directors'
  },
  {
    id: 'architecture',
    number: '02',
    title: 'Sovereign & Agentic Architecture',
    tagline: 'Private, auditable AI infrastructure engineered for absolute data sanctity.',
    description: 'We design bespoke retrieval-augmented generation (RAG), private fine-tuning pipelines, and deterministic multi-agent systems that operate entirely within your enterprise security perimeter without leaking proprietary intelligence.',
    deliverables: [
      'Zero-Trust Sovereign LLM & Vector Database Architecture',
      'Deterministic Multi-Agent Orchestration Workflows',
      'Automated Evaluation & Continuous Validation Harness',
      'Latency, Token Cost & Fail-Safe Fallback Protocols'
    ],
    timeline: '12 to 24 Weeks',
    stakeholders: 'CTO, CIO, Chief Architect, Head of Engineering'
  },
  {
    id: 'human-loop',
    number: '03',
    title: 'Human-in-the-Loop Process Transformation',
    tagline: 'Augmenting high-skill professionals rather than creating fragile automation.',
    description: 'The highest economic returns come not from replacing staff, but from increasing the intellectual leverage of your most expensive knowledge workers. We redesign operational workflows so AI handles cognitive drudgery while humans retain judgment and authority.',
    deliverables: [
      'Cognitive Workflow Decomposition & Friction Mapping',
      'Human-AI Collaboration Interface Specifications',
      'Workforce Reskilling & Cognitive Transition Programs',
      'Role-Specific Performance & Velocity Metrics'
    ],
    timeline: '8 to 16 Weeks',
    stakeholders: 'COO, Head of People, Business Unit Leaders'
  },
  {
    id: 'governance',
    number: '04',
    title: 'Algorithmic Governance, Compliance & Risk',
    tagline: 'Comprehensive defense against regulatory exposure, bias, and operational failure.',
    description: 'With the EU AI Act, SEC scrutiny, and global compliance standards tightening, unauthorized or hallucination-prone AI models pose catastrophic liability risks. We institute enterprise-grade guardrails, auditable trails, and ethical boundaries.',
    deliverables: [
      'EU AI Act & Global Regulatory Compliance Matrix',
      'Hallucination Mitigation & Output Verification Filters',
      'Intellectual Property & Copyright Shield Protocols',
      'Continuous Model Bias & Drift Monitoring Framework'
    ],
    timeline: '8 to 12 Weeks',
    stakeholders: 'Chief Risk Officer, General Counsel, Chief Compliance Officer'
  },
  {
    id: 'board-briefing',
    number: '05',
    title: 'Executive Intelligence & Board Advisory',
    tagline: 'Equipping directors and C-suites with unvarnished technological clarity.',
    description: 'We deliver confidential, non-promotional briefings to corporate boards and investment committees, dissecting emerging frontier model breakthroughs, geopolitical chip supply chains, and competitor moves to inform strategic acquisitions and governance.',
    deliverables: [
      'Quarterly Executive Frontier AI Threat Briefs',
      'M&A Technical Due Diligence on AI-Native Targets',
      'Board Fiduciary Oversight Guidelines for AI Systems',
      'Crisis Simulation & Algorithmic Failure Drills'
    ],
    timeline: 'Ongoing Retainer / Quarterly',
    stakeholders: 'Board of Directors, Audit Committee, Managing Partners'
  }
];

export default function Practices({ onOpenModal }) {
  const [activeTab, setActiveTab] = useState('strategy');
  const activePractice = practicesData.find((p) => p.id === activeTab) || practicesData[0];

  return (
    <section id="practices" className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ maxWidth: '780px', marginBottom: '3.5rem' }}>
          <div className="section-tag">
            <span>01 / Core Capabilities</span>
          </div>
          <h2 className="section-title">
            Advisory Practices Designed for Enterprise Reality
          </h2>
          <p className="section-desc">
            We reject off-the-shelf generalized consulting templates. Every UNAI practice is engineered to deliver defensible technological moat, regulatory security, and quantifiable operational leverage.
          </p>
        </div>

        {/* Practice Grid / Tabs Container */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(280px, 360px) 1fr',
          gap: '2.5rem',
          alignItems: 'start'
        }} className="practices-layout">
          
          {/* Navigation Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {practicesData.map((practice) => {
              const isSelected = practice.id === activeTab;
              return (
                <button
                  key={practice.id}
                  onClick={() => setActiveTab(practice.id)}
                  style={{
                    textAlign: 'left',
                    padding: '1.25rem 1.5rem',
                    backgroundColor: isSelected ? '#ffffff' : 'transparent',
                    border: '1px solid',
                    borderColor: isSelected ? 'var(--ink-200)' : 'transparent',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                    boxShadow: isSelected ? 'var(--shadow-card)' : 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.35rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: isSelected ? 'var(--accent-blue)' : 'var(--ink-400)'
                    }}>
                      PRACTICE {practice.number}
                    </span>
                    {isSelected && (
                      <span style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--accent-blue)'
                      }} />
                    )}
                  </div>
                  <span style={{
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    color: isSelected ? 'var(--ink-950)' : 'var(--ink-700)',
                    lineHeight: 1.3
                  }}>
                    {practice.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Detailed Content Panel */}
          <div className="grid-card animate-fade" key={activePractice.id} style={{ padding: '3rem 3rem' }}>
            
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: '0.75rem' }}>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '1rem',
                fontWeight: 700,
                color: 'var(--accent-navy)',
                letterSpacing: '0.05em'
              }}>
                PRACTICE {activePractice.number}
              </span>
              <span style={{ color: 'var(--ink-300)' }}>|</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--ink-500)', fontWeight: 500 }}>
                Horizon: {activePractice.timeline}
              </span>
            </div>

            <h3 style={{
              fontSize: '1.85rem',
              fontWeight: 800,
              color: 'var(--ink-950)',
              marginBottom: '0.75rem',
              letterSpacing: '-0.02em'
            }}>
              {activePractice.title}
            </h3>

            <p style={{
              fontSize: '1.15rem',
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              color: 'var(--accent-navy)',
              marginBottom: '1.75rem',
              lineHeight: 1.5
            }}>
              "{activePractice.tagline}"
            </p>

            <p style={{
              fontSize: '1.05rem',
              lineHeight: 1.7,
              color: 'var(--ink-700)',
              marginBottom: '2.25rem'
            }}>
              {activePractice.description}
            </p>

            {/* Key Deliverables Section */}
            <div style={{ marginBottom: '2.5rem' }}>
              <div style={{
                fontSize: '0.8rem',
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--ink-800)',
                marginBottom: '1rem'
              }}>
                Strategic Deliverables
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.85rem' }}>
                {activePractice.deliverables.map((item, idx) => (
                  <div 
                    key={idx} 
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.85rem',
                      padding: '0.85rem 1rem',
                      backgroundColor: 'var(--bg-secondary)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-light)'
                    }}
                  >
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: 'var(--accent-navy)',
                      marginTop: '0.15rem'
                    }}>
                      0{idx + 1}.
                    </span>
                    <span style={{ fontSize: '0.9rem', color: 'var(--ink-800)', fontWeight: 500, lineHeight: 1.45 }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stakeholders & CTA */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
              paddingTop: '2rem',
              borderTop: '1px solid var(--border-light)'
            }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--ink-400)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Primary Stakeholders
                </div>
                <div style={{ fontSize: '0.925rem', color: 'var(--ink-800)', fontWeight: 600, marginTop: '0.2rem' }}>
                  {activePractice.stakeholders}
                </div>
              </div>

              <button
                onClick={() => onOpenModal(`Practice Inquiry: ${activePractice.title}`)}
                className="btn btn-primary"
                style={{ padding: '0.75rem 1.5rem', fontSize: '0.875rem' }}
              >
                Inquire on this Practice
              </button>
            </div>

          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 960px) {
          .practices-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
