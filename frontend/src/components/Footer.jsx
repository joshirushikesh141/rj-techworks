import React, { useState } from 'react';
import BrandLogo from './BrandLogo';
import './Footer.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Footer({ setCurrentPage }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ loading: false, success: '', error: '' });

  const handleEmailChange = (e) => {
    const val = e.target.value;
    setEmail(val);
    if (status.error) {
      const trimmed = val.trim();
      if (!trimmed) {
        setStatus((prev) => ({ ...prev, error: 'Please enter your email address.' }));
      } else if (!EMAIL_REGEX.test(trimmed)) {
        setStatus((prev) => ({ ...prev, error: 'Please enter a valid email address.' }));
      } else {
        setStatus((prev) => ({ ...prev, error: '' }));
      }
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setStatus({ loading: false, success: '', error: 'Please enter your email address.' });
      return;
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      setStatus({ loading: false, success: '', error: 'Please enter a valid email address (e.g., you@company.com).' });
      return;
    }

    setStatus({ loading: true, success: '', error: '' });

    try {
      const response = await fetch('https://formsubmit.co/ajax/rushikeshdevidasjoshi@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          subscriber_email: trimmed,
          email: trimmed,
          _replyto: trimmed,
          _subject: 'RJ-TechWorks Newsletter Subscription',
          message: `New newsletter subscription from ${trimmed}`,
          _template: 'table'
        })
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok && (data.success === 'true' || data.success === true)) {
        setStatus({ loading: false, success: 'Thank you for subscribing!', error: '' });
        setEmail('');
        setTimeout(() => setStatus((prev) => ({ ...prev, success: '' })), 5000);
      } else {
        setStatus({
          loading: false,
          success: '',
          error: data.message || 'Unable to subscribe right now. Please try again.'
        });
      }
    } catch {
      setStatus({
        loading: false,
        success: '',
        error: 'Network error while subscribing. Please check your connection.'
      });
    }
  };

  const handleLinkClick = (pageId) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* Info Column */}
        <div className="footer-col info-col">
          <div className="footer-logo" onClick={() => handleLinkClick('home')}>
            <BrandLogo size={38} showTagline={true} />
          </div>
          <p className="footer-desc">
            Next-generation software engineering and IT consulting services from Pune, India. Delivering scalable cloud, web, mobile, and AI-driven systems worldwide.
          </p>
          <div className="footer-socials">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Twitter">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><button onClick={() => handleLinkClick('home')}>Home</button></li>
            <li><button onClick={() => handleLinkClick('about')}>About Us</button></li>
            <li><button onClick={() => handleLinkClick('services')}>Services</button></li>
            <li><button onClick={() => handleLinkClick('products')}>Products</button></li>
            <li><button onClick={() => handleLinkClick('technologies')}>Technologies</button></li>
            <li><button onClick={() => handleLinkClick('industries')}>Industries</button></li>
            <li><button onClick={() => handleLinkClick('team')}>Team Structure</button></li>
            <li><button onClick={() => handleLinkClick('careers')}>Careers</button></li>
          </ul>
        </div>

        {/* Corporate Address Column */}
        <div className="footer-col address-col">
          <h3>Corporate Office</h3>
          <p className="footer-address">
            <strong>RJ-TechWorks</strong><br />
            Level 3, D Block, GPRA Quarters,<br />
            Pradhikaran Nigdi,<br />
            Pune 411044, Maharashtra,<br />
            India
          </p>
        </div>

        {/* Newsletter Column */}
        <div className="footer-col newsletter-col">
          <h3>Stay Updated</h3>
          <p className="newsletter-text">Subscribe to our newsletter to receive technical insights and corporate news.</p>
          <form className="footer-newsletter-form" onSubmit={handleNewsletterSubmit} noValidate>
            <input
              type="email"
              placeholder="Enter your email"
              className={`newsletter-input ${status.error ? 'input-error' : ''}`}
              value={email}
              onChange={handleEmailChange}
              disabled={status.loading}
              aria-label="Newsletter email address"
              aria-invalid={Boolean(status.error)}
              aria-describedby={status.error ? 'newsletter-error' : undefined}
            />
            <button type="submit" className="btn btn-primary newsletter-btn" disabled={status.loading}>
              {status.loading ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
          {status.error && <div id="newsletter-error" className="error-text" role="alert">{status.error}</div>}
          {status.success && <div className="success-text" role="status">{status.success}</div>}
        </div>
      </div>

      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} RJ-TechWorks, Pune. All Rights Reserved. Serving domestic and international enterprise clients.</p>
        <div className="footer-bottom-links">
          <a href="#privacy" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
          <a href="#terms" onClick={(e) => e.preventDefault()}>Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
