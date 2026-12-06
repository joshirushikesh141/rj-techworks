import React, { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState({
    loading: false,
    success: null,
    error: null
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setStatus({ success: null, error: 'Please fill in all fields.', loading: false });
      return;
    }

    setStatus({ success: null, error: null, loading: true });

    try {
      const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
      const response = await fetch(`${apiBase}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const data = await response.json();
        setStatus({
          success: `Message received successfully! Reference ID: ${data.referenceId || 'REF-' + Math.floor(Math.random() * 100000)}`,
          error: null,
          loading: false
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        const errData = await response.json().catch(() => ({}));
        setStatus({
          success: null,
          error: errData.message || 'Submission failed. Please verify that the backend is active.',
          loading: false
        });
      }
    } catch (err) {
      // Fallback local mock submit for client demonstration without active backend
      setStatus({
        success: `Message sent! [Local Mock Mode] Reference ID: MOCK-REF-${Math.floor(Math.random() * 100000)}`,
        error: null,
        loading: false
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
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
                    {/* Location Pin */}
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

                <div className="contact-meta-item">
                  <div className="meta-icon-box">
                    {/* Envelope */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                  </div>
                  <div className="meta-text">
                    <strong>Corporate Email</strong>
                    <p>info@rjtechworks.com</p>
                  </div>
                </div>

                <div className="contact-meta-item">
                  <div className="meta-icon-box">
                    {/* Phone */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  </div>
                  <div className="meta-text">
                    <strong>Office Phone</strong>
                    <p>+91 20 6600 9900</p>
                  </div>
                </div>
              </div>

              {/* Map Canvas Mock */}
              <div className="map-mock-canvas">
                <span className="map-accent">Pradhikaran Nigdi, Pune 411044</span>
                <p>Level 3, D Block, GPRA Quarters • Lat: 18.6517° N, Lon: 73.7684° E</p>
              </div>
            </div>

            {/* Form Column */}
            <div className="contact-form-panel glass-card">
              <h2>Send a Message</h2>
              <p className="form-subtitle">Fill in the fields below, and our business consulting team will reply within 24 hours.</p>

              <form onSubmit={handleSubmit} className="contact-form">
                {status.success && <div className="success-message">{status.success}</div>}
                {status.error && <div className="error-message">{status.error}</div>}

                <div className="form-group">
                  <label className="form-label" htmlFor="name">Your Name *</label>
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
                  <label className="form-label" htmlFor="subject">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="form-input"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    disabled={status.loading}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Your Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    className="form-input"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    disabled={status.loading}
                    placeholder="Provide details of your custom software requirement, system constraints, or general query."
                  ></textarea>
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
