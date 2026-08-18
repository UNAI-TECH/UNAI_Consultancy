import React, { useState } from 'react';

const phases = [
  {
    phase: '01',
    name: 'Diagnostic & Cognitive Mapping',
    duration: 'Weeks 1 – 4',
    objective: 'Map proprietary data assets, identify high-friction knowledge workflows, and calculate risk-adjusted economic upside.',
    activities: [
      'Deconstruct core departmental workflows into discrete cognitive sub-tasks',
      'Audit existing data silos, permissions, and residency boundaries',
      'Conduct stakeholder interviews with frontline knowledge workers and risk teams',
      'Produce the Board-level AI Transformation Business Case & Capital Model'
    ],
    gateDeliverable: 'Executive Transformation Charter & TCO Architecture'
  },
  {
    phase: '02',
    name: 'Sovereign Architecture & Guardrails',
    duration: 'Weeks 5 – 8',
    objective: 'Construct private compute perimeters, deterministic evaluation harnesses, and algorithmic compliance filters.',
    activities: [
      'Provision zero-leakage private vector databases and isolated model nodes',
      'Implement deterministic validation harnesses to eliminate hallucinations',
      'Draft institutional EU AI Act and regulatory audit logs',
      'Configure role-based access control and synthetic data sanitization'
    ],
    gateDeliverable: 'Production-Hardened Sovereign Infrastructure Baseline'
  },
  {
    phase: '03',
    name: 'Human-in-the-Loop Orchestration',
    duration: 'Weeks 9 – 16',
    objective: 'Deploy intelligent workflows to pilot units, train knowledge workers, and benchmark decision velocity gains.',
    activities: [
      'Embed agentic assistants into daily workflows with single-click audit trails',
      'Execute immersive executive and practitioner cognitive leverage training',
      'Run side-by-side comparative accuracy & throughput benchmarking',
      'Refine UX interfaces based on real-world operator cognitive feedback'
    ],
    gateDeliverable: 'Validated Pilot with Audited ROI & Staff Adoption Metrics'
  },
  {
    phase: '04',
    name: 'Enterprise Scaling & Evolution',
    duration: 'Ongoing / Quarters 2+',
    objective: 'Scale sovereign agents across business units, optimize compute costs, and establish proprietary data moats.',
    activities: [
      'Roll out phased horizontal expansion across secondary operational units',
      'Optimize token consumption and latency via localized smaller models',
      'Quarterly executive threat & frontier model evolution briefings',
      'Continuous algorithmic drift monitoring and regulatory recertification'
    ],
    gateDeliverable: 'Autonomous Operating Protocol & Enterprise Moat'
  }
];

export default function Methodology({ onOpenModal }) {
  const [activeStep, setActiveStep] = useState(0);
  const currentPhase = phases[activeStep];

  return (
    <section id="methodology" className="section-padding" style={{ backgroundColor: '#ffffff', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ maxWidth: '780px', marginBottom: '3.5rem' }}>
          <div className="section-tag">
            <span>04 / Execution Framework</span>
          </div>
          <h2 className="section-title">
            The UNAI Advisory Protocol
          </h2>
          <p className="section-desc">
            A battle-tested 4-phase transformation methodology designed to eliminate implementation risk and align technical architecture with fiduciary accountability.
          </p>
        </div>

        {/* Phase Navigation Bar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1rem',
          marginBottom: '2.5rem'
        }} className="method-grid">
          {phases.map((item, index) => {
            const isActive = index === activeStep;
            return (
              <button
                key={index}
                onClick={() => setActiveStep(index)}
                style={{
                  textAlign: 'left',
                  padding: '1.25rem 1.5rem',
                  backgroundColor: isActive ? 'var(--bg-secondary)' : 'transparent',
                  border: '1.5px solid',
                  borderColor: isActive ? 'var(--ink-950)' : 'var(--border-light)',
                  borderRadius: 'var(--radius-md)',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)'
                }}
              >
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: isActive ? 'var(--accent-blue)' : 'var(--ink-400)',
                  marginBottom: '0.35rem'
                }}>
                  PHASE {item.phase}
                </div>
                <div style={{
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: isActive ? 'var(--ink-950)' : 'var(--ink-700)',
                  lineHeight: 1.3
                }}>
                  {item.name}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--ink-400)', marginTop: '0.35rem' }}>
                  {item.duration}
                </div>
              </button>
            );
          })}
        </div>

        {/* Phase Detailed Breakdown Card */}
        <div className="grid-card animate-fade" key={currentPhase.phase} style={{ padding: '3.5rem' }}>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '1.5rem',
                fontWeight: 800,
                color: 'var(--ink-950)'
              }}>
                PHASE {currentPhase.phase}
              </span>
              <span style={{ color: 'var(--ink-300)' }}>/</span>
              <span style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--ink-800)' }}>
                {currentPhase.name}
              </span>
            </div>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: 'var(--accent-navy)',
              padding: '0.35rem 0.85rem',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-full)'
            }}>
              Timeline: {currentPhase.duration}
            </div>
          </div>

          <p style={{
            fontSize: '1.2rem',
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            color: 'var(--ink-800)',
            marginBottom: '2.5rem',
            lineHeight: 1.6
          }}>
            "{currentPhase.objective}"
          </p>

          {/* Activities list */}
          <div style={{ marginBottom: '2.5rem' }}>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: 'var(--ink-950)',
              marginBottom: '1rem'
            }}>
              Key Advisory Interventions & Workstreams
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
              {currentPhase.activities.map((act, idx) => (
                <div key={idx} style={{
                  padding: '1.25rem',
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-sm)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1rem'
                }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: 'var(--accent-blue)',
                    marginTop: '0.1rem'
                  }}>
                    0{idx + 1}.
                  </span>
                  <span style={{ fontSize: '0.925rem', color: 'var(--ink-800)', fontWeight: 500, lineHeight: 1.5 }}>
                    {act}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Deliverable Callout */}
          <div style={{
            padding: '1.5rem 2rem',
            backgroundColor: 'var(--bg-tinted-blue)',
            border: '1px solid rgba(29, 78, 216, 0.2)',
            borderRadius: 'var(--radius-sm)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem'
          }}>
            <div>
              <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--accent-navy)', letterSpacing: '0.05em' }}>
                Phase Gate Milestone Deliverable
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--ink-950)', marginTop: '0.2rem' }}>
                {currentPhase.gateDeliverable}
              </div>
            </div>

            <button
              onClick={() => onOpenModal(`Engagement Protocol Inquiry: Phase ${currentPhase.phase}`)}
              className="btn btn-primary"
              style={{ padding: '0.65rem 1.25rem', fontSize: '0.85rem' }}
            >
              Discuss Engagement Scoping
            </button>
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .method-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .method-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
