import React, { useState } from 'react';

const capabilityCategories = [
  {
    id: 'ai-cognitive',
    title: 'AI & Cognitive Architecture',
    subtitle: 'Strategic roadmaps, private foundation models, and deterministic multi-agent systems.',
    services: [
      {
        title: 'Enterprise AI Strategy & Capital Allocation',
        summary: 'Translating board mandates into defensible 3-year AI transformation roadmaps tied directly to corporate EBITDA levers.',
        outcomes: ['Board-level opportunity & risk matrix', 'Make vs. Buy vs. Fine-Tune framework', 'TCO & compute budgeting'],
        roiMetric: '3.4x Average ROI in Year 1'
      },
      {
        title: 'Sovereign & Private LLM Deployment',
        summary: 'Engineering isolated, zero-data-leakage model infrastructure and private vector meshes within enterprise security perimeters.',
        outcomes: ['Air-gapped compute clusters', 'Zero third-party telemetry', 'Deterministic hallucination mitigation'],
        roiMetric: '100% Data Residency Guarantee'
      },
      {
        title: 'Deterministic Multi-Agent Workflows',
        summary: 'Deploying autonomous specialized agents that handle multi-step analytical tasks with continuous human-in-the-loop oversight.',
        outcomes: ['Automated cross-system orchestration', 'Real-time telemetry & fallback triggers', 'Sub-second response pipelines'],
        roiMetric: '78% Process Cycle Compression'
      }
    ]
  },
  {
    id: 'cloud-sovereign',
    title: 'Cloud & Sovereign Data Mesh',
    subtitle: 'High-performance vector architectures, hybrid cloud fabrics, and resilient storage.',
    services: [
      {
        title: 'Enterprise Vector & Knowledge Mesh',
        summary: 'Unifying fragmented corporate documents, databases, and unstructured data into low-latency semantic indexing meshes.',
        outcomes: ['Multi-modal embedding pipelines', 'Sub-50ms hybrid search engines', 'Dynamic RBAC permission inheritance'],
        roiMetric: '92% Faster Document Retrieval'
      },
      {
        title: 'Hybrid Compute Fabric Optimization',
        summary: 'Right-sizing on-premise GPU clusters, private cloud instances, and inference routing to minimize token overhead.',
        outcomes: ['Dynamic token routing protocols', 'Inference caching & quantization', 'Compute elasticity management'],
        roiMetric: '42% Compute Cost Reduction'
      }
    ]
  },
  {
    id: 'cyber-governance',
    title: 'Cyber Defense & Algorithmic Risk',
    subtitle: 'Fiduciary compliance, EU AI Act certification, and continuous automated guardrails.',
    services: [
      {
        title: 'EU AI Act & Global Regulatory Certification',
        summary: 'Navigating stringent international AI governance standards with auditable algorithmic verification frameworks.',
        outcomes: ['High-risk system classification audit', 'Continuous logging & explainability', 'Fiduciary defense documentation'],
        roiMetric: 'Zero Regulatory Infractions'
      },
      {
        title: 'Adversarial Prompt & Model Armor',
        summary: 'Defending against prompt injection, data poisoning, model extraction, and indirect malicious payloads in production.',
        outcomes: ['Real-time input/output sanitization', 'Automated red-teaming harnesses', 'Zero-trust agent sandbox protocols'],
        roiMetric: '99.98% Threat Neutralization'
      }
    ]
  },
  {
    id: 'cognitive-ops',
    title: 'Cognitive Business Operations',
    subtitle: 'Re-engineering human workflows for high-velocity knowledge worker leverage.',
    services: [
      {
        title: 'Human-in-the-Loop Process Re-engineering',
        summary: 'Eliminating cognitive drudgery from underwriting, medical coding, legal synthesis, and procurement operations.',
        outcomes: ['Friction mapping across departments', 'Intuitive human review consoles', 'Cognitive velocity tracking'],
        roiMetric: '310% Knowledge Worker Throughput'
      },
      {
        title: 'Enterprise Change & Cognitive Upskilling',
        summary: 'Transforming institutional culture so frontline teams embrace and orchestrate intelligent tooling with confidence.',
        outcomes: ['Role-specific immersion academies', 'Adoption velocity benchmarking', 'Governance champion networks'],
        roiMetric: '94% Sustained Staff Adoption'
      }
    ]
  }
];

export default function Capabilities({ onOpenModal }) {
  const [activeCategory, setActiveCategory] = useState(capabilityCategories[0].id);
  const current = capabilityCategories.find((c) => c.id === activeCategory) || capabilityCategories[0];

  return (
    <section id="what-we-do" className="section-padding" style={{ backgroundColor: 'var(--bg-surface)', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ maxWidth: '800px', marginBottom: '3rem' }}>
          <div className="tcs-section-tag">
            <span>What We Do / Capabilities</span>
          </div>
          <h2 className="tcs-section-title">
            Enterprise Services Engineered for Fiduciary Scale
          </h2>
          <p className="tcs-section-desc">
            We deliver end-to-end consulting and engineering across every layer of the modern AI enterprise stack—from board-level capital allocation to production-grade sovereign infrastructure.
          </p>
        </div>

        {/* Category Filter Tabs (TCS Style) */}
        <div style={{
          display: 'flex',
          gap: '0.75rem',
          overflowX: 'auto',
          paddingBottom: '0.75rem',
          marginBottom: '2.5rem',
          borderBottom: '1px solid var(--border-subtle)'
        }}>
          {capabilityCategories.map((cat) => {
            const isActive = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  padding: '0.85rem 1.5rem',
                  backgroundColor: isActive ? 'var(--tcs-navy-900)' : '#ffffff',
                  color: isActive ? '#ffffff' : 'var(--tcs-navy-900)',
                  border: '1px solid',
                  borderColor: isActive ? 'var(--tcs-navy-900)' : 'var(--border-card)',
                  borderRadius: 'var(--radius-xs)',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  whiteSpace: 'nowrap',
                  transition: 'all var(--transition-fast)'
                }}
              >
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Category Description Banner */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--tcs-navy-950)', marginBottom: '0.35rem' }}>
            {current.title}
          </h3>
          <p style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>
            {current.subtitle}
          </p>
        </div>

        {/* Services Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.75rem',
          marginBottom: '3rem'
        }}>
          {current.services.map((svc, idx) => (
            <div key={idx} className="tcs-card animate-in" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              
              <div>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: 'var(--tcs-navy-700)',
                  marginBottom: '0.75rem'
                }}>
                  SERVICE 0{idx + 1}
                </div>

                <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--tcs-navy-950)', marginBottom: '0.85rem', lineHeight: 1.3 }}>
                  {svc.title}
                </h4>

                <p style={{ fontSize: '0.925rem', color: 'var(--text-body)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  {svc.summary}
                </p>

                <div style={{ marginBottom: '1.5rem' }}>
                  <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                    Enterprise Deliverables
                  </div>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    {svc.outcomes.map((item, i) => (
                      <li key={i} style={{ fontSize: '0.85rem', color: 'var(--tcs-navy-900)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500 }}>
                        <span style={{ color: 'var(--tcs-navy-700)', fontWeight: 700 }}>•</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div style={{
                paddingTop: '1.25rem',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: 'var(--tcs-navy-800)',
                  backgroundColor: 'var(--bg-tint)',
                  padding: '0.25rem 0.65rem',
                  borderRadius: 'var(--radius-xs)'
                }}>
                  {svc.roiMetric}
                </span>

                <button
                  onClick={() => onOpenModal(`Capability Inquiry: ${svc.title}`)}
                  className="tcs-btn-link"
                >
                  Consult Partner →
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div style={{
          backgroundColor: '#ffffff',
          border: '1px solid var(--border-subtle)',
          padding: '2rem 2.5rem',
          borderRadius: 'var(--radius-xs)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem'
        }}>
          <div>
            <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--tcs-navy-950)' }}>
              Looking for a custom cross-practice enterprise architecture?
            </h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              Our advisory partners design bespoke multi-year transformation programs for Global 2000 institutions.
            </p>
          </div>

          <button
            onClick={() => onOpenModal('Custom Enterprise Architecture Program')}
            className="tcs-btn tcs-btn-primary"
          >
            Request Executive Workshop
          </button>
        </div>

      </div>
    </section>
  );
}
