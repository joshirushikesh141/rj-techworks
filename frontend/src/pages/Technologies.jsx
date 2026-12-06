import React from 'react';
import './Technologies.css';

export default function Technologies() {
  const technologies = [
    {
      category: 'Backend Architecture',
      desc: 'Heavy-duty enterprise processing engines designed for absolute safety, concurrent transaction speed, and clear logic layers.',
      items: [
        { name: 'Java', desc: 'Robust type-safe programming baseline.' },
        { name: 'Spring Boot', desc: 'Standard production-ready web API framework.' },
        { name: 'Hibernate & JPA', desc: 'Secure database object-relational mapping.' },
        { name: 'Microservices', desc: 'Independent modular cloud services.' }
      ]
    },
    {
      category: 'Frontend & Interfaces',
      desc: 'Fast, search-engine-optimized, beautiful single-page user interfaces styled with high-fidelity animations and dark/light variables.',
      items: [
        { name: 'React.js', desc: 'Dynamic state management and component structures.' },
        { name: 'JavaScript (ES6+)', desc: 'Interactive frontend client logic.' },
        { name: 'HTML5 & CSS3', desc: 'Semantic layouts with responsive styles.' },
        { name: 'Vite', desc: 'Blazing-fast frontend bundles.' }
      ]
    },
    {
      category: 'Databases & Telemetry',
      desc: 'Highly structured relational storage engines and logging clusters with automated health-checks.',
      items: [
        { name: 'PostgreSQL', desc: 'High-performance ACID compliant database.' },
        { name: 'MySQL', desc: 'Reliable relational storage engine.' },
        { name: 'Redis', desc: 'In-memory telemetry and caching layer.' },
        { name: 'ElasticSearch', desc: 'Enterprise query and activity logger.' }
      ]
    },
    {
      category: 'DevOps & Deployments',
      desc: 'Automated software construction, security checks, and load-balanced cloud hosting.',
      items: [
        { name: 'Docker', desc: 'Consistent containerized environments.' },
        { name: 'Kubernetes', desc: 'Automated clustering and node management.' },
        { name: 'GitHub CI/CD', desc: 'Automated code building and test execution.' },
        { name: 'AWS & Azure', desc: 'Global scale cloud infrastructure hosting.' }
      ]
    }
  ];

  return (
    <div className="technologies-page animate-slide-up">
      {/* Header */}
      <section className="page-header-section">
        <div className="container text-center">
          <span className="accent-badge">Technical Stack</span>
          <h1>Our Engineering Stacks</h1>
          <p className="page-header-lead">
            We architect systems using clean code principles, microservices structures, and automated container hosting.
          </p>
        </div>
      </section>

      {/* Tech Breakdown Grid */}
      <section className="tech-grid-section section-padding">
        <div className="container">
          <div className="grid grid-2">
            {technologies.map((cat, idx) => (
              <div key={idx} className="tech-category-card glass-card">
                <span className="accent-badge">{cat.category}</span>
                <p className="category-desc">{cat.desc}</p>
                <div className="tech-items-grid">
                  {cat.items.map((item, iidx) => (
                    <div key={iidx} className="tech-spec-box">
                      <strong>{item.name}</strong>
                      <p>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="methodology-section section-padding" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-title">
            <span className="accent-badge">How We Work</span>
            <h2>Our Architectural Standards</h2>
            <p>Our development cycles strictly adhere to modern professional software engineering patterns.</p>
          </div>

          <div className="grid grid-3">
            <div className="method-card glass-card">
              <div className="method-num">01</div>
              <h3>Domain Driven Design</h3>
              <p>We structure backend entities and APIs around precise corporate business sectors to ensure modular clarity and ease of extension.</p>
            </div>
            <div className="method-card glass-card">
              <div className="method-num">02</div>
              <h3>Automated CI/CD</h3>
              <p>Every commit is automatically compiled, linted, and verified by our test runner suite before deploying securely to staging servers.</p>
            </div>
            <div className="method-card glass-card">
              <div className="method-num">03</div>
              <h3>Clean Code & Docs</h3>
              <p>All endpoints are documented with REST specs. All backend components undergo continuous code reviews for optimal system performance.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
