import React, { useState } from 'react';

const allServices = [
  {
    number: '01',
    id: 'software-dev',
    title: 'Software Development',
    tagline: 'Custom digital products built for scale, performance, and user delight — from ideation to deployment.',
    badge: 'Core Engineering',
    servicesIncluded: [
      { name: 'Custom Web Application Development', desc: 'React, Next.js, Node.js, Django, robust full-stack architectures.' },
      { name: 'Mobile App Development', desc: 'Android (Kotlin/Java), iOS (Swift), Cross-platform (Flutter/React Native).' },
      { name: 'SaaS Product Development', desc: 'Multi-tenant architecture, subscription management, scalable dashboards.' },
      { name: 'UI/UX Design', desc: 'Wireframing, prototyping, user research, enterprise design systems.' },
      { name: 'API Development & Integration', desc: 'RESTful APIs, GraphQL, secure third-party and microservice integrations.' },
      { name: 'Quality Assurance & Testing', desc: 'Automated + manual testing, regression, load, and performance testing.' },
      { name: 'Maintenance & Support', desc: 'Post-launch bug fixes, security updates, and ongoing feature enhancements.' }
    ]
  },
  {
    number: '02',
    id: 'it-consulting',
    title: 'IT Consulting & Digital Transformation',
    tagline: 'Helping businesses modernize their technology infrastructure and adopt AI, Cloud, and Automation for competitive advantage.',
    badge: 'Infrastructure & Cloud',
    servicesIncluded: [
      { name: 'Cloud Consulting', desc: 'AWS, Microsoft Azure, Google Cloud Platform architecture and migration.' },
      { name: 'AI & Machine Learning Solutions', desc: 'Predictive models, NLP, computer vision, and production MLOps.' },
      { name: 'Cybersecurity Consulting', desc: 'Security audits, threat assessment, compliance (ISO 27001, SOC2).' },
      { name: 'DevOps & Automation', desc: 'CI/CD pipelines, containerization (Docker/Kubernetes), infrastructure as code.' },
      { name: 'System Architecture Design', desc: 'Microservices, serverless, resilient hybrid cloud design.' },
      { name: 'ERP/CRM Implementation', desc: 'Salesforce, HubSpot, SAP consulting and customization.' },
      { name: 'Legacy System Modernization', desc: 'Migration planning and phased modernization roadmaps.' }
    ]
  },
  {
    number: '03',
    id: 'business-strategy',
    title: 'Business & Strategy Consulting',
    tagline: 'We help businesses scale with data-driven strategies, market intelligence, and actionable growth frameworks.',
    badge: 'Executive Advisory',
    servicesIncluded: [
      { name: 'Market Research & Competitive Analysis', desc: 'Primary and secondary research, competitor benchmarking.' },
      { name: 'Business Growth Strategy', desc: 'Go-to-market planning, expansion strategy, product-market fit.' },
      { name: 'Startup Consulting', desc: 'Business model validation, investor deck preparation, MVP roadmap.' },
      { name: 'Revenue Optimization', desc: 'Pricing strategy, funnel analysis, monetization models.' },
      { name: 'OKR & KPI Framework Setup', desc: 'Setting measurable goals aligned to business outcomes.' },
      { name: 'Mergers & Acquisitions Support', desc: 'Due diligence, integration planning, post-merger optimization.' }
    ]
  },
  {
    number: '04',
    id: 'digital-marketing',
    title: 'Digital Marketing Services',
    tagline: 'Grow your brand, reach your ideal audience, and convert traffic into revenue with data-driven digital marketing.',
    badge: 'Growth & Acquisition',
    servicesIncluded: [
      { name: 'Search Engine Optimization (SEO)', desc: 'On-page, off-page, technical SEO, and local SEO.' },
      { name: 'Social Media Marketing', desc: 'Strategy, content creation, community management (LinkedIn, Instagram).' },
      { name: 'Google Ads & Paid Campaigns', desc: 'Search, display, shopping, and YouTube ad campaigns.' },
      { name: 'Content Marketing', desc: 'Blog strategy, thought leadership articles, video content planning.' },
      { name: 'Branding & Positioning', desc: 'Brand identity, tone of voice, comprehensive brand guidelines.' },
      { name: 'Email Marketing', desc: 'Campaigns, automation sequences, newsletter strategy.' },
      { name: 'Analytics & Reporting', desc: 'Google Analytics 4, conversion tracking, monthly performance reports.' }
    ]
  },
  {
    number: '05',
    id: 'interview-training',
    title: 'Interview Training & Career Services',
    tagline: 'Helping students and professionals land top jobs at leading MNCs, startups, and tech companies.',
    badge: 'Career Acceleration',
    servicesIncluded: [
      { name: 'Technical Mock Interviews', desc: 'DSA, system design, coding rounds (Java, Python, JavaScript).' },
      { name: 'HR & Behavioral Interview Coaching', desc: 'STAR method, situational questions, executive presence.' },
      { name: 'Resume Building & LinkedIn Optimization', desc: 'ATS-optimized resumes, personal profile branding.' },
      { name: 'Placement Guidance', desc: 'Job search strategy, company research, referral network access.' },
      { name: 'Soft Skills & Communication Training', desc: 'Business communication, presentation, leadership skills.' },
      { name: 'Domain-Specific Prep', desc: 'Data Science, Product Management, Cloud, Cybersecurity tracks.' }
    ]
  },
  {
    number: '06',
    id: 'data-analytics',
    title: 'Data Analytics & Business Intelligence',
    tagline: 'Transform raw data into powerful insights that drive smarter business decisions and competitive advantage.',
    badge: 'Intelligence & Insights',
    servicesIncluded: [
      { name: 'Data Visualization', desc: 'Interactive dashboards using Tableau, Power BI, Looker, or custom D3.js.' },
      { name: 'Business Intelligence Dashboards', desc: 'Real-time KPI tracking, operational and executive dashboards.' },
      { name: 'Predictive Analytics', desc: 'Machine learning models for forecasting, churn prediction, demand planning.' },
      { name: 'Data Strategy Consulting', desc: 'Data governance, data warehouse design, analytics roadmap.' },
      { name: 'ETL Pipeline Development', desc: 'Data extraction, transformation, and loading for analytics readiness.' },
      { name: 'Custom Reporting Solutions', desc: 'Automated weekly and monthly executive business reports.' }
    ]
  },
  {
    number: '07',
    id: 'hr-recruitment',
    title: 'HR & Recruitment Consulting',
    tagline: 'Build high-performing teams with the right talent strategy, HR structure, and employee engagement programs.',
    badge: 'People & Culture',
    servicesIncluded: [
      { name: 'Talent Acquisition', desc: 'End-to-end recruitment for tech, non-tech, and leadership roles.' },
      { name: 'HR Strategy & Policy', desc: 'HR handbook creation, appraisal systems, POSH compliance.' },
      { name: 'Employee Engagement', desc: 'Culture building, team alignment, retention programs.' },
      { name: 'Organizational Structure Design', desc: 'Role clarity, hierarchy design, span of control analysis.' },
      { name: 'Onboarding & Training Programs', desc: 'Structured new-hire programs, L&D frameworks.' }
    ]
  },
  {
    number: '08',
    id: 'financial-risk',
    title: 'Financial & Risk Consulting',
    tagline: 'Secure your financial foundation and optimize performance with expert financial planning and risk management.',
    badge: 'Finance & Compliance',
    servicesIncluded: [
      { name: 'Financial Planning & Analysis (FP&A)', desc: 'Budgeting, financial forecasting, variance analysis.' },
      { name: 'Risk Management', desc: 'Risk identification, mitigation frameworks, enterprise risk register.' },
      { name: 'Investment Advisory', desc: 'Portfolio strategy, ROI analysis, funding round guidance for startups.' },
      { name: 'Compliance Consulting', desc: 'GST, MCA, SEBI, RBI compliance for Indian businesses.' },
      { name: 'Financial Modeling', desc: '3-statement models, DCF valuation, scenario analysis.' }
    ]
  },
  {
    number: '09',
    id: 'operations-consulting',
    title: 'Operations Consulting',
    tagline: 'Improve operational efficiency, reduce costs, and build scalable processes across your organization.',
    badge: 'Operational Excellence',
    servicesIncluded: [
      { name: 'Process Optimization', desc: 'Lean methodology, Six Sigma, workflow redesign.' },
      { name: 'Supply Chain Consulting', desc: 'Vendor management, logistics optimization, inventory strategy.' },
      { name: 'Workflow Automation', desc: 'Identifying and automating repetitive business processes.' },
      { name: 'Performance Improvement', desc: 'KPI-driven operational audits and improvement plans.' },
      { name: 'Project Management Office (PMO) Setup', desc: 'PMO framework, enterprise tools (Jira, Asana), governance.' }
    ]
  },
  {
    number: '10',
    id: 'ai-innovation',
    title: 'AI & Innovation Consulting [Premium]',
    tagline: 'Future-ready solutions powered by cutting-edge AI — our flagship service for organizations ready to lead the next wave of transformation.',
    badge: 'Flagship Practice',
    servicesIncluded: [
      { name: 'Generative AI Integration', desc: 'ChatGPT/Claude API integration into business workflows and products.' },
      { name: 'Custom Chatbot Development', desc: 'AI-powered customer support and internal knowledge bots.' },
      { name: 'Automation Systems', desc: 'Intelligent process automation (IPA), RPA with an advanced AI layer.' },
      { name: 'AI Product Development', desc: 'Building AI-native products from concept to launch.' },
      { name: 'AI Readiness Assessment', desc: 'Audit your organization\'s data and infrastructure for AI adoption.' },
      { name: 'AI Strategy Roadmap', desc: 'Phased AI implementation plan aligned to business goals.' },
      { name: 'LLM Fine-Tuning & Deployment', desc: 'Custom large language models for enterprise use cases.' }
    ]
  }
];

export default function ServicesSection({ onOpenBooking }) {
  const [selectedService, setSelectedService] = useState('software-dev');
  const activeSvc = allServices.find((s) => s.id === selectedService) || allServices[0];

  return (
    <section id="services" className="section-padding" style={{ backgroundColor: 'var(--bg-offwhite)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ maxWidth: '820px', marginBottom: '3.5rem' }}>
          <div className="unai-tag">
            <span>Our Services (Full Detail)</span>
          </div>
          <h2 className="unai-section-title">
            End-to-End Consulting Solutions — From Strategy to Execution
          </h2>
          <p className="unai-section-desc">
            We deliver high-impact, technology-driven consulting across 10 specialized practices. Explore our full capabilities and deliverables below.
          </p>
        </div>

        {/* Services Interactive Selector Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(280px, 360px) 1fr',
          gap: '2.5rem',
          alignItems: 'start'
        }} className="services-grid-layout">
          
          {/* Navigation Column (10 Services) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {allServices.map((svc) => {
              const isSelected = svc.id === selectedService;
              const isFlagship = svc.id === 'ai-innovation';
              return (
                <button
                  key={svc.id}
                  onClick={() => setSelectedService(svc.id)}
                  style={{
                    textAlign: 'left',
                    padding: '1rem 1.25rem',
                    backgroundColor: isSelected ? '#ffffff' : 'transparent',
                    border: '1px solid',
                    borderColor: isSelected ? 'var(--secondary-indigo)' : 'transparent',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)',
                    boxShadow: isSelected ? 'var(--shadow-md)' : 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.25rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      color: isSelected ? 'var(--secondary-indigo)' : 'var(--text-gray)'
                    }}>
                      {svc.number}. {svc.badge}
                    </span>
                    {isFlagship && (
                      <span style={{
                        fontSize: '0.65rem',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 800,
                        backgroundColor: 'rgba(79, 70, 229, 0.1)',
                        color: 'var(--secondary-indigo)',
                        padding: '0.15rem 0.5rem',
                        borderRadius: 'var(--radius-full)'
                      }}>
                        PREMIUM
                      </span>
                    )}
                  </div>
                  <span style={{
                    fontSize: '0.975rem',
                    fontWeight: 700,
                    color: isSelected ? 'var(--primary-navy)' : 'var(--text-rich-dark)',
                    lineHeight: 1.3
                  }}>
                    {svc.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Service Detailed Panel */}
          <div className="unai-card animate-in" key={activeSvc.id} style={{ padding: '3rem 3rem' }}>
            
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '1rem', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.25rem',
                  fontWeight: 900,
                  color: 'var(--secondary-indigo)'
                }}>
                  {activeSvc.number}.
                </span>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: 'var(--accent-cyan)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em'
                }}>
                  {activeSvc.badge}
                </span>
              </div>

              <button
                onClick={() => onOpenBooking(`Service Inquiry: ${activeSvc.title}`)}
                className="btn-unai btn-unai-primary"
                style={{ padding: '0.65rem 1.35rem', fontSize: '0.85rem' }}
              >
                Inquire on Service
              </button>
            </div>

            <h3 style={{
              fontSize: '2rem',
              fontWeight: 800,
              color: 'var(--primary-navy)',
              marginBottom: '1rem',
              letterSpacing: '-0.02em'
            }}>
              {activeSvc.title}
            </h3>

            <p style={{
              fontSize: '1.1rem',
              fontFamily: 'var(--font-editorial)',
              fontStyle: 'italic',
              color: 'var(--secondary-indigo)',
              marginBottom: '2.25rem',
              lineHeight: 1.55
            }}>
              "{activeSvc.tagline}"
            </p>

            {/* Services Included Grid */}
            <div>
              <div style={{
                fontSize: '0.8rem',
                fontFamily: 'var(--font-mono)',
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--primary-navy)',
                marginBottom: '1.25rem'
              }}>
                Included Capabilities & Scope
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                {activeSvc.servicesIncluded.map((item, idx) => (
                  <div key={idx} style={{
                    padding: '1.25rem',
                    backgroundColor: 'var(--bg-offwhite)',
                    border: '1px solid var(--border-light)',
                    borderRadius: 'var(--radius-sm)'
                  }}>
                    <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--primary-navy)', marginBottom: '0.35rem' }}>
                      • {item.name}
                    </div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-body)', lineHeight: 1.5 }}>
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom CTA within Card */}
            <div style={{
              marginTop: '2.5rem',
              paddingTop: '1.75rem',
              borderTop: '1px solid var(--border-light)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem'
            }}>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-gray)' }}>
                Need a tailored combination of {activeSvc.title} with other practices?
              </div>

              <button
                onClick={() => onOpenBooking(`Custom Project Scope: ${activeSvc.title}`)}
                className="btn-unai-link"
              >
                Request Custom Solution Architecture →
              </button>
            </div>

          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 960px) {
          .services-grid-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
