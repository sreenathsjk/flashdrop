import React from 'react';

interface FlashCutLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'icon-only' | 'badge';
  showSubtitle?: boolean;
  className?: string;
}

export const FlashCutLogo: React.FC<FlashCutLogoProps> = ({
  size = 'md',
  variant = 'full',
  showSubtitle = true,
  className = '',
}) => {
  // Dimensions for icon container
  const iconDimensions = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-24 h-24',
  }[size];

  // Font sizes for text
  const textSizes = {
    sm: 'text-base',
    md: 'text-xl sm:text-2xl',
    lg: 'text-3xl sm:text-4xl',
    xl: 'text-4xl sm:text-6xl',
  }[size];

  if (variant === 'badge') {
    return (
      <div className={`relative flex flex-col items-center justify-center text-center ${className}`}>
        {/* Full Circular Logo Badge from image */}
        <div className="relative w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-[#07080c] p-2 border-2 border-yellow-500/40 shadow-[0_0_50px_rgba(234,179,8,0.3)] flex flex-col items-center justify-center overflow-hidden">
          {/* Outer Glowing Ring */}
          <div className="absolute inset-2 rounded-full border border-yellow-400/30 animate-pulse pointer-events-none"></div>

          <svg
            viewBox="0 0 240 240"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="goldGradBadge" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="35%" stopColor="#facc15" />
                <stop offset="100%" stopColor="#eab308" />
              </linearGradient>

              <linearGradient id="goldRingBadge" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#eab308" />
                <stop offset="100%" stopColor="#a16207" />
              </linearGradient>

              <linearGradient id="silverGradBadge" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="60%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>

              <filter id="badgeGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Dark Circular Background */}
            <circle cx="120" cy="120" r="116" fill="#07080c" />

            {/* Glowing Ring */}
            <circle
              cx="120"
              cy="100"
              r="68"
              stroke="url(#goldRingBadge)"
              strokeWidth="6"
              filter="url(#badgeGlow)"
            />
            <circle
              cx="120"
              cy="100"
              r="73"
              stroke="#fef08a"
              strokeWidth="2"
              opacity="0.6"
            />

            {/* Light Flare Flare */}
            <path
              d="M158 50 L195 32 M170 42 L185 36"
              stroke="#ffffff"
              strokeWidth="3"
              strokeLinecap="round"
              filter="url(#badgeGlow)"
            />

            {/* Lightning 'F' */}
            <path
              d="M92 56 H152 L134 82 H110 L103 98 H138 L120 124 H94 L92 56 Z"
              fill="url(#goldGradBadge)"
            />
            <path
              d="M108 110 L132 110 L86 168 L98 128 L108 110 Z"
              fill="url(#silverGradBadge)"
            />

            {/* Text Below Emblem in SVG */}
            <text
              x="120"
              y="200"
              textAnchor="middle"
              className="font-black italic tracking-wider text-2xl uppercase"
              style={{ fontStyle: 'italic', fontWeight: 900 }}
            >
              <tspan fill="url(#goldGradBadge)">FLASH</tspan>
              <tspan fill="url(#silverGradBadge)">CUT</tspan>
            </text>
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Emblem Circle */}
      <div className={`relative ${iconDimensions} rounded-full bg-[#07080c] p-0.5 border border-yellow-500/40 shadow-[0_0_16px_rgba(234,179,8,0.3)] flex items-center justify-center shrink-0 group-hover:shadow-[0_0_28px_rgba(234,179,8,0.5)] transition-all overflow-hidden`}>
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="goldGradIcon" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="40%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#ca8a04" />
            </linearGradient>

            <linearGradient id="goldRingIcon" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#854d0e" />
            </linearGradient>

            <linearGradient id="silverGradIcon" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>

            <filter id="iconGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Circle Base */}
          <circle cx="100" cy="100" r="96" fill="#07080c" />

          {/* Glowing Ring */}
          <circle
            cx="100"
            cy="100"
            r="66"
            stroke="url(#goldRingIcon)"
            strokeWidth="5"
            filter="url(#iconGlow)"
          />
          <circle
            cx="100"
            cy="100"
            r="71"
            stroke="#fef08a"
            strokeWidth="1.5"
            opacity="0.6"
          />

          {/* Top Right Flare */}
          <path
            d="M132 50 L168 32 M148 42 L158 36"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            filter="url(#iconGlow)"
          />

          {/* Lightning 'F' */}
          <path
            d="M74 58 H132 L116 82 H92 L86 98 H120 L104 122 H78 L74 58 Z"
            fill="url(#goldGradIcon)"
          />
          <path
            d="M92 108 L114 108 L72 165 L84 128 L92 108 Z"
            fill="url(#silverGradIcon)"
          />
        </svg>
      </div>

      {/* Brand Text */}
      {variant === 'full' && (
        <div className="flex flex-col">
          <div className={`font-black italic tracking-wider ${textSizes} flex items-center leading-none`}>
            <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500 bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(234,179,8,0.35)]">
              FLASH
            </span>
            <span className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent ml-0.5">
              CUT
            </span>
          </div>

          {showSubtitle && (
            <div className="flex items-center gap-1.5 text-[9px] font-mono-tech uppercase tracking-widest text-amber-400/90 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
              <span>Instant Photo Studio</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
