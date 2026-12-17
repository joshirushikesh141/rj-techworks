import React, { useEffect, useState } from 'react';
import BrandLogo from './BrandLogo';
import { sendFormEmail } from '../utils/sendFormEmail';
import './Footer.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Footer({ setCurrentPage }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ loading: false, success: '', error: '' });
  const [legalDocument, setLegalDocument] = useState(null);

  useEffect(() => {
    if (!legalDocument) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setLegalDocument(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [legalDocument]);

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
      const result = await sendFormEmail({
        subscriber_email: trimmed,
        email: trimmed,
        _replyto: trimmed,
        _subject: 'RJTechWorks Newsletter Subscription',
        message: `New newsletter subscription from ${trimmed}`
      });

      if (result.ok) {
        setStatus({ loading: false, success: 'Thank you for subscribing!', error: '' });
        setEmail('');
        setTimeout(() => setStatus((prev) => ({ ...prev, success: '' })), 5000);
      } else {
        setStatus({
          loading: false,
          success: '',
          error: result.message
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

  const handleLinkClick = (e, pageId) => {
    if (e) e.preventDefault();
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* Info Column */}
        <div className="footer-col info-col">
          <a href="/" className="footer-logo" onClick={(e) => handleLinkClick(e, 'home')}>
            <BrandLogo size={38} showTagline={true} />
          </a>
          <p className="footer-desc">
            Next-generation software engineering and IT consulting services from Pune, India. Delivering scalable cloud, web, mobile, and AI-driven systems worldwide.
          </p>
          <div className="footer-socials">
            <a href="https://www.linkedin.com/in/rushikesh-joshi-268248165/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="https://x.com/Rushike55102526" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Twitter">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><a href="/" onClick={(e) => handleLinkClick(e, 'home')}>Home</a></li>
            <li><a href="/about" onClick={(e) => handleLinkClick(e, 'about')}>About Us</a></li>
            <li><a href="/services" onClick={(e) => handleLinkClick(e, 'services')}>Services</a></li>
            <li><a href="/products" onClick={(e) => handleLinkClick(e, 'products')}>Products</a></li>
            <li><a href="/technologies" onClick={(e) => handleLinkClick(e, 'technologies')}>Technologies</a></li>
            <li><a href="/industries" onClick={(e) => handleLinkClick(e, 'industries')}>Industries</a></li>
            <li><a href="/team" onClick={(e) => handleLinkClick(e, 'team')}>Team</a></li>
            <li><a href="/careers" onClick={(e) => handleLinkClick(e, 'careers')}>Careers</a></li>
            <li><a href="/contact" onClick={(e) => handleLinkClick(e, 'contact')}>Contact</a></li>
          </ul>
        </div>

        {/* Corporate Address Column */}
        <div className="footer-col address-col">
          <h3>Corporate Office</h3>
          <p className="footer-address">
            <strong>RJTechWorks</strong><br />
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
        <p>&copy; {new Date().getFullYear()} RJTechWorks, Pune. All Rights Reserved. Serving domestic and international enterprise clients.</p>
        <div className="footer-bottom-links">
          <a href="#privacy" onClick={(e) => { e.preventDefault(); setLegalDocument('privacy'); }}>Privacy Policy</a>
          <a href="#terms" onClick={(e) => { e.preventDefault(); setLegalDocument('terms'); }}>Terms of Service</a>
        </div>
      </div>

      {legalDocument && (
        <div
          className="legal-modal-overlay"
          onClick={(event) => {
            if (event.target === event.currentTarget) setLegalDocument(null);
          }}
        >
          <section
            className="legal-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
          >
            <button
              type="button"
              className="legal-modal-close"
              onClick={() => setLegalDocument(null)}
              aria-label="Close document"
              autoFocus
            >
              ×
            </button>

            {legalDocument === 'privacy' ? (
              <>
                <span className="accent-badge">RJTechWorks</span>
                <h2 id="legal-modal-title">Privacy Policy</h2>
                <p className="legal-updated">Last updated: December 17, 2026</p>

                <h3>Information you provide</h3>
                <p>When you use our contact form, career application form, or newsletter signup, you may provide your name, email address, experience details, and the message or application information you choose to submit.</p>

                <h3>How submissions are handled</h3>
                <p>Form submissions are sent to RJTechWorks by FormSubmit, a third-party form delivery service. The information is used to respond to enquiries, review applications, or manage newsletter requests. FormSubmit processes submissions under its own privacy practices.</p>

                <h3>Keep sensitive information out of forms</h3>
                <p>Please do not submit passwords, one-time passcodes, payment card or bank details, or other sensitive financial information through this website.</p>

                <div className="legal-alert" role="note">
                  <strong>Fraud and payment warning</strong>
                  <p>This website does not accept payments. Do not send money or share banking details, passwords, or OTPs with anyone claiming to represent RJTechWorks. Be cautious of unsolicited payment requests, job offers, deposits, or registration fees.</p>
                </div>

                <h3>Third-party services and links</h3>
                <p>Our forms rely on FormSubmit to deliver messages. The website may also link to third-party sites; their privacy policies and practices are separate from ours.</p>

                <h3>Questions</h3>
                <p>For a privacy question or to request help with information you submitted, contact us through the Contact page on this website.</p>
              </>
            ) : (
              <>
                <span className="accent-badge">RJTechWorks</span>
                <h2 id="legal-modal-title">Terms of Service</h2>
                <p className="legal-updated">Last updated: December 17, 2026</p>

                <h3>Using this website</h3>
                <p>This website provides general information about RJTechWorks, its services, products, careers, and ways to contact the team. Information may be updated as the business changes.</p>

                <h3>No payments through this website</h3>
                <p>RJTechWorks does not collect payments through this website. Do not transfer money, pay an interview or registration fee, or act on a payment request just because it uses our name, logo, or a similar-looking email address.</p>

                <div className="legal-alert" role="note">
                  <strong>Stay alert for impersonation and fraud</strong>
                  <p>Fraudsters may impersonate companies or recruiters. Independently verify any request using the Contact page on rjtechworks.online before sharing information or taking action. Never share an OTP, password, card details, or bank credentials. Report suspicious messages and do not open unexpected payment links.</p>
                </div>

                <h3>Enquiries and applications</h3>
                <p>Submitting a contact or career form does not create a contract, guarantee a job, or require payment. Please provide information you are authorized to share and keep sensitive financial or account credentials out of submissions.</p>

                <h3>Third-party websites</h3>
                <p>Links to external websites are provided for convenience. RJTechWorks does not control those sites and their terms apply when you use them.</p>
              </>
            )}
          </section>
        </div>
      )}
    </footer>
  );
}
