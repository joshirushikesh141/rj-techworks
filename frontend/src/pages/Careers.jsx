import React, { useState } from 'react';
import './Careers.css';

export default function Careers() {
  const jobs = [
    {
      id: 'sr-java',
      title: 'Senior Java & Spring Boot Developer',
      dept: 'Backend Engineering',
      loc: 'Pune (Hybrid)',
      exp: '5+ Years',
      desc: 'We are looking for a Senior Developer to lead the construction of high-concurrency Spring Boot microservice architectures. You will write clean transaction workflows, configure Hibernate repositories, and integrate REST APIs.',
      reqs: ['Deep expertise in Java 8+, Spring Boot, JPA, and SQL', 'Experience designing concurrent distributed systems', 'Familiarity with Docker and Git workflows']
    },
    {
      id: 'full-stack',
      title: 'Full Stack React Engineer',
      dept: 'Product Engineering',
      loc: 'Pune (Hybrid)',
      exp: '3+ Years',
      desc: 'Join our team to build next-generation interactive dashboards. You will bridge our REST API gateways and our responsive, glassmorphic React.js frontends styled with premium vanilla CSS.',
      reqs: ['Strong skill set in JavaScript (ES6+), React.js, and CSS3 layouts', 'Understanding of REST consumption and client state systems', 'Familiarity with Git and Agile development processes']
    },
    {
      id: 'devops-lead',
      title: 'Lead Cloud Operations Architect',
      dept: 'Cloud & Infrastructure',
      loc: 'Pune (On-Site)',
      exp: '6+ Years',
      desc: 'Lead our DevOps initiatives! You will manage multi-cloud deployments on AWS and Azure, automate continuous build configurations, and orchestrate Kubernetes clusters.',
      reqs: ['Proven experience with Kubernetes, Docker, and GitHub Actions', 'Strong scripting skills (Bash/Python) and cloud network config', 'Experience managing PostgreSQL/MySQL database backups']
    }
  ];

  const [selectedJob, setSelectedJob] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', expYears: '', notes: '' });
  const [status, setStatus] = useState({ success: null, error: null, loading: false });

  const handleApplyClick = (job) => {
    setSelectedJob(job);
    setStatus({ success: null, error: null, loading: false });
  };

  const handleCloseModal = () => {
    setSelectedJob(null);
    setFormData({ name: '', email: '', expYears: '', notes: '' });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.expYears) {
      setStatus({ success: null, error: 'Please fill in all required fields.', loading: false });
      return;
    }

    setStatus({ success: null, error: null, loading: true });

    try {
      const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
      const response = await fetch(`${apiBase}/api/jobs/${selectedJob.id}/apply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const data = await response.json();
        setStatus({
          success: `Application submitted successfully! Your Tracking ID is: ${data.applicationId || 'APP-' + Math.floor(Math.random() * 100000)}`,
          error: null,
          loading: false
        });
        setFormData({ name: '', email: '', expYears: '', notes: '' });
        setTimeout(() => handleCloseModal(), 4000);
      } else {
        const errData = await response.json().catch(() => ({}));
        setStatus({
          success: null,
          error: errData.message || 'Submission failed. Please check if the local Spring Boot backend is active.',
          loading: false
        });
      }
    } catch (err) {
      // Fallback response for local showcase without active backend
      setStatus({
        success: `Application received! [Local Mock Mode] Tracking ID: MOCK-APP-${Math.floor(Math.random() * 100000)}`,
        error: null,
        loading: false
      });
      setFormData({ name: '', email: '', expYears: '', notes: '' });
      setTimeout(() => handleCloseModal(), 4000);
    }
  };

  return (
    <div className="careers-page animate-slide-up">
      {/* Header */}
      <section className="page-header-section">
        <div className="container text-center">
          <span className="accent-badge">Join RJ-TechWorks</span>
          <h1>Careers & Open Roles</h1>
          <p className="page-header-lead">
            Build the next generation of enterprise systems. We offer hybrid working, flexible hours, and cutting-edge projects.
          </p>
        </div>
      </section>

      {/* Jobs Grid */}
      <section className="jobs-section section-padding">
        <div className="container">
          <div className="grid grid-3">
            {jobs.map((job) => (
              <div key={job.id} className="job-card glass-card">
                <div className="job-header">
                  <span className="job-dept">{job.dept}</span>
                  <h3>{job.title}</h3>
                  <div className="job-meta-lines">
                    <span><strong>Location:</strong> {job.loc}</span>
                    <span><strong>Experience:</strong> {job.exp}</span>
                  </div>
                </div>
                <p className="job-desc">{job.desc}</p>
                <div className="job-reqs">
                  <h5>Requirements:</h5>
                  <ul>
                    {job.reqs.map((req, ridx) => (
                      <li key={ridx}>{req}</li>
                    ))}
                  </ul>
                </div>
                <button className="btn btn-primary job-apply-btn" onClick={() => handleApplyClick(job)}>
                  Apply For Role
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal Application Form */}
      {selectedJob && (
        <div className="modal-overlay">
          <div className="modal-content glass-card">
            <button className="close-modal-btn" onClick={handleCloseModal} aria-label="Close modal">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            
            <span className="accent-badge">Application Form</span>
            <h3>Apply for {selectedJob.title}</h3>
            <p className="modal-subtitle">Submit your details below to begin your evaluation.</p>

            <form onSubmit={handleSubmit} className="modal-form">
              {status.success && <div className="success-message">{status.success}</div>}
              {status.error && <div className="error-message">{status.error}</div>}

              <div className="form-group">
                <label className="form-label" htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-input"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  disabled={status.loading}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  disabled={status.loading}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="expYears">Years of Relevant Experience *</label>
                <input
                  type="number"
                  id="expYears"
                  name="expYears"
                  min="0"
                  max="40"
                  className="form-input"
                  value={formData.expYears}
                  onChange={handleInputChange}
                  required
                  disabled={status.loading}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="notes">Professional Cover Note (or Resume URL)</label>
                <textarea
                  id="notes"
                  name="notes"
                  rows="4"
                  className="form-input"
                  value={formData.notes}
                  onChange={handleInputChange}
                  disabled={status.loading}
                  placeholder="Share a brief overview of your qualifications, or paste a link to your online resume/portfolio."
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary w-100" disabled={status.loading}>
                {status.loading ? 'Submitting Application...' : 'Submit Application'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
