import React, { useState } from 'react';

const assessmentDimensions = [
  {
    id: 'data-sovereignty',
    dimension: 'Dimension 01 / Data Sovereignty & Architecture',
    question: 'How is proprietary enterprise data structured, isolated, and ingested for algorithmic intelligence?',
    options: [
      { text: 'Fragmented across departmental silos with ad-hoc use of public cloud APIs.', score: 10 },
      { text: 'Centralized cloud data warehouse with standard RBAC, but lacking private vector storage.', score: 25 },
      { text: 'Curated data pipelines with role-level synthetic redaction and private foundation model nodes.', score: 40 },
      { text: 'Fully sovereign zero-trust data mesh with real-time vector embeddings and continuous audit logging.', score: 50 }
    ]
  },
  {
    id: 'risk-governance',
    dimension: 'Dimension 02 / Algorithmic Risk & Fiduciary Governance',
    question: 'What formal verification guardrails exist to prevent hallucinations, IP leakage, and regulatory liability?',
    options: [
      { text: 'Informal guidelines; individual teams deploy AI tools without automated evaluation harnesses.', score: 10 },
      { text: 'Written acceptable use policy and legal review, with manual sampling of model outputs.', score: 25 },
      { text: 'Automated verification filters and mandatory human-in-the-loop sign-off for external decisions.', score: 40 },
      { text: 'EU AI Act & SEC-compliant continuous evaluation harness with automated adversarial stress testing.', score: 50 }
    ]
  },
  {
    id: 'workforce-adoption',
    dimension: 'Dimension 03 / Knowledge Worker Leverage & Ergonomics',
    question: 'How effectively are frontline professionals augmented by intelligent agentic workflows?',
    options: [
      { text: 'Low adoption; employees view AI with skepticism or use it as a generic chat novelty.', score: 10 },
      { text: 'Scattered personal productivity tooling without standardized unit-level workflows.', score: 25 },
      { text: 'Core operational teams execute semi-automated cognitive workflows with trained human reviewers.', score: 40 },
      { text: 'Deep human-AI synergy with measured cognitive velocity gains and structured upskilling academies.', score: 50 }
    ]
  },
  {
    id: 'capital-alignment',
    dimension: 'Dimension 04 / Capital Allocation & Board Alignment',
    question: 'How is AI funding allocated against the corporate balance sheet and monitored by the board?',
    options: [
      { text: 'Small exploratory innovation budget with no quantifiable EBITDA target or ROI metrics.', score: 10 },
      { text: 'IT-led experimentation budget with projected cost savings but limited business unit ownership.', score: 25 },
      { text: 'Strategic budget tied to 2-3 core operational bottlenecks with dedicated executive sponsorship.', score: 40 },
      { text: 'Board-mandated capital allocation driving new high-margin revenue streams and defensive market moats.', score: 50 }
    ]
  }
];

export default function Diagnostic({ onOpenModal }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSelect = (dimensionId, score, index) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [dimensionId]: { score, index }
    });
  };

  const handleNext = () => {
    if (currentStep < assessmentDimensions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setCurrentStep(0);
    setIsCompleted(false);
  };

  const currentDim = assessmentDimensions[currentStep];
  const isSelected = selectedAnswers[currentDim.id] !== undefined;

  // Calculation
  const totalScore = Object.values(selectedAnswers).reduce((acc, curr) => acc + curr.score, 0);
  const normalizedScore = Math.round((totalScore / (assessmentDimensions.length * 50)) * 100);

  let tier = 'Foundational Explorer';
  let tierDescription = 'Your enterprise is in early exploratory phases. Without unified sovereign architecture and board-level governance, investments risk remaining fragmented pilots that fail to create defensible market moats.';
  let priorityIntervention = 'Establish an Enterprise Sovereign AI Charter and consolidate departmental experiments under a single fiduciary roadmap.';

  if (normalizedScore >= 80) {
    tier = 'Market Sovereign';
    tierDescription = 'Your institution operates at peak maturity with robust data sovereignty, deterministic guardrails, and high human adoption. Focus should now shift to offensive monetization and proprietary data flywheels.';
    priorityIntervention = 'Scale autonomous multi-agent systems and consider strategic acquisitions of niche AI capabilities.';
  } else if (normalizedScore >= 60) {
    tier = 'Strategic Accelerator';
    tierDescription = 'Strong enterprise alignment with measurable operational integration. Primary opportunity lies in automating evaluation harnesses and scaling human-in-the-loop workflows across secondary units.';
    priorityIntervention = 'Deploy continuous automated hallucination testing and expand executive governance councils.';
  } else if (normalizedScore >= 35) {
    tier = 'Operational Adopter';
    tierDescription = 'Active departmental adoption is underway, but systemic data isolation, compliance guardrails, and change management lag behind technical experiments.';
    priorityIntervention = 'Conduct an immediate Data Sovereignty & Cognitive Friction Audit to prevent shadow AI risks.';
  }

  return (
    <section id="diagnostic" className="section-padding" style={{ backgroundColor: '#ffffff', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ maxWidth: '800px', marginBottom: '3rem' }}>
          <div className="tcs-section-tag">
            <span>Executive Audit Tool</span>
          </div>
          <h2 className="tcs-section-title">
            Enterprise AI Maturity & Readiness Diagnostic
          </h2>
          <p className="tcs-section-desc">
            Benchmark your enterprise across 4 fundamental dimensions: sovereign data architecture, algorithmic governance, workforce leverage, and capital alignment.
          </p>
        </div>

        {/* Diagnostic Panel */}
        <div style={{
          maxWidth: '960px',
          margin: '0 auto',
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-card)',
          borderRadius: 'var(--radius-xs)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-md)'
        }}>
          
          {/* Header Bar */}
          <div style={{
            padding: '1.25rem 2.25rem',
            backgroundColor: 'var(--tcs-navy-950)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--bg-tint)', textTransform: 'uppercase' }}>
                UNAI Diagnostic Engine
              </span>
              <span style={{ color: 'var(--text-muted)' }}>|</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--border-subtle)' }}>
                {isCompleted ? 'Assessment Synthesis Ready' : `Step ${currentStep + 1} of ${assessmentDimensions.length}`}
              </span>
            </div>

            {!isCompleted && (
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--border-subtle)' }}>
                Progress: {Math.round((currentStep / assessmentDimensions.length) * 100)}%
              </div>
            )}
          </div>

          {/* Body Content */}
          <div style={{ padding: '3rem 2.5rem' }}>
            
            {!isCompleted ? (
              <div className="animate-in" key={currentDim.id}>
                
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: 'var(--tcs-navy-800)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '0.75rem'
                }}>
                  {currentDim.dimension}
                </div>

                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: 800,
                  color: 'var(--tcs-navy-950)',
                  lineHeight: 1.35,
                  marginBottom: '2rem'
                }}>
                  {currentDim.question}
                </h3>

                {/* Options */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
                  {currentDim.options.map((option, idx) => {
                    const isOptionSelected = selectedAnswers[currentDim.id]?.index === idx;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelect(currentDim.id, option.score, idx)}
                        style={{
                          textAlign: 'left',
                          padding: '1.25rem 1.5rem',
                          backgroundColor: isOptionSelected ? 'var(--bg-tint)' : '#ffffff',
                          border: '1.5px solid',
                          borderColor: isOptionSelected ? 'var(--tcs-navy-800)' : 'var(--border-subtle)',
                          borderRadius: 'var(--radius-xs)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '1.25rem',
                          transition: 'all var(--transition-fast)'
                        }}
                      >
                        <span style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.85rem',
                          fontWeight: 800,
                          color: isOptionSelected ? 'var(--tcs-navy-800)' : 'var(--text-light)',
                          paddingTop: '0.1rem'
                        }}>
                          0{idx + 1}.
                        </span>
                        <span style={{
                          fontSize: '0.975rem',
                          color: isOptionSelected ? 'var(--tcs-navy-950)' : 'var(--text-body)',
                          fontWeight: isOptionSelected ? 600 : 400,
                          lineHeight: 1.5
                        }}>
                          {option.text}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Footer Controls */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '1.5rem',
                  borderTop: '1px solid var(--border-subtle)'
                }}>
                  <button
                    onClick={handlePrev}
                    disabled={currentStep === 0}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: currentStep === 0 ? 'var(--text-light)' : 'var(--tcs-navy-800)',
                      cursor: currentStep === 0 ? 'not-allowed' : 'pointer',
                      fontWeight: 600,
                      fontSize: '0.9rem'
                    }}
                  >
                    ← Previous Dimension
                  </button>

                  <button
                    onClick={handleNext}
                    disabled={!isSelected}
                    className="tcs-btn tcs-btn-primary"
                    style={{
                      opacity: isSelected ? 1 : 0.5,
                      cursor: isSelected ? 'pointer' : 'not-allowed'
                    }}
                  >
                    {currentStep === assessmentDimensions.length - 1 ? 'Generate Executive Readout' : 'Next Dimension →'}
                  </button>
                </div>

              </div>
            ) : (
              /* Results View */
              <div className="animate-in">
                
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: '2rem',
                  alignItems: 'center',
                  marginBottom: '2.5rem',
                  paddingBottom: '2.5rem',
                  borderBottom: '1px solid var(--border-subtle)'
                }}>
                  
                  {/* Score Box */}
                  <div style={{
                    padding: '2.25rem',
                    backgroundColor: '#ffffff',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-xs)',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      Overall Readiness Score
                    </div>
                    <div style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '3.75rem',
                      fontWeight: 900,
                      color: 'var(--tcs-navy-950)',
                      lineHeight: 1.1,
                      margin: '0.5rem 0'
                    }}>
                      {normalizedScore}<span style={{ fontSize: '1.5rem', color: 'var(--text-light)' }}>/100</span>
                    </div>
                    <div style={{
                      display: 'inline-block',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: 'var(--tcs-navy-800)',
                      padding: '0.35rem 0.85rem',
                      backgroundColor: 'var(--bg-tint)',
                      borderRadius: 'var(--radius-xs)'
                    }}>
                      {tier} Tier
                    </div>
                  </div>

                  {/* Diagnosis */}
                  <div>
                    <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--tcs-navy-800)', marginBottom: '0.35rem' }}>
                      Synthesis Diagnosis
                    </div>
                    <h4 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--tcs-navy-950)', marginBottom: '0.75rem' }}>
                      Enterprise Maturity: {tier}
                    </h4>
                    <p style={{ fontSize: '0.975rem', color: 'var(--text-body)', lineHeight: 1.65 }}>
                      {tierDescription}
                    </p>
                  </div>

                </div>

                {/* Strategic Intervention Box */}
                <div style={{
                  padding: '1.5rem 2rem',
                  backgroundColor: '#ffffff',
                  borderLeft: '4px solid var(--tcs-navy-800)',
                  borderTop: '1px solid var(--border-subtle)',
                  borderRight: '1px solid var(--border-subtle)',
                  borderBottom: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-xs)',
                  marginBottom: '2.5rem'
                }}>
                  <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                    Immediate Priority Strategic Intervention
                  </div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--tcs-navy-950)', marginTop: '0.35rem' }}>
                    {priorityIntervention}
                  </div>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
                  <button
                    onClick={handleReset}
                    className="tcs-btn tcs-btn-secondary"
                  >
                    Retake Diagnostic
                  </button>

                  <button
                    onClick={() => onOpenModal(`Diagnostic Audit Request: ${tier} (Score: ${normalizedScore}/100)`)}
                    className="tcs-btn tcs-btn-primary"
                  >
                    Request Comprehensive Audit & Board Readout
                  </button>
                </div>

              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
