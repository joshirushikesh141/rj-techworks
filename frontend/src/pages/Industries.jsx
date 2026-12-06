import React from 'react';
import './Industries.css';

export default function Industries() {
  const industries = [
    {
      name: 'Banking & Finance',
      desc: 'High-security transaction management systems, distributed ledger logging, and automated compliance pipelines with full audit capabilities.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line><line x1="6" y1="6" x2="18" y2="6"></line><line x1="6" y1="10" x2="18" y2="10"></line><line x1="6" y1="14" x2="18" y2="14"></line></svg>
      )
    },
    {
      name: 'Healthcare',
      desc: 'HIPAA compliant databases, automated clinical workflow integrations, patient portals, and secure health telemetry interfaces.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
      )
    },
    {
      name: 'Retail & E-commerce',
      desc: 'High-concurrency store engines, intelligent pricing algorithms, automated inventory syncing, and custom checkout flows.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
      )
    },
    {
      name: 'Manufacturing',
      desc: 'Industrial IoT analytics dashboards, automated component assembly tracking, inventory logs, and system diagnostics.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
      )
    },
    {
      name: 'Logistics & Supply Chain',
      desc: 'Real-time vehicle telemetry monitors, automated route optimizations, electronic receipt logging, and vendor manager portals.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
      )
    },
    {
      name: 'Education',
      desc: 'Interactive virtual classrooms, automated grading portals, secure student databases, and digital curriculum archives.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"></path></svg>
      )
    },
    {
      name: 'Government & Public Sector',
      desc: 'Highly resilient citizens portals, paperless database architectures, military-grade encryptions, and public request processing portals.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
      )
    }
  ];

  return (
    <div className="industries-page animate-slide-up">
      {/* Header */}
      <section className="page-header-section">
        <div className="container text-center">
          <span className="accent-badge">Market Sectors</span>
          <h1>Industries We Serve</h1>
          <p className="page-header-lead">
            We deliver targeted, domain-specific technological innovations across critical industrial sectors.
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="industries-grid-section section-padding">
        <div className="container">
          <div className="grid grid-3">
            {industries.map((ind, idx) => (
              <div key={idx} className="industry-card glass-card">
                <div className="ind-icon-box">{ind.icon}</div>
                <h3>{ind.name}</h3>
                <p>{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
