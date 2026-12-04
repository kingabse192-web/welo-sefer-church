import React from 'react';

interface OrnamentDividerBigProps {
  className?: string;
}

/** Large ornamental divider — gold roulette + rotating crosshead mark */
const OrnamentDividerBig: React.FC<OrnamentDividerBigProps> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 340 38"
    fill="none"
    className={`mx-auto w-full max-w-[330px] ${className}`}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M16 19h84" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1" strokeLinecap="round" />
    <circle cx="119" cy="19" r="2.5" fill="currentColor" fillOpacity="0.95" />
    <path d="M152.5 6l8.5 14 -8.5 14 -8.5-14z" stroke="currentColor" strokeOpacity="0.9" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M152.5 9.5v12M147.5 19h10" stroke="currentColor" strokeOpacity="0.9" strokeWidth="1.2" strokeLinecap="round" />
    <circle cx="183.5" cy="19" r="2.5" fill="currentColor" fillOpacity="0.95" />
    <path d="M211 19h124" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1" strokeLinecap="round" />
    {/* Rotating middle mark */}
    <g className="origin-center animate-[v2-pulse_4s_ease_infinite]" style={{ transformBox: 'fill-box', transformOrigin: '50% 50%', animationDelay: '1s' }}>
      <circle cx="252" cy="19" r="6.5" stroke="currentColor" strokeOpacity="0.35" strokeWidth="0.8" />
      <circle cx="252" cy="19" r="3.5" stroke="currentColor" strokeOpacity="0.8" strokeWidth="1" />
      <circle cx="252" cy="19" r="1.5" fill="currentColor" fillOpacity="0.95" />
    </g>
  </svg>
);

export default OrnamentDividerBig;
