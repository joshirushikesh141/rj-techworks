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
      const response = await fetch('https://formsubmit.co/ajax/joshirushikesh141@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _replyto: formData.email,
          subject: formData.subject,
          _subject: `RJ-TechWorks Inquiry: ${formData.subject}`,
          message: formData.message,
          _template: 'table'
        })
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok && (data.success === 'true' || data.success === true)) {
        const refId = `REF-${Math.floor(100000 + Math.random() * 900000)}`;
        setStatus({
          success: `Thank you, ${formData.name}! Your message has been sent (Reference ID: ${refId}).`,
          error: null,
          loading: false
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({
          success: null,
          error: data.message || 'Unable to send message right now. Please try again in a moment.',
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
              </div>

              {/* Map Canvas Mock */}
              <div className="map-mock-canvas">
                <span className="map-accent">Pradhikaran Nigdi, Pune 411044</span>
                <p>Level 3, D Block, GPRA Quarters</p>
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
