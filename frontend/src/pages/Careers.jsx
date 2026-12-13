import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { sendFormEmail } from '../utils/sendFormEmail';
import './Careers.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateCareerField(name, value) {
  const trimmed = String(value ?? '').trim();
  switch (name) {
    case 'name':
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
      return '';
    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid email address (e.g., name@company.com).';
      return '';
    case 'expYears': {
      if (!trimmed) return 'Please enter your years of experience.';
      const num = Number(trimmed);
      if (Number.isNaN(num) || num < 0 || num > 40) {
        return 'Experience must be a number between 0 and 40 years.';
      }
      return '';
    }
    default:
      return '';
  }
}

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
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ success: null, appId: null, error: null, loading: false });
  const [copied, setCopied] = useState(false);

  const handleCloseModal = () => {
    setSelectedJob(null);
    setFormData({ name: '', email: '', expYears: '', notes: '' });
    setErrors({});
    setStatus({ success: null, appId: null, error: null, loading: false });
    setCopied(false);
  };

  useEffect(() => {
    if (!selectedJob) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleCloseModal();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedJob]);

  const handleApplyClick = (job) => {
    setSelectedJob(job);
    setFormData({ name: '', email: '', expYears: '', notes: '' });
    setErrors({});
    setStatus({ success: null, appId: null, error: null, loading: false });
    setCopied(false);
  };

  const handleCopyTrackingId = () => {
    if (!status.appId) return;
    navigator.clipboard?.writeText(status.appId).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateCareerField(name, value) }));
    }
    if (status.error) {
      setStatus((prev) => ({ ...prev, error: null }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const err = validateCareerField(name, value);
    if (err) {
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const validateAll = () => {
    const nextErrors = {};
    ['name', 'email', 'expYears'].forEach((key) => {
      const err = validateCareerField(key, formData[key]);
      if (err) nextErrors[key] = err;
    });
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateAll()) {
      setStatus({
        success: null,
        error: 'Please fix the highlighted fields before submitting.',
        loading: false
      });
      return;
    }

    setStatus({ success: null, error: null, loading: true });

    try {
      const result = await sendFormEmail({
        role: selectedJob.title,
        name: formData.name.trim(),
        email: formData.email.trim(),
        _replyto: formData.email.trim(),
        experience_years: formData.expYears.trim(),
        notes: formData.notes.trim() || 'N/A',
        _subject: `RJ-TechWorks Career Application: ${selectedJob.title}`
      });

      if (result.ok) {
        const appId = `APP-${Math.floor(100000 + Math.random() * 900000)}`;
        setStatus({
          success: `Application received for ${selectedJob.title}! Our Pune HR team will reach out via email.`,
          appId,
          error: null,
          loading: false
        });
        setFormData({ name: '', email: '', expYears: '', notes: '' });
        setErrors({});
      } else {
        setStatus({
          success: null,
          error: result.message,
          loading: false
        });
      }
    } catch {
      setStatus({
        success: null,
        error: 'Network error while submitting application. Please check your connection and try again.',
        loading: false
      });
    }
  };

  const modal = selectedJob
    ? createPortal(
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="career-modal-title"
          onClick={handleCloseModal}
        >
          <div className="modal-content glass-card" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="close-modal-btn" onClick={handleCloseModal} aria-label="Close modal">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>

            <span className="accent-badge">
              {status.success ? 'Application Submitted' : 'Application Form'}
            </span>
            <h3 id="career-modal-title">
              {status.success ? `Thank You for Applying` : `Apply for ${selectedJob.title}`}
            </h3>
            <p className="modal-subtitle">
              {status.success
                ? 'Please save your Application Tracking ID below for future reference.'
                : 'Submit your details below to begin your evaluation.'}
            </p>

            {status.success ? (
              <div className="career-success-panel" role="status">
                <div className="success-message" style={{ marginBottom: '1rem' }}>
                  {status.success}
                </div>
                {status.appId && (
                  <div className="tracking-id-box">
                    <span className="tracking-label">Application Tracking ID</span>
                    <div className="tracking-value-row">
                      <strong className="tracking-code">{status.appId}</strong>
                      <button
                        type="button"
                        className="btn btn-secondary copy-id-btn"
                        onClick={handleCopyTrackingId}
                      >
                        {copied ? 'Copied!' : 'Copy ID'}
                      </button>
                    </div>
                  </div>
                )}
                <button type="button" className="btn btn-primary w-100" onClick={handleCloseModal}>
                  Done
                </button>
              </div>
            ) : (
            <form onSubmit={handleSubmit} className="modal-form" noValidate>
              {status.error && <div className="error-message" role="alert">{status.error}</div>}

              <div className="form-group">
                <label className="form-label" htmlFor="career-name">Full Name *</label>
                <input
                  type="text"
                  id="career-name"
                  name="name"
                  className={`form-input ${errors.name ? 'input-error' : ''}`}
                  value={formData.name}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  disabled={status.loading}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'career-name-error' : undefined}
                  placeholder="Enter your full name"
                />
                {errors.name && <div id="career-name-error" className="error-text">{errors.name}</div>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="career-email">Email Address *</label>
                <input
                  type="email"
                  id="career-email"
                  name="email"
                  className={`form-input ${errors.email ? 'input-error' : ''}`}
                  value={formData.email}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  disabled={status.loading}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'career-email-error' : undefined}
                  placeholder="you@example.com"
                />
                {errors.email && <div id="career-email-error" className="error-text">{errors.email}</div>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="career-expYears">Years of Relevant Experience *</label>
                <input
                  type="text"
                  inputMode="numeric"
                  id="career-expYears"
                  name="expYears"
                  className={`form-input ${errors.expYears ? 'input-error' : ''}`}
                  value={formData.expYears}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  disabled={status.loading}
                  aria-invalid={Boolean(errors.expYears)}
                  aria-describedby={errors.expYears ? 'career-exp-error' : undefined}
                  placeholder="e.g., 4"
                />
                {errors.expYears && <div id="career-exp-error" className="error-text">{errors.expYears}</div>}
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
            )}
          </div>
        </div>,
        document.body
      )
    : null;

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

      {modal}
    </div>
  );
}
