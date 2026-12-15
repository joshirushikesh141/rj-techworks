import React, { useEffect, useRef, useState } from 'react';
import BrandLogo from '../components/BrandLogo';
import DottedWave from '../components/DottedWave';
import './Home.css';

export default function Home({ setCurrentPage }) {
  const [typedText, setTypedText] = useState('');
  const showcaseCardRef = useRef(null);
  const fullText = 'Engineering Next-Gen Digital Solutions';

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.substring(0, index));
      index++;
      if (index > fullText.length) {
        clearInterval(interval);
      }
    }, 52);
    return () => clearInterval(interval);
  }, []);

  const handleCTA = (pageId, sectionId = null) => {
    setCurrentPage(pageId, sectionId);
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const servicesPreview = [
    {
      title: 'Custom Software Development',
      desc: 'High-performance bespoke software products tailored to resolve your exact business challenges and scale seamlessly.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
      )
    },
    {
      title: 'Web Development',
      desc: 'Fast-loading, SEO-optimized React.js applications featuring modern glassmorphic UI, smooth motion, and clean API integration.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
      )
    },
    {
      title: 'Cloud Solutions',
      desc: 'Scale globally with secure cloud-native architectures, serverless models, and automated CI/CD deployment pipelines.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>
      )
    },
    {
      title: 'AI & Automation',
      desc: 'Unlock business intelligence and automate repetitive operations with custom cognitive AI workflows and predictive analytics.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8 12h8"></path><path d="M12 8v8"></path></svg>
      )
    }
  ];

  const technologies = [
    { name: 'Java & Spring Boot', desc: 'Backend Microservices' },
    { name: 'React.js & Vite', desc: 'Modern Interactive UIs' },
    { name: 'REST APIs & Microservices', desc: 'Scalable Integrations' },
    { name: 'PostgreSQL & MySQL', desc: 'ACID Data Persistence' },
    { name: 'Cloud & Git CI/CD', desc: 'Automated Delivery' }
  ];

  const whyChooseUs = [
    { title: 'Architecture-First Delivery', desc: 'Clean, modular Java & React codebases engineered for long-term maintainability and horizontal scale.' },
    { title: 'Security & Compliance', desc: 'Strict input validation, encrypted transport, and audit-ready workflows built for regulated industries.' },
    { title: 'Global & Domestic Reach', desc: 'Headquartered in Pune, India, delivering agile software across Banking, Healthcare, Retail, and Logistics.' }
  ];

  const industriesHighlight = [
    'Banking & Finance',
    'Healthcare',
    'Retail',
    'Manufacturing',
    'Logistics',
    'Education',
    'Government'
  ];

  return (
    <div className="home-page">
      {/* Hero + Overview Combined Wave Band */}
      <div className="hero-overview-band">
        <div className="hero-wave-backdrop" aria-hidden="true">
          <DottedWave cardRef={showcaseCardRef} />
        </div>

        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="glow-bg" style={{ top: '8%', left: '10%', width: '420px', height: '420px', backgroundColor: 'var(--hero-glow-1)' }} />
          <div className="glow-bg" style={{ bottom: '12%', right: '8%', width: '380px', height: '380px', backgroundColor: 'var(--hero-glow-2)' }} />
          <div className="glow-bg" style={{ top: '42%', right: '32%', width: '280px', height: '280px', backgroundColor: 'var(--hero-glow-3)' }} />

        <div className="container hero-container">
          <div className="hero-layout">
            <div className="hero-content">
              <span className="accent-badge">
                <span className="pulse-dot" />
                Pune HQ • Global IT Consulting
              </span>
              <h1 className="hero-title">
                RJ-TechWorks <br />
                <span className="hero-typed-wrap">
                  <span className="hero-typed-ghost" aria-hidden="true">{fullText}|</span>
                  <span className="hero-typed-live">
                    <span className="gradient-text">{typedText}</span>
                    <span className="cursor-blink">|</span>
                  </span>
                </span>
              </h1>
              <p className="hero-description">
                Based in Pradhikaran Nigdi, Pune, we architect, engineer, and deploy high-performance custom software, SaaS products, cloud infrastructure, and AI automation for domestic and international clients.
              </p>
              <div className="hero-actions">
                <button className="btn btn-primary" onClick={() => handleCTA('services')}>
                  Explore Services
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </button>
                <button className="btn btn-secondary" onClick={() => handleCTA('products')}>
                  View Our Products
                </button>
              </div>

              <div className="hero-metrics grid grid-3">
                <div className="metric-card glass-card">
                  <h3>99.9%</h3>
                  <p>SLA & Cloud Uptime</p>
                </div>
                <div className="metric-card glass-card">
                  <h3>50+</h3>
                  <p>Projects Delivered</p>
                </div>
                <div className="metric-card glass-card">
                  <h3>15+</h3>
                  <p>Technical Experts</p>
                </div>
              </div>
            </div>

            {/* Interactive Visual Panel */}
            <div className="hero-visual">
              <div ref={showcaseCardRef} className="hero-showcase-card glass-card">
                <div className="showcase-top">
                  <BrandLogo size={32} />
                  <span className="status-pill">
                    <span className="pulse-dot" /> Systems Active
                  </span>
                </div>

                <div className="showcase-pipeline">
                  <div className="pipeline-node">
                    <span className="node-tag">Frontend</span>
                    <strong>React.js</strong>
                    <small>Responsive Glassmorphic UI</small>
                  </div>
                  <div className="pipeline-connector" />
                  <div className="pipeline-node highlight-node">
                    <span className="node-tag">Core API</span>
                    <strong>Java & Spring Boot</strong>
                    <small>REST Microservices Gateway</small>
                  </div>
                  <div className="pipeline-connector" />
                  <div className="pipeline-node">
                    <span className="node-tag">Persistence & Cloud</span>
                    <strong>PostgreSQL / AWS</strong>
                    <small>CI/CD Automated Scale</small>
                  </div>
                </div>

                <div className="showcase-footer">
                  <span>Pradhikaran Nigdi, Pune 411044</span>
                  <button className="mini-link-btn" onClick={() => handleCTA('technologies')}>
                    Explore Stack →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="overview-section section-padding">
        <div className="container">
          <div className="grid grid-2 align-center">
            <div className="overview-image-wrapper">
              <div className="overview-blob glass-card">
                <span className="blob-title">RJ-TechWorks • Pune</span>
                <p>Driven by technical excellence. Delivering scalable software systems engineered for domestic and international growth.</p>
                <div className="blob-stats">
                  <div><strong>HQ:</strong> Pradhikaran Nigdi, Pune</div>
                  <div><strong>Founder:</strong> Rushikesh Joshi</div>
                </div>
              </div>
            </div>
            <div className="overview-text animate-fade-in">
              <span className="accent-badge">Who We Are</span>
              <h2>Empowering Businesses with Digital Scalability</h2>
              <p className="overview-lead">
                RJ-TechWorks is a modern technology consulting firm headquartered in Pune, Maharashtra. We specialize in turning complex workflow challenges into clean, highly scalable software products.
              </p>
              <p>
                Founded by Rushikesh Joshi and Co-Founder Vidya Joshi, alongside technical experts Shilpa Deshmukh and Akshay Parve, we serve domestic Indian enterprises as well as international corporations across Banking, Healthcare, Logistics, and Retail.
              </p>
              <button className="btn btn-secondary overview-btn" onClick={() => handleCTA('about')}>
                Read Our Story
              </button>
            </div>
          </div>
        </div>
      </section>
      </div>

      {/* Services Summary Grid */}
      <section className="services-section section-padding" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-title">
            <span className="accent-badge">Our Services</span>
            <h2>Specialized Software & Cloud Services</h2>
            <p>Our core capabilities span bespoke application engineering, modern web & mobile development, cloud operations, and AI automation.</p>
          </div>

          <div className="grid grid-2 stagger-grid">
            {servicesPreview.map((service, idx) => (
              <div key={idx} className="service-preview-card glass-card">
                <div className="srv-icon-wrapper">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center" style={{ marginTop: '3rem', display: 'flex', justifyContent: 'center' }}>
            <button className="btn btn-primary" onClick={() => handleCTA('services')}>
              View All 8 Services
            </button>
          </div>
        </div>
      </section>

      {/* Products Highlight */}
      <section className="products-preview-section section-padding">
        <div className="container">
          <div className="section-title">
            <span className="accent-badge">Proprietary Products</span>
            <h2>Scalable SaaS Platforms</h2>
            <p>Engineered in-house with microservice architecture to power multi-cloud operations and automated workflows.</p>
          </div>

          <div className="grid grid-2 stagger-grid">
            <div className="product-preview-card glass-card">
              <span className="accent-badge">Cloud Orchestrator</span>
              <h3>TechWorks Nexus</h3>
              <p>AI-driven multi-cloud orchestrator enabling operations teams to monitor and auto-scale infrastructure nodes with 99.99% uptime.</p>
              <button className="mini-link-btn" onClick={() => handleCTA('products')}>Explore Nexus →</button>
            </div>
            <div className="product-preview-card glass-card">
              <span className="accent-badge">Workflow Engine</span>
              <h3>TechWorks CoreFlow</h3>
              <p>High-concurrency transaction and workflow automation platform built on Spring Boot and PostgreSQL with sub-5ms response times.</p>
              <button className="mini-link-btn" onClick={() => handleCTA('products')}>Explore CoreFlow →</button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us & Industries */}
      <section className="why-section section-padding" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-title">
            <span className="accent-badge">Why Choose Us</span>
            <h2>Built for Precision & Scale</h2>
            <p>We combine deep Java & React engineering mastery with transparent agile execution.</p>
          </div>

          <div className="grid grid-3 stagger-grid" style={{ marginBottom: '3.5rem' }}>
            {whyChooseUs.map((item, idx) => (
              <div key={idx} className="glass-card">
                <div className="why-index">0{idx + 1}</div>
                <h3 style={{ marginBottom: '0.6rem' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem' }}>{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="industries-strip glass-card">
            <div className="industries-strip-header">
              <div>
                <span className="accent-badge" style={{ marginBottom: '0.5rem' }}>Industries Served</span>
                <h3>Domain Expertise Across 7 Verticals</h3>
              </div>
              <button className="btn btn-secondary" onClick={() => handleCTA('industries')}>
                Explore Industries
              </button>
            </div>
            <div className="industries-pills">
              {industriesHighlight.map((ind, idx) => (
                <span key={idx} className="industry-pill">{ind}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech Showcase Grid */}
      <section className="tech-section section-padding">
        <div className="container">
          <div className="grid grid-2-1 align-center">
            <div>
              <span className="accent-badge">Core Expertise</span>
              <h2>Engineered with Modern Stacks</h2>
              <p className="tech-desc">
                We believe in clean code, automated pipelines, microservice structures, and resilient databases. Our engineering choices focus on system longevity, ease of extension, and fast response times.
              </p>
              <div className="tech-showcase-grid">
                {technologies.map((tech, idx) => (
                  <div key={idx} className="tech-item glass-card">
                    <h4>{tech.name}</h4>
                    <p>{tech.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="tech-accent-col text-center">
              <div className="tech-wheel">
                <div className="tech-wheel-glow" aria-hidden="true" />
                <div className="tech-wheel-outer-ring" aria-hidden="true" />
                <div className="tech-wheel-ring" aria-hidden="true" />
                <div className="tech-wheel-inner-ring" aria-hidden="true" />
                <div className="wheel-center">
                  <span className="gradient-text">RJ</span>
                  <small>STACK</small>
                </div>
                <div className="orbit-track">
                  {[
                    { label: 'Java', angle: 0 },
                    { label: 'React.js', angle: 60 },
                    { label: 'Spring Boot', angle: 120 },
                    { label: 'Cloud', angle: 180 },
                    { label: 'PostgreSQL', angle: 240 },
                    { label: 'CI/CD', angle: 300 }
                  ].map((node) => (
                    <div key={node.label} className="orbit-arm" style={{ transform: `rotate(${node.angle}deg)` }}>
                      <div className="orbit-anchor">
                        <div className="orbit-unrotate" style={{ transform: `rotate(-${node.angle}deg)` }}>
                          <div className="orbit-counter">
                            <span className="wheel-orbit">{node.label}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Highlights */}
      <section className="team-highlight-section section-padding" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-title">
            <span className="accent-badge">Leadership & Experts</span>
            <h2>Driven by Proven Engineering Leaders</h2>
            <p>Meet the leadership and technical specialists powering client delivery from Pune.</p>
          </div>
          <div className="grid grid-4 stagger-grid">
            <div className="glass-card team-mini-card">
              <h4>Rushikesh Joshi</h4>
              <span>Founder & CTO</span>
              <p>Systems Architect • Spring Boot & Multi-Cloud</p>
            </div>
            <div className="glass-card team-mini-card">
              <h4>Vidya Joshi</h4>
              <span>Co-Founder & COO</span>
              <p>Product Strategy • Global Delivery</p>
            </div>
            <div className="glass-card team-mini-card">
              <h4>Shilpa Deshmukh</h4>
              <span>Principal Backend Engineer</span>
              <p>Java • Microservices • PostgreSQL</p>
            </div>
            <div className="glass-card team-mini-card">
              <h4>Lakshmikant Joshi</h4>
              <span>Advisory Board — Data & Azure</span>
              <p>Data Engineering • Azure • Data Warehouse</p>
            </div>
          </div>
          <div className="text-center" style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'center' }}>
            <button className="btn btn-secondary" onClick={() => handleCTA('team')}>
              Meet Full Team & Advisors
            </button>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="testimonials-section section-padding">
        <div className="container">
          <div className="section-title">
            <span className="accent-badge">Testimonials</span>
            <h2>Trusted by Industry Leaders</h2>
            <p>Here is what our domestic and international clients say about partnering with RJ-TechWorks.</p>
          </div>

          <div className="grid grid-3 stagger-grid">
            <div className="testimonial-card glass-card">
              <div className="tst-rating">★★★★★</div>
              <p className="tst-quote">"RJ-TechWorks completely re-engineered our core logistics tracking portal. Their Spring Boot microservices structure easily handles our high-traffic scaling needs."</p>
              <div className="tst-client">
                <strong>Director of IT</strong>
                <span>Global Logistics Provider, Singapore</span>
              </div>
            </div>
            <div className="testimonial-card glass-card">
              <div className="tst-rating">★★★★★</div>
              <p className="tst-quote">"Rushikesh and his team delivered an outstanding healthcare clinical database. The application is secure, responsive, and passes all compliance requirements cleanly."</p>
              <div className="tst-client">
                <strong>VP of Product</strong>
                <span>Healthcare Services Corp, Pune</span>
              </div>
            </div>
            <div className="testimonial-card glass-card">
              <div className="tst-rating">★★★★★</div>
              <p className="tst-quote">"Their IT consulting and cloud migration strategies saved us 30% in infrastructure costs while boosting our web deployment speeds by almost double."</p>
              <div className="tst-client">
                <strong>Co-Founder & CTO</strong>
                <span>E-Commerce Retailer, US</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA banner */}
      <section className="cta-section section-padding">
        <div className="glow-bg cta-glow" style={{ top: '20%', left: '30%', width: '500px', height: '160px', backgroundColor: 'var(--hero-glow-1)', filter: 'blur(100px)' }} />
        <div className="container text-center relative-z">
          <span className="accent-badge">Work With Us</span>
          <h2 className="cta-title">Ready to Transform Your Digital Operations?</h2>
          <p className="cta-desc">
            Connect with our Pune engineering team to discuss custom software, cloud migration, or building a scalable SaaS product.
          </p>
          <button className="btn btn-primary btn-lg" onClick={() => handleCTA('contact', 'send-message')}>
            Launch Your Project
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </button>
        </div>
      </section>
    </div>
  );
}
