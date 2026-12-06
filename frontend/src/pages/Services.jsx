import React from 'react';
import './Services.css';

export default function Services() {
  const services = [
    {
      title: 'Custom Software Development',
      desc: 'Bespoke, end-to-end software development tailored specifically to your organization\'s processes, scaling needs, and security constraints.',
      capabilities: ['Tailored workflow engines', 'Clean modular architecture', 'API design & documentation', 'High scalability guarantees'],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
      )
    },
    {
      title: 'Web Development',
      desc: 'Vibrant, fast-loading, dynamic single-page web applications utilizing React.js, modern CSS layout systems, responsive variables, and hydration methods.',
      capabilities: ['SPA & SSR architectures', 'SEO friendly metadata structure', 'High-end interface animations', 'Responsive mobile layouts'],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
      )
    },
    {
      title: 'Mobile App Development',
      desc: 'Premium native and cross-platform mobile apps featuring smooth animations, offline-first architectures, secure keychain storage, and push messaging.',
      capabilities: ['React Native deployments', 'Offline-first SQLite designs', 'Secure local API syncs', 'App Store/Play Store delivery'],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
      )
    },
    {
      title: 'Cloud Solutions',
      desc: 'Cloud native migrations, microservice deployments, serverless cluster design, and load-balanced scaling across AWS and Microsoft Azure.',
      capabilities: ['Serverless micro-computations', 'Multi-cloud backup structures', 'Elastic load balancing', 'Docker & Kubernetes clustering'],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>
      )
    },
    {
      title: 'AI & Automation',
      desc: 'Cognitive artificial intelligence engines, automated business pipelines, large-language models integrations, and neural processing units setups.',
      capabilities: ['Generative text or image pipelines', 'Cognitive process automation', 'Predictive modeling algorithms', 'Business intelligence reporting'],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8 12h8"></path><path d="M12 8v8"></path></svg>
      )
    },
    {
      title: 'IT Consulting',
      desc: 'Strategic architecture mapping, system bottleneck diagnostics, software security reviews, and digital budgeting consults.',
      capabilities: ['System audit reports', 'High-end systems design', 'Technical team diagnostics', 'Security compliance audits'],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
      )
    },
    {
      title: 'Product Engineering',
      desc: 'Transforming custom ideas into market-ready SaaS products. We engineer your entire lifecycle from MVP design to enterprise deployment.',
      capabilities: ['SaaS multitenancy architecture', 'Subscription payment hookups', 'User role-permission matrices', 'Rapid prototype iterations'],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="4"></circle><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"></line><line x1="19.07" y1="4.93" x2="14.83" y2="9.17"></line><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"></line><line x1="9.17" y1="14.83" x2="4.93" y2="19.07"></line></svg>
      )
    },
    {
      title: 'DevOps & Support Services',
      desc: '24/7 server monitoring, active logging (ElasticSearch/Logstash), Docker image builds, automated backup cron jobs, and custom support SLAs.',
      capabilities: ['GitLab/GitHub CI/CD pipelines', 'Elastic/Kibana log dashboards', 'Kubernetes cluster operations', '24/7 SLA standby support'],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
      )
    }
  ];

  return (
    <div className="services-page animate-slide-up">
      {/* Header */}
      <section className="page-header-section">
        <div className="container text-center">
          <span className="accent-badge">Our Expertise</span>
          <h1>Our Core Services</h1>
          <p className="page-header-lead">
            We deliver enterprise-grade engineering, cloud systems, and consulting services from Pune to fuel your corporate operations.
          </p>
        </div>
      </section>

      {/* Services Showcase Grid */}
      <section className="services-grid-section section-padding">
        <div className="container">
          <div className="grid grid-2 stagger-grid">
            {services.map((srv, idx) => (
              <div key={idx} className="service-card glass-card">
                <div className="service-header">
                  <div className="service-icon-box">{srv.icon}</div>
                  <h2>{srv.title}</h2>
                </div>
                <p className="service-desc">{srv.desc}</p>
                <div className="service-capabilities-box">
                  <h4>Core Capabilities:</h4>
                  <ul className="caps-list">
                    {srv.capabilities.map((cap, cidx) => (
                      <li key={cidx}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="check-icon"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
