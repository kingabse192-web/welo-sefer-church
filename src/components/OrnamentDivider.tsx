import React from 'react';

interface OrnamentDividerProps {
  className?: string;
}

const OrnamentDivider: React.FC<OrnamentDividerProps> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 340 22"
    fill="none"
    className={`mx-auto my-6 w-full max-w-[320px] text-current opacity-55 ${className}`}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M16 16h90" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" strokeLinecap="round" />
    <circle cx="118" cy="16" r="2.2" fill="currentColor" fillOpacity="0.85" />
    <path d="M152 6l7 12-7 12-7-12z" stroke="currentColor" strokeOpacity="0.9" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M152 10v9M147.5 16h9" stroke="currentColor" strokeOpacity="0.9" strokeWidth="1.2" strokeLinecap="round" />
    <circle cx="182" cy="16" r="2.2" fill="currentColor" fillOpacity="0.85" />
    <path d="M210 16h90" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

export default OrnamentDivider;
