import React from 'react';
import './Products.css';

export default function Products() {
  const products = [
    {
      id: 'nexus',
      badge: 'Enterprise SaaS',
      name: 'TechWorks Nexus',
      tagline: 'Enterprise AI-driven Orchestrator for Multi-Cloud Deployments',
      desc: 'TechWorks Nexus enables operations teams to manage thousands of nodes across public and private clouds from a single, unified cognitive console. With real-time latency optimization, automated resource provisioning, and secure telemetry, Nexus guarantees maximum uptime and cost control.',
      features: [
        'Real-time Multi-Cloud Telemetry & Alerting',
        'Cognitive Resource Auto-scaling powered by AI',
        'Zero-trust Security Architectures & Vault configurations',
        'Automated CI/CD Hooks & Kubernetes cluster synchronization'
      ],
      stack: ['Java 8 / Spring Boot', 'React.js Client', 'PostgreSQL Cluster', 'Docker & Kubernetes'],
      metrics: { uptime: '99.99%', savings: '30%' }
    },
    {
      id: 'coreflow',
      badge: 'Business Automation',
      name: 'TechWorks CoreFlow',
      tagline: 'Agile Operations & Transaction Workflow Automation Platform',
      desc: 'TechWorks CoreFlow is a specialized workflow engine designed for high-concurrency sectors like Banking, Finance, and Retail. CoreFlow automates multi-stage transactions with complete ACID guarantees, detailed audit logs, and an intuitive zero-code designer.',
      features: [
        'Transactional consistency across distributed microservices',
        'Zero-code pipeline modeler with real-time tracking',
        'Enterprise RBAC & active directory integrations',
        'Automated document processors & compliance validators'
      ],
      stack: ['Spring Boot REST APIs', 'PostgreSQL / Hibernate', 'React.js Pipeline Modeler', 'Apache Kafka'],
      metrics: { latency: '<5ms', concurrency: '10K/sec' }
    }
  ];

  return (
    <div className="products-page animate-slide-up">
      {/* Header */}
      <section className="page-header-section">
        <div className="container text-center">
          <span className="accent-badge">Proprietary Software</span>
          <h1>Our SaaS & Enterprise Products</h1>
          <p className="page-header-lead">
            Discover our high-performance proprietary software systems built with scalable enterprise-grade architectures.
          </p>
        </div>
      </section>

      {/* Products Showcase */}
      <section className="products-showcase-section section-padding">
        <div className="container">
          {products.map((prod, idx) => (
            <div key={prod.id} className="product-row glass-card">
              <div className="product-info-col">
                <span className="accent-badge">{prod.badge}</span>
                <h2>{prod.name}</h2>
                <p className="product-tagline">{prod.tagline}</p>
                <p className="product-desc">{prod.desc}</p>

                <div className="product-features">
                  <h4>Key Capabilities:</h4>
                  <ul>
                    {prod.features.map((feat, fidx) => (
                      <li key={fidx}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="check-icon"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="product-architecture-col">
                <div className="arch-card">
                  <h4>Product Architecture</h4>
                  <div className="arch-metrics grid grid-2">
                    {prod.id === 'nexus' ? (
                      <>
                        <div className="metric-box">
                          <span>SLA Uptime</span>
                          <strong>{prod.metrics.uptime}</strong>
                        </div>
                        <div className="metric-box">
                          <span>Avg Cloud Savings</span>
                          <strong>{prod.metrics.savings}</strong>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="metric-box">
                          <span>Avg Latency</span>
                          <strong>{prod.metrics.latency}</strong>
                        </div>
                        <div className="metric-box">
                          <span>Concurrent Trans.</span>
                          <strong>{prod.metrics.concurrency}</strong>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="arch-stack">
                    <h5>Technology Stack:</h5>
                    <div className="stack-tags">
                      {prod.stack.map((stk, sidx) => (
                        <span key={sidx} className="stack-tag">{stk}</span>
                      ))}
                    </div>
                  </div>

                  <div className="arch-diagram">
                    <span className="diag-label">Secure Client Browser</span>
                    <div className="diag-arrow">↓</div>
                    <span className="diag-label bold-label">Spring Boot API Gateway</span>
                    <div className="diag-arrow">↓</div>
                    <span className="diag-label bold-label">PostgreSQL / Kafka Cluster</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
