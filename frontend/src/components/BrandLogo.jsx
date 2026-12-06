import React from 'react';

export default function BrandLogo({ size = 38, showTagline = false }) {
  const gradId = React.useId ? React.useId().replace(/:/g, '') : 'rjGrad';

  return (
    <div className="brand-logo-wrap" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.7rem' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="brand-logo-svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${gradId}-main`} x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--accent-primary)" />
            <stop offset="100%" stopColor="var(--accent-secondary)" />
          </linearGradient>
          <linearGradient id={`${gradId}-soft`} x1="8" y1="40" x2="40" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--accent-secondary)" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {/* Outer hexagonal tech frame */}
        <path
          d="M24 3L42.1865 13.5V34.5L24 45L5.81347 34.5V13.5L24 3Z"
          fill={`url(#${gradId}-soft)`}
          stroke={`url(#${gradId}-main)`}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Inner circuit prism */}
        <path
          d="M24 9.5L36.5 16.75V31.25L24 38.5L11.5 31.25V16.75L24 9.5Z"
          stroke={`url(#${gradId}-main)`}
          strokeOpacity="0.35"
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />

        {/* Stylized geometric R + J monogram */}
        <path
          d="M16 30V17H22.2C24.4 17 25.8 18.2 25.8 20.1C25.8 21.7 24.8 22.8 23.1 23.2L26.2 30"
          stroke={`url(#${gradId}-main)`}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 23.3H22"
          stroke={`url(#${gradId}-main)`}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M31.5 17V26.4C31.5 28.6 30.1 30.1 28 30.1C27.1 30.1 26.4 29.8 25.9 29.4"
          stroke={`url(#${gradId}-main)`}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Accent pulse node */}
        <circle cx="31.5" cy="14" r="1.9" fill="var(--accent-primary)" />
      </svg>

      <div className="brand-wordmark">
        <span className="logo-text">RJ-TechWorks</span>
        {showTagline && <span className="logo-subtext">Engineering Digital Future</span>}
      </div>
    </div>
  );
}
