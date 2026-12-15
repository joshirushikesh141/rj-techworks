import React from 'react';
import './Team.css';

function TeamSection({ badge, title, members, columns = 2, altBg = false }) {
  return (
    <section
      className="team-section-block section-padding"
      style={altBg ? { backgroundColor: 'var(--bg-secondary)' } : undefined}
    >
      <div className="container">
        <div className="section-title">
          <span className="accent-badge">{badge}</span>
          <h2>{title}</h2>
        </div>

        <div className={`grid grid-${columns} stagger-grid`}>
          {members.map((member) => (
            <div key={member.name} className="team-card glass-card">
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
  );
}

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
      name: 'Saurabh Asalkar',
      role: 'Lead Cloud Operations Architect',
      bio: 'DevOps professional specializing in automated GitHub CI/CD pipelines, Docker containerization, and AWS load balancing setups.',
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

  const hrTeam = [
    {
      name: 'Manjari Joshi',
      role: 'HR Lead — Talent Acquisition & People Operations',
      bio: 'Leads technical recruitment, onboarding workflows, and employee engagement initiatives to build high-performing engineering teams.',
      specialty: 'Talent Acquisition, Onboarding, HR Operations'
    },
    {
      name: 'Kalyani Joshi',
      role: 'HR Specialist — Culture & Workforce Management',
      bio: 'Oversees organizational culture, performance enablement, training coordination, and cross-team people support across Pune operations.',
      specialty: 'People & Culture, Performance, Employee Relations'
    }
  ];

  const mediaPartners = [
    {
      name: 'Amit Parve',
      role: 'Digital & Media Partner',
      bio: 'Leads brand strategy, digital outreach, creative campaigns, and media communications to expand RJ-TechWorks’ market presence.',
      specialty: 'Digital Marketing, Brand Strategy, Media Outreach'
    },
    {
      name: 'Akshay Parve',
      role: 'Digital & Media Partner',
      bio: 'Drives digital growth initiatives, media production, and online brand positioning across domestic and international channels.',
      specialty: 'Digital Growth, Content Strategy, Media Production'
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
            An elite team of software engineers, cloud architects, HR leaders, and strategic advisors based in Pune.
          </p>
        </div>
      </section>

      <TeamSection badge="Leadership" title="Founding Directors" members={leadership} columns={2} />
      <TeamSection badge="Technical Experts" title="Engineering Leaders" members={experts} columns={2} altBg />
      <TeamSection badge="Strategy" title="Advisory Board" members={advisors} columns={3} />
      <TeamSection badge="People & Culture" title="Human Resources" members={hrTeam} columns={2} altBg />
      <TeamSection badge="Partners" title="Digital & Media Partners" members={mediaPartners} columns={2} />
    </div>
  );
}
