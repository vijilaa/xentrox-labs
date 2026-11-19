import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/* Minimal dark-green outline icons matching the reference image */

function FastPlacementIcon({ className = 'w-7 h-7 sm:w-8 sm:h-8' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      stroke="#0B351C"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Speed lines */}
      <path d="M2 13h5" />
      <path d="M1 18h4" />
      {/* Truck body */}
      <path d="M8 8h12v12H8z" />
      {/* Cab */}
      <path d="M20 11h5l3 4v5h-8" />
      {/* Wheels */}
      <circle cx="12" cy="23" r="2.5" />
      <circle cx="24" cy="23" r="2.5" />
      <path d="M14.5 23h7" />
      <path d="M8 20v3h1.5" />
      <path d="M26.5 23H28v-3" />
    </svg>
  );
}

function MockInterviewsIcon({ className = 'w-7 h-7 sm:w-8 sm:h-8' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      stroke="#0B351C"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Top isometric layer */}
      <path d="M16 5L5 10.5l11 5.5 11-5.5L16 5z" />
      {/* Middle isometric layer */}
      <path d="M5 16.5l11 5.5 11-5.5" />
      {/* Bottom isometric layer */}
      <path d="M5 22.5l11 5.5 11-5.5" />
    </svg>
  );
}

function ProjectSupportIcon({ className = 'w-7 h-7 sm:w-8 sm:h-8' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      stroke="#0B351C"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Scalloped badge / seal */}
      <path d="M16 2.5l2.2 2.7 3.4-.6 1.3 3.2 3.4 1-.2 3.5 2.7 2.2-1.8 3 1.8 3-2.7 2.2.2 3.5-3.4 1-1.3 3.2-3.4-.6L16 29.5l-2.2-2.7-3.4.6-1.3-3.2-3.4-1 .2-3.5-2.7-2.2 1.8-3-1.8-3 2.7-2.2-.2-3.5 3.4-1 1.3-3.2 3.4.6L16 2.5z" />
      {/* Centered checkmark */}
      <path d="M11 16l3.5 3.5L21 12" />
    </svg>
  );
}

function DirectReferralsIcon({ className = 'w-7 h-7 sm:w-8 sm:h-8' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      stroke="#0B351C"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Arched shackle */}
      <path d="M10 13V8.5a6 6 0 0 1 12 0V13" />
      {/* Lock body */}
      <rect x="6" y="13" width="20" height="15" rx="2" />
      {/* Centered checkmark */}
      <path d="M12 20.5l2.5 2.5 5.5-5.5" />
    </svg>
  );
}

const features = [
  {
    icon: FastPlacementIcon,
    title: 'FAST PLACEMENT',
    desc: 'Connect with hiring partners',
  },
  {
    icon: MockInterviewsIcon,
    title: 'MOCK INTERVIEWS',
    desc: '1-on-1 expert sessions',
  },
  {
    icon: ProjectSupportIcon,
    title: 'PROJECT SUPPORT',
    desc: 'Real-time project guidance',
  },
  {
    icon: DirectReferralsIcon,
    title: 'DIRECT REFERRALS',
    desc: 'Opportunities from 100+ partners',
  },
];

export default function KickstartBanner({ onOpenEnroll }) {
  const handleButtonClick = (e) => {
    if (typeof onOpenEnroll === 'function') {
      // Allow parent handler if custom modal is preferred, otherwise router navigation occurs
      onOpenEnroll();
    }
  };

  return (
    <section
      aria-label="Placement Program - Launch Your Career"
      className="w-full bg-[#F2F8EF] border-t border-[#E2EBE5]"
    >
      {/* 1. Main Banner */}
      <div className="relative w-full overflow-hidden bg-[#F2F8EF]">
        {/* Subtle decorative diagonal light-green geometric shape behind student */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none"
        >
          {/* Desktop & Tablet Diagonal Shape matching reference */}
          <svg
            className="absolute right-0 top-0 bottom-0 h-full w-[65%] sm:w-[58%] md:w-[52%] lg:w-[48%] max-w-[700px] hidden sm:block"
            viewBox="0 0 500 400"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M 20 400 L 220 30 C 230 12, 248 5, 275 5 L 420 5 C 455 5, 470 20, 465 50 L 320 400 Z"
              fill="#D4EBCD"
            />
          </svg>

          {/* Mobile Diagonal Shape */}
          <svg
            className="absolute right-0 bottom-0 w-full h-[65%] sm:hidden"
            viewBox="0 0 360 260"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M 40 260 L 190 30 C 200 15, 215 10, 240 10 L 330 10 C 350 10, 360 20, 355 40 L 280 260 Z"
              fill="#D4EBCD"
            />
          </svg>
        </div>

        {/* Content Container */}
        <div className="max-w-[1440px] w-full mx-auto px-4 xs:px-6 sm:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 items-end min-h-[380px] sm:min-h-[420px] lg:min-h-[460px]">
            
            {/* Left-Side Content */}
            <div className="md:col-span-7 lg:col-span-7 pt-8 sm:pt-12 md:py-14 lg:py-16 pb-6 md:pb-14 pr-0 sm:pr-4 z-10">
              
              {/* Small heading with horizontal green line */}
              <div className="inline-flex items-center gap-3 sm:gap-3.5 mb-3 sm:mb-4">
                <span className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#46554A] uppercase font-sans">
                  PLACEMENT PROGRAM
                </span>
                <span
                  aria-hidden="true"
                  className="w-8 sm:w-12 h-[2px] bg-[#66986F] rounded-full inline-block"
                />
              </div>

              {/* Main Heading */}
              <h2 className="text-3xl xs:text-4xl sm:text-5xl lg:text-[52px] xl:text-[58px] font-black font-heading text-[#0B351C] leading-[1.04] tracking-tight uppercase mb-3.5 sm:mb-4">
                LAUNCH YOUR<br />CAREER
              </h2>

              {/* Description */}
              <p className="text-xs sm:text-sm md:text-[15px] text-[#46554A] leading-relaxed max-w-lg mb-6 sm:mb-8 font-normal">
                Interview prep, verified project audits, and direct partner referrals.
              </p>

              {/* Button */}
              <div>
                <Link
                  to="/career-assistance"
                  onClick={handleButtonClick}
                  className="
                    inline-flex items-center justify-center gap-2.5
                    w-full sm:w-auto
                    px-6 sm:px-7 py-3 sm:py-3.5
                    bg-[#103B23] hover:bg-[#0B2C19] active:scale-[0.99]
                    text-white
                    text-xs sm:text-[13px] font-bold tracking-widest uppercase
                    no-underline
                    shadow-none
                    rounded-none
                    transition-all duration-200
                  "
                >
                  <span>EXPLORE PROGRAM</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </Link>
              </div>

            </div>

            {/* Right-Side Student Image */}
            <div className="md:col-span-5 lg:col-span-5 relative flex justify-center items-end h-full self-end z-10 overflow-visible">
              <div className="relative w-full max-w-[320px] sm:max-w-[400px] md:max-w-[440px] lg:max-w-[490px] flex items-end justify-center md:translate-x-2 lg:translate-x-4">
                <img
                  src="/placement-student.png"
                  alt="Student holding books and ready for placement"
                  className="
                    w-auto max-w-full
                    h-[280px] sm:h-[340px] md:h-[410px] lg:h-[450px] xl:h-[470px]
                    object-contain object-bottom
                    select-none pointer-events-none
                    block
                  "
                  loading="lazy"
                />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 2. Bottom Feature Strip */}
      <div className="w-full bg-[#F7FAF5] border-t border-[#DFEBE0] border-b border-[#DFEBE0]">
        <div className="max-w-[1440px] w-full mx-auto px-4 xs:px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-2 md:grid-cols-4 py-4 sm:py-5 lg:py-6 gap-y-5 sm:gap-y-6 md:gap-y-0">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className={`
                    flex items-center gap-3 sm:gap-3.5 px-2 xs:px-3 sm:px-4 lg:px-6
                    ${/* Vertical dividers on desktop */ ''}
                    ${idx < 3 ? 'md:border-r md:border-[#D8E6D6]' : ''}
                    ${/* Vertical divider for column 1 on 2-col mobile */ ''}
                    ${idx % 2 === 0 ? 'border-r border-[#D8E6D6] md:border-r-0' : ''}
                  `}
                >
                  <div className="shrink-0 text-[#0B351C] flex items-center justify-center">
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[11px] sm:text-xs lg:text-[13px] font-black text-[#0B351C] tracking-wide uppercase leading-tight font-heading truncate">
                      {feature.title}
                    </h3>
                    <p className="text-[10px] sm:text-[11px] lg:text-xs text-[#46554A] font-normal leading-tight mt-0.5 sm:mt-1 truncate">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
