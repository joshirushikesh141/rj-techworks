import React from 'react';
import './Team.css';

export default function Team() {
  const leadership = [
    {
      name: 'Rushikesh Joshi',
      role: 'Founder & Chief Technology Officer',
      bio: 'Enterprise Systems Architect with 15+ years of experience designing robust microservice layers and transactional backends. Oversees the primary architectural standards for all client deliverables.',
      specialty: 'System Design, Spring Boot, Multi-Cloud'
    },
    {
      name: 'Vidya Joshi',
      role: 'Co-Founder & Chief Operations Officer',
      bio: 'Product Strategist and Business Consultant with a stellar track record in digital transformation, technical project management, and global operations coordination.',
      specialty: 'Agile Delivery, Client Relations, QA'
    }
  ];

  const experts = [
    {
      name: 'Shilpa Deshmukh',
      role: 'Principal Backend Engineer',
      bio: 'Specializes in high-concurrency Java systems, Hibernate database mapping, microservice API design, and distributed data pipelines.',
      specialty: 'Java, Spring Boot, MySQL/Postgres'
    },
    {
      name: 'Akshay Parve',
      role: 'Lead Cloud Operations Architect',
      bio: 'DevOps professional specializing in automated GitHub CI/CD pipelines, Docker container containerization, and AWS load balancing setups.',
      specialty: 'Docker, Kubernetes, AWS, Git'
    }
  ];

  const advisors = [
    {
      name: 'Lakshmikant Joshi',
      role: 'Advisory Board Member — Data & Azure',
      bio: 'Advises on large-scale data engineering pipelines, Microsoft Azure cloud platforms, and modern enterprise data warehouse architectures.',
      specialty: 'Data Engineering, Azure, Data Warehouse'
    },
    {
      name: 'Aditya Deshpande',
      role: 'Technical Master & Node.js Developer',
      bio: 'Technical master specializing in high-throughput Node.js backend development, event-driven APIs, and resilient distributed services.',
      specialty: 'Node.js, Backend Engineering, APIs'
    },
    {
      name: 'Aishwarya Joshi',
      role: 'Technical Master & C# / .NET Developer',
      bio: 'Technical master specializing in enterprise C# and .NET development, robust application architecture, and high-reliability system integration.',
      specialty: 'C#, .NET, Enterprise Systems'
    }
  ];

  return (
    <div className="team-page animate-slide-up">
      {/* Header */}
      <section className="page-header-section">
        <div className="container text-center">
          <span className="accent-badge">Corporate Structure</span>
          <h1>Meet Our Team</h1>
          <p className="page-header-lead">
            An elite team of software engineers, cloud architects, and strategic advisors based in Pune.
          </p>
        </div>
      </section>

      {/* Founders Section */}
      <section className="team-section-block section-padding">
        <div className="container">
          <div className="section-title">
            <span className="accent-badge">Leadership</span>
            <h2>Founding Directors</h2>
          </div>

          <div className="grid grid-2 stagger-grid">
            {leadership.map((member, idx) => (
              <div key={idx} className="team-card glass-card">
                <div className="team-meta">
                  <h3>{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                </div>
                <p className="team-bio">{member.bio}</p>
                <div className="team-skills">
                  <strong>Focus:</strong> <span>{member.specialty}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Experts Section */}
      <section className="team-section-block section-padding" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-title">
            <span className="accent-badge">Technical Experts</span>
            <h2>Engineering Leaders</h2>
          </div>

          <div className="grid grid-2 stagger-grid">
            {experts.map((member, idx) => (
              <div key={idx} className="team-card glass-card">
                <div className="team-meta">
                  <h3>{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                </div>
                <p className="team-bio">{member.bio}</p>
                <div className="team-skills">
                  <strong>Focus:</strong> <span>{member.specialty}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Team */}
      <section className="team-section-block section-padding">
        <div className="container">
          <div className="section-title">
            <span className="accent-badge">Strategy</span>
            <h2>Advisory Board</h2>
          </div>

          <div className="grid grid-3 stagger-grid">
            {advisors.map((member, idx) => (
              <div key={idx} className="team-card glass-card">
                <div className="team-meta">
                  <h3>{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                </div>
                <p className="team-bio">{member.bio}</p>
                <div className="team-skills">
                  <strong>Focus:</strong> <span>{member.specialty}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
