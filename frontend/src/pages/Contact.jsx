import React, { useEffect, useRef, useState } from 'react';
import { sendFormEmail } from '../utils/sendFormEmail';
import './Contact.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(name, value) {
  const trimmed = value.trim();
  switch (name) {
    case 'name':
      if (!trimmed) return 'Please enter your name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
      return '';
    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid email address (e.g., name@company.com).';
      return '';
    case 'subject':
      if (!trimmed) return 'Please enter a subject.';
      if (trimmed.length < 3) return 'Subject must be at least 3 characters.';
      return '';
    case 'message':
      if (!trimmed) return 'Please enter your message.';
      if (trimmed.length < 10) return 'Message must be at least 10 characters.';
      return '';
    default:
      return '';
  }
}

export default function Contact({ scrollTarget, onScrolled }) {
  const formPanelRef = useRef(null);
  const nameInputRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({
    loading: false,
    success: null,
    error: null
  });

  useEffect(() => {
    if (scrollTarget !== 'send-message') return;
    window.scrollTo(0, 0);
    const timer = setTimeout(() => {
      formPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (window.innerWidth >= 768) {
        setTimeout(() => {
          nameInputRef.current?.focus({ preventScroll: true });
        }, 350);
      }
      onScrolled?.();
    }, 120);
    return () => clearTimeout(timer);
  }, [scrollTarget, onScrolled]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
    if (status.error) {
      setStatus((prev) => ({ ...prev, error: null }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const err = validateField(name, value);
    if (err) {
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const validateAll = () => {
    const nextErrors = {};
    Object.keys(formData).forEach((key) => {
      const err = validateField(key, formData[key]);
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
        error: 'Please fix the highlighted fields before sending.',
        loading: false
      });
      return;
    }

    setStatus({ success: null, error: null, loading: true });

    try {
      const result = await sendFormEmail({
        name: formData.name.trim(),
        email: formData.email.trim(),
        _replyto: formData.email.trim(),
        subject: formData.subject.trim(),
        _subject: `RJ-TechWorks Inquiry: ${formData.subject.trim()}`,
        message: formData.message.trim()
      });

      if (result.ok) {
        const refId = `REF-${Math.floor(100000 + Math.random() * 900000)}`;
        setStatus({
          success: `Thank you, ${formData.name.trim()}! Your message has been sent (Reference ID: ${refId}).`,
          error: null,
          loading: false
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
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
        error: 'Network error while sending message. Please check your connection and try again.',
        loading: false
      });
    }
  };

  return (
    <div className="contact-page animate-slide-up">
      {/* Header */}
      <section className="page-header-section">
        <div className="container text-center">
          <span className="accent-badge">Get in Touch</span>
          <h1>Contact RJ-TechWorks</h1>
          <p className="page-header-lead">
            Have a project in mind or need technical experts? Connect with our Pune headquarters today.
          </p>
        </div>
      </section>

      {/* Contact Panel Grid */}
      <section className="contact-section section-padding">
        <div className="container">
          <div className="grid grid-2">
            {/* Info Column */}
            <div className="contact-info-panel glass-card">
              <h2>Contact Information</h2>
              <p className="contact-intro">
                Whether you represent a domestic Indian enterprise or an international brand, we are excited to explore your digital needs.
              </p>

              <div className="contact-meta-list">
                <div className="contact-meta-item">
                  <div className="meta-icon-box">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                  </div>
                  <div className="meta-text">
                    <strong>Corporate Headquarters</strong>
                    <p>
                      Level 3, D Block, GPRA Quarters,<br />
                      Pradhikaran Nigdi, Pune 411044,<br />
                      Maharashtra, India
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Canvas Mock */}
              <div className="map-mock-canvas">
                <span className="map-accent">Pradhikaran Nigdi, Pune 411044</span>
                <p>Level 3, D Block, GPRA Quarters</p>
              </div>
            </div>

            {/* Form Column */}
            <div id="send-message" ref={formPanelRef} className="contact-form-panel glass-card">
              <h2>Send a Message</h2>
              <p className="form-subtitle">Fill in the fields below, and our business consulting team will reply within 24 hours.</p>

              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                {status.success && <div className="success-message" role="status">{status.success}</div>}
                {status.error && <div className="error-message" role="alert">{status.error}</div>}

                <div className="form-group">
                  <label className="form-label" htmlFor="name">Your Name *</label>
                  <input
                    ref={nameInputRef}
                    type="text"
                    id="name"
                    name="name"
                    className={`form-input ${errors.name ? 'input-error' : ''}`}
                    value={formData.name}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    disabled={status.loading}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    placeholder="Enter your full name"
                  />
                  {errors.name && <div id="name-error" className="error-text">{errors.name}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className={`form-input ${errors.email ? 'input-error' : ''}`}
                    value={formData.email}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    disabled={status.loading}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    placeholder="you@company.com"
                  />
                  {errors.email && <div id="email-error" className="error-text">{errors.email}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="subject">Subject *</label>
                  <input
                    ref={nameInputRef}
                    type="text"
                    id="subject"
                    name="subject"
                    className={`form-input ${errors.subject ? 'input-error' : ''}`}
                    value={formData.subject}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    disabled={status.loading}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                    placeholder="Project inquiry or consultation topic"
                  />
                  {errors.subject && <div id="subject-error" className="error-text">{errors.subject}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Your Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    className={`form-input ${errors.message ? 'input-error' : ''}`}
                    value={formData.message}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    disabled={status.loading}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    placeholder="Provide details of your custom software requirement, system constraints, or general query."
                  ></textarea>
                  {errors.message && <div id="message-error" className="error-text">{errors.message}</div>}
                </div>

                <button type="submit" className="btn btn-primary w-100" disabled={status.loading}>
                  {status.loading ? 'Sending Message...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
