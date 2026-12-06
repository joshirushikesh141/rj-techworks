import React from 'react';
import './About.css';

export default function About() {
  const values = [
    {
      title: 'Technical Excellence',
      desc: 'We do not cut corners. We write clean, commented, and highly performant code based on industry-standard architectures.',
      color: 'rgba(0, 242, 254, 0.1)'
    },
    {
      title: 'Client Success First',
      desc: 'We measure our success by the business growth, scalability, and cost efficiency our client solutions achieve.',
      color: 'rgba(79, 172, 254, 0.1)'
    },
    {
      title: 'Scalable Engineering',
      desc: 'From initial design schemas to production deployments, we build digital products that scale easily from 1,000 to millions of concurrent requests.',
      color: 'rgba(139, 92, 246, 0.1)'
    },
    {
      title: 'Transparency',
      desc: 'Through strict agile ceremonies, Git practices, and active communication, our clients have full visibility into our progress.',
      color: 'rgba(16, 185, 129, 0.1)'
    }
  ];

  const milestones = [
    { year: '2021', title: 'Corporate Inception', desc: 'RJ-TechWorks was founded by Rushikesh Joshi and Vidya Joshi in Pune, targeting custom web and database solutions.' },
    { year: '2022', title: 'Global Delivery Model', desc: 'Expanded our operations to serve international clients in Singapore and North America, launching our cloud integration practice.' },
    { year: '2023', title: 'Enterprise Scale', desc: 'Welcomed Senior Architects Shilpa Deshmukh and Akshay Parve to head our Java, Spring Boot, and microservices divisions.' },
    { year: '2024', title: 'Proprietary SaaS Design', desc: 'Began architecture planning and implementation of our enterprise platforms, Nexus and CoreFlow.' },
    { year: '2025', title: 'Product Launch & IP', desc: 'Successfully launched TechWorks Nexus to enterprise retail clients, reducing cloud operational costs by 30%.' },
    { year: '2026', title: 'Next-Gen IT Leaders', desc: 'Operating as Pune\'s premier specialized technology partner, serving over 50 global companies with robust software systems.' }
  ];

  return (
    <div className="about-page animate-slide-up">
      {/* Page Header */}
      <section className="page-header-section">
        <div className="container text-center">
          <span className="accent-badge">Who We Are</span>
          <h1>About RJ-TechWorks</h1>
          <p className="page-header-lead">
            A premium IT consulting and custom software engineering firm based in Pune, India.
          </p>
        </div>
      </section>

      {/* Main Narrative */}
      <section className="about-narrative section-padding">
        <div className="container">
          <div className="grid grid-2">
            <div className="narrative-left">
              <h2>Engineering Digital Infrastructure Since 2021</h2>
              <p className="lead-text">
                At RJ-TechWorks, we bridge the gap between complex business requirements and modern, bulletproof software systems.
              </p>
              <p>
                From our corporate headquarters in Pradhikaran Nigdi, Pune, Maharashtra, we have grown from a boutique engineering house to an elite group of system developers, cloud operations specialists, and automation experts.
              </p>
              <p>
                Under the strategic leadership of our founders, Rushikesh Joshi and Vidya Joshi, we have established a proven track record. We deliver custom solutions that optimize efficiency, guarantee data security, and enable seamless horizontal scaling for banking, healthcare, retail, and manufacturing sectors.
              </p>
            </div>
            <div className="narrative-right glass-card">
              <h3>Corporate Mandate</h3>
              <ul className="mandate-list">
                <li>
                  <strong>Vision:</strong> To be a globally recognized specialized technology partner, renowned for engineering the most secure, robust, and clean digital systems.
                </li>
                <li>
                  <strong>Mission:</strong> We construct enterprise systems and SaaS platforms using advanced software paradigms (Microservices, Domain-Driven Design, CI/CD pipelines) to empower organizations to conquer digital scale.
                </li>
                <li>
                  <strong>Core Value:</strong> Scalability is not an afterthought; it is our fundamental engineering standard.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section section-padding" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-title">
            <span className="accent-badge">Our Pillars</span>
            <h2>The Core Values We Stand By</h2>
            <p>Our work is guided by four foundational rules that ensure we deliver unmatched quality on every project.</p>
          </div>

          <div className="grid grid-4">
            {values.map((val, idx) => (
              <div key={idx} className="value-card glass-card" style={{ borderTop: `4px solid ${val.color}` }}>
                <h3>{val.title}</h3>
                <p>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section section-padding">
        <div className="container">
          <div className="section-title">
            <span className="accent-badge">History & Evolution</span>
            <h2>Our Journey to Success</h2>
            <p>A timeline of our rapid progression from a local Pune startup to an international IT service provider.</p>
          </div>

          <div className="timeline-container">
            {milestones.map((mile, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-year">{mile.year}</div>
                <div className="timeline-content glass-card">
                  <h3>{mile.title}</h3>
                  <p>{mile.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
