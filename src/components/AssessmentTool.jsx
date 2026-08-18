import React, { useState } from 'react';

const questions = [
  {
    id: 'data',
    category: 'Dimension 01 / Infrastructure & Privacy',
    question: 'How is proprietary enterprise data structured and secured for algorithmic ingestion?',
    options: [
      { text: 'Fragmented across silos with sensitive PII unredacted; ad-hoc use of public cloud APIs.', score: 10 },
      { text: 'Centralized data warehouse with basic RBAC, but limited private vector storage or retrieval infrastructure.', score: 25 },
      { text: 'Curated data pipelines with role-level synthetic redaction and air-gapped or private LLM instances.', score: 40 },
      { text: 'Fully sovereign zero-trust data mesh with real-time vector embeddings and continuous audit logging.', score: 50 }
    ]
  },
  {
    id: 'governance',
    category: 'Dimension 02 / Risk, Compliance & Guardrails',
    question: 'What formal mechanisms exist to prevent hallucinations, copyright risk, and regulatory non-compliance?',
    options: [
      { text: 'No formal policy; individual teams determine verification procedures informally.', score: 10 },
      { text: 'Written acceptable use policy and legal review, but lack automated evaluation harness.', score: 25 },
      { text: 'Automated output validation filters and mandatory human review for all external-facing decisions.', score: 40 },
      { text: 'Comprehensive EU AI Act / SEC-aligned governance framework with automated adversarial stress testing.', score: 50 }
    ]
  },
  {
    id: 'human',
    category: 'Dimension 03 / Human-AI Cognitive Integration',
    question: 'How effectively are knowledge workers augmented by intelligent workflows across your core units?',
    options: [
      { text: 'Low adoption; employees view AI as an existential threat or a novelty chat window.', score: 10 },
      { text: 'Scattered individual productivity tools without standardized business unit workflows.', score: 25 },
      { text: 'Core teams operate semi-automated cognitive workflows with trained human reviewers.', score: 40 },
      { text: 'Deep human-in-the-loop synergy with established cognitive leverage metrics and continuous training.', score: 50 }
    ]
  },
  {
    id: 'strategy',
    category: 'Dimension 04 / Capital Allocation & Board Alignment',
    question: 'How is capital allocated toward AI initiatives and measured against the corporate balance sheet?',
    options: [
      { text: 'Small exploratory innovation budget with no quantifiable EBITDA target or ROI metrics.', score: 10 },
      { text: 'IT-led experimentation with estimated cost savings but limited business unit ownership.', score: 25 },
      { text: 'Strategic budget tied to 2-3 core operational bottlenecks with executive sponsorship.', score: 40 },
      { text: 'Board-mandated capital allocation driving new revenue lines, defensive moats, and TCO optimization.', score: 50 }
    ]
  }
];

export default function AssessmentTool({ onOpenModal }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSelect = (questionId, score, optionIndex) => {
    const updated = { ...answers, [questionId]: { score, optionIndex } };
    setAnswers(updated);
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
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
    setAnswers({});
    setCurrentStep(0);
    setIsCompleted(false);
  };

  // Calculate results
  const totalScore = Object.values(answers).reduce((acc, curr) => acc + curr.score, 0);
  const maxPossible = questions.length * 50; // 200
  const normalizedScore = Math.round((totalScore / maxPossible) * 100);

  let maturityTier = 'Foundational Explorer';
  let tierSummary = 'Your organization has initiated preliminary AI curiosity, but lacks cohesive enterprise architecture, security guardrails, and board-level capital orchestration. Without immediate strategic intervention, investments risk remaining fragmented.';
  let priorityAction = 'Establish a Sovereign AI Architecture baseline and unify scattered experiments under a single fiduciary roadmap.';

  if (normalizedScore >= 80) {
    maturityTier = 'Market Sovereign';
    tierSummary = 'Your enterprise demonstrates advanced AI readiness with sovereign infrastructure and high human leverage. The strategic imperative is now offensive: creating defensible proprietary data flywheels and new AI-driven margin lines.';
    priorityAction = 'Execute high-conviction proprietary agentic workflows and explore strategic M&A of niche AI tooling.';
  } else if (normalizedScore >= 60) {
    maturityTier = 'Strategic Accelerator';
    tierSummary = 'Strong foundational alignment with measurable operational integration. Primary risks lie in cognitive workflow friction, edge-case hallucinations, and scaling sovereign infrastructure securely.';
    priorityAction = 'Formalize automated algorithmic evaluation harnesses and establish executive governance councils.';
  } else if (normalizedScore >= 35) {
    maturityTier = 'Operational Adopter';
    tierSummary = 'Active departmental adoption underway, but systemic governance, data isolation, and change management lag behind technical experiments.';
    priorityAction = 'Conduct a comprehensive Cognitive Friction Audit and implement enterprise-grade security perimeters.';
  }

  const currentQ = questions[currentStep];
  const isCurrentAnswered = answers[currentQ.id] !== undefined;

  return (
    <section id="assessment" className="section-padding" style={{ backgroundColor: '#ffffff', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ maxWidth: '800px', marginBottom: '3.5rem' }}>
          <div className="section-tag">
            <span>02 / Interactive Diagnostic</span>
          </div>
          <h2 className="section-title">
            Enterprise AI Maturity & Readiness Diagnostic
          </h2>
          <p className="section-desc">
            Evaluate your enterprise across 4 fundamental dimensions: sovereign data architecture, algorithmic governance, human cognitive leverage, and capital alignment.
          </p>
        </div>

        {/* Diagnostic Card */}
        <div style={{
          maxWidth: '900px',
          margin: '0 auto',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-card)',
          overflow: 'hidden'
        }}>
          
          {/* Header Bar */}
          <div style={{
            padding: '1.25rem 2rem',
            backgroundColor: 'var(--ink-950)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--bg-tinted-blue)'
              }}>
                Diagnostic Tool
              </span>
              <span style={{ color: 'var(--ink-500)' }}>|</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--ink-300)' }}>
                {isCompleted ? 'Assessment Synthesis Complete' : `Step ${currentStep + 1} of ${questions.length}`}
              </span>
            </div>

            {!isCompleted && (
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--ink-300)' }}>
                Progress: {Math.round(((currentStep) / questions.length) * 100)}%
              </div>
            )}
          </div>

          {/* Body Content */}
          <div style={{ padding: '2.5rem' }}>
            
            {!isCompleted ? (
              <div>
                {/* Category label */}
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: 'var(--accent-navy)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '0.75rem'
                }}>
                  {currentQ.category}
                </div>

                {/* Question title */}
                <h3 style={{
                  fontSize: '1.45rem',
                  fontWeight: 800,
                  color: 'var(--ink-950)',
                  marginBottom: '2rem',
                  lineHeight: 1.35
                }}>
                  {currentQ.question}
                </h3>

                {/* Options List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
                  {currentQ.options.map((opt, index) => {
                    const isSelected = answers[currentQ.id]?.optionIndex === index;
                    return (
                      <button
                        key={index}
                        onClick={() => handleSelect(currentQ.id, opt.score, index)}
                        style={{
                          textAlign: 'left',
                          padding: '1.25rem 1.5rem',
                          backgroundColor: isSelected ? 'var(--bg-tinted-blue)' : '#ffffff',
                          border: '1.5px solid',
                          borderColor: isSelected ? 'var(--accent-blue)' : 'var(--border-light)',
                          borderRadius: 'var(--radius-md)',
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
                          fontWeight: 700,
                          color: isSelected ? 'var(--accent-blue)' : 'var(--ink-400)',
                          paddingTop: '0.1rem'
                        }}>
                          0{index + 1}.
                        </span>
                        <span style={{
                          fontSize: '0.975rem',
                          color: isSelected ? 'var(--ink-950)' : 'var(--ink-700)',
                          fontWeight: isSelected ? 600 : 400,
                          lineHeight: 1.5
                        }}>
                          {opt.text}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Controls */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '1.5rem',
                  borderTop: '1px solid var(--border-light)'
                }}>
                  <button
                    onClick={handlePrev}
                    disabled={currentStep === 0}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: currentStep === 0 ? 'var(--ink-300)' : 'var(--ink-700)',
                      cursor: currentStep === 0 ? 'not-allowed' : 'pointer',
                      fontWeight: 600,
                      fontSize: '0.9rem'
                    }}
                  >
                    Previous Question
                  </button>

                  <button
                    onClick={handleNext}
                    disabled={!isCurrentAnswered}
                    className="btn btn-primary"
                    style={{
                      opacity: isCurrentAnswered ? 1 : 0.5,
                      cursor: isCurrentAnswered ? 'pointer' : 'not-allowed'
                    }}
                  >
                    {currentStep === questions.length - 1 ? 'Generate Executive Synthesis' : 'Next Dimension'}
                  </button>
                </div>
              </div>
            ) : (
              /* Completed Results View */
              <div className="animate-fade">
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                  gap: '2rem',
                  alignItems: 'center',
                  marginBottom: '2.5rem',
                  paddingBottom: '2.5rem',
                  borderBottom: '1px solid var(--border-light)'
                }}>
                  
                  {/* Score circle / metric */}
                  <div style={{
                    padding: '2rem',
                    backgroundColor: '#ffffff',
                    border: '1px solid var(--border-light)',
                    borderRadius: 'var(--radius-md)',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--ink-400)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                      Overall AI Readiness Score
                    </div>
                    <div style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '3.5rem',
                      fontWeight: 800,
                      color: 'var(--ink-950)',
                      lineHeight: 1.1,
                      margin: '0.5rem 0'
                    }}>
                      {normalizedScore}<span style={{ fontSize: '1.5rem', color: 'var(--ink-400)' }}>/100</span>
                    </div>
                    <div style={{
                      display: 'inline-block',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: 'var(--accent-navy)',
                      padding: '0.25rem 0.75rem',
                      backgroundColor: 'var(--bg-tinted-blue)',
                      borderRadius: 'var(--radius-full)'
                    }}>
                      {maturityTier}
                    </div>
                  </div>

                  {/* Tier Narrative */}
                  <div>
                    <div style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--accent-navy)', marginBottom: '0.35rem' }}>
                      Executive Diagnosis
                    </div>
                    <h4 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--ink-950)', marginBottom: '0.75rem' }}>
                      {maturityTier} Tier
                    </h4>
                    <p style={{ fontSize: '0.975rem', color: 'var(--ink-700)', lineHeight: 1.65, marginBottom: '1rem' }}>
                      {tierSummary}
                    </p>
                  </div>

                </div>

                {/* Priority Action Recommendation */}
                <div style={{
                  padding: '1.5rem 2rem',
                  backgroundColor: '#ffffff',
                  borderLeft: '4px solid var(--accent-navy)',
                  borderRadius: 'var(--radius-sm)',
                  marginBottom: '2.5rem'
                }}>
                  <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--ink-500)', letterSpacing: '0.05em' }}>
                    Recommended Immediate Strategic Intervention
                  </div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--ink-900)', marginTop: '0.35rem' }}>
                    {priorityAction}
                  </div>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
                  <button
                    onClick={handleReset}
                    className="btn btn-secondary"
                  >
                    Retake Assessment
                  </button>

                  <button
                    onClick={() => onOpenModal(`Diagnostic Follow-up: ${maturityTier} (Score: ${normalizedScore})`)}
                    className="btn btn-primary"
                  >
                    Request Detailed Diagnostic Audit & Readout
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
