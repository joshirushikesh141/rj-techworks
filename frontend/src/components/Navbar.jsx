import React, { useState, useEffect, useRef } from 'react';
import BrandLogo from './BrandLogo';
import './Navbar.css';

const PALETTES = [
  { id: 'ocean', label: 'Ocean Cyan', colors: ['#00f2fe', '#4facfe'] },
  { id: 'violet', label: 'Royal Violet', colors: ['#a855f7', '#ec4899'] },
  { id: 'emerald', label: 'Emerald Mint', colors: ['#10b981', '#06b6d4'] },
  { id: 'amber', label: 'Sunset Amber', colors: ['#f59e0b', '#f43f5e'] }
];

export default function Navbar({ currentPage, setCurrentPage }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [palette, setPalette] = useState('ocean');
  const paletteRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    const savedPalette = localStorage.getItem('color-palette') || 'ocean';
    setTheme(savedTheme);
    setPalette(savedPalette);
    document.documentElement.setAttribute('data-theme', savedTheme);
    document.documentElement.setAttribute('data-palette', savedPalette);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (paletteRef.current && !paletteRef.current.contains(e.target)) {
        setIsPaletteOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const selectPalette = (paletteId) => {
    setPalette(paletteId);
    localStorage.setItem('color-palette', paletteId);
    document.documentElement.setAttribute('data-palette', paletteId);
    setIsPaletteOpen(false);
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'products', label: 'Products' },
    { id: 'technologies', label: 'Technologies' },
    { id: 'industries', label: 'Industries' },
    { id: 'team', label: 'Team' },
    { id: 'careers', label: 'Careers' }
  ];

  const handleLinkClick = (pageId) => {
    setCurrentPage(pageId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activePaletteObj = PALETTES.find((p) => p.id === palette) || PALETTES[0];

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        {/* Brand Logo with explicit spacing before navigation tabs */}
        <div className="nav-logo" onClick={() => handleLinkClick('home')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && handleLinkClick('home')}>
          <BrandLogo size={36} />
        </div>

        {/* Desktop Links */}
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                className={`nav-link-btn ${currentPage === link.id ? 'active' : ''}`}
                onClick={() => handleLinkClick(link.id)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Theme, Color Palette & CTA Area */}
        <div className="nav-actions">
          {/* Color Combination Picker */}
          <div className="palette-switcher" ref={paletteRef}>
            <button
              className="palette-toggle-btn"
              onClick={() => setIsPaletteOpen(!isPaletteOpen)}
              aria-label="Choose color combination"
              title="Switch Color Theme"
            >
              <span
                className="palette-swatch"
                style={{
                  background: `linear-gradient(135deg, ${activePaletteObj.colors[0]}, ${activePaletteObj.colors[1]})`
                }}
              />
            </button>

            {isPaletteOpen && (
              <div className="palette-dropdown glass-card">
                <div className="palette-dropdown-title">Color Theme</div>
                <div className="palette-options">
                  {PALETTES.map((p) => (
                    <button
                      key={p.id}
                      className={`palette-option ${palette === p.id ? 'selected' : ''}`}
                      onClick={() => selectPalette(p.id)}
                    >
                      <span
                        className="palette-swatch"
                        style={{
                          background: `linear-gradient(135deg, ${p.colors[0]}, ${p.colors[1]})`
                        }}
                      />
                      <span>{p.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Day / Dark Mode Toggle */}
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to Day Mode' : 'Switch to Dark Mode'}
            title={theme === 'dark' ? 'Switch to Day Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
            )}
          </button>

          {/* Contact Button */}
          <button
            className="btn btn-primary nav-cta"
            onClick={() => handleLinkClick('contact')}
          >
            Get in Touch
          </button>

          {/* Hamburger Menu Toggle (Mobile) */}
          <button
            className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      {isMobileMenuOpen && (
        <div className="mobile-drawer-backdrop" onClick={() => setIsMobileMenuOpen(false)} />
      )}

      {/* Mobile Drawer Navigation */}
      <div className={`mobile-nav-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                className={`mobile-nav-link-btn ${currentPage === link.id ? 'active' : ''}`}
                onClick={() => handleLinkClick(link.id)}
              >
                {link.label}
              </button>
            </li>
          ))}
          <li>
            <button
              className={`mobile-nav-link-btn ${currentPage === 'contact' ? 'active' : ''}`}
              onClick={() => handleLinkClick('contact')}
            >
              Contact Us
            </button>
          </li>
        </ul>

        <div className="mobile-palette-section">
          <div className="palette-dropdown-title">Color Combination</div>
          <div className="mobile-palette-row">
            {PALETTES.map((p) => (
              <button
                key={p.id}
                className={`mobile-palette-chip ${palette === p.id ? 'selected' : ''}`}
                onClick={() => selectPalette(p.id)}
                title={p.label}
              >
                <span
                  className="palette-swatch"
                  style={{
                    background: `linear-gradient(135deg, ${p.colors[0]}, ${p.colors[1]})`
                  }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
