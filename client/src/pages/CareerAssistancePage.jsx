import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { placementStages } from '../data/coursesData';
import {
  Briefcase, Award, Users, Clock, Star,
  ArrowRight, CheckCircle2, ChevronDown, ShieldCheck,
  FileText, Code2, MessageSquare, Handshake
} from 'lucide-react';

export default function CareerAssistancePage({ onOpenEnroll }) {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);

  const stats = [
    { value: '98%', label: 'Placement Support Success', icon: Award },
    { value: '100+', label: 'Hiring Partner Network', icon: Users },
    { value: '500+', label: 'Trainees Placed', icon: Star },
    { value: '30 Days', label: 'Avg. Time to Job Offer', icon: Clock },
  ];

  const pillars = [
    {
      title: 'ATS Resume & GitHub Audit',
      desc: 'We review your resume and GitHub profile for ATS compatibility, and provide improvement suggestions.'
    },
    {
      title: 'Technical Whiteboard & DSA',
      desc: 'Weekly mock coding interviews, algorithmic problem solving, and architecture questions with senior engineers.'
    },
    {
      title: 'Behavioral & STAR Coaching',
      desc: 'Master communication, client handling, salary negotiations, and behavioral questions with realistic role-playing.'
    },
    {
      title: 'Direct Hiring Referrals',
      desc: 'Get introductions to founders, CTOs, and HR leads across our 100+ hiring partners in South India and remote teams.'
    }
  ];

  const faqs = [
    {
      q: 'When does placement support begin?',
      a: 'Career readiness starts on Day 1 with GitHub commit discipline and clean code practices. Formal mock interviews, resume audits, and hiring partner pipelines begin 6 weeks before course completion.'
    },
    {
      q: 'Do you support candidates with non-CS or gap backgrounds?',
      a: 'Yes — over 40% of our successful alumni come from non-CS degrees or career breaks. Modern tech companies prioritize working codebases, deployed applications, and problem-solving over college degrees.'
    },
    {
      q: 'How many mock interviews do trainees receive?',
      a: 'You get unlimited mock rounds with practicing engineers until you comfortably pass benchmark evaluations in data structures, architecture, and behavioral communication.'
    },
    {
      q: 'What types of companies hire from XentroX Labs?',
      a: 'Leading tech agencies, fast-scaling product startups in Bangalore, Chennai, Kochi, and Trivandrum, plus international remote engineering companies.'
    }
  ];

  return (
    <div className="pt-20 bg-white">

      {/* Page Banner with visual overlay */}
      <section className="relative min-h-[380px] xs:min-h-[400px] sm:min-h-[440px] lg:min-h-[480px] flex items-center overflow-hidden page-banner bg-[#022B22] scroll-reveal">
        {/* Background Artwork: Career roadmap & graduation illustration */}
        <img
          src="/career-placement-banner.jpg"
          alt="Career Placement Support Roadmap"
          className="absolute inset-0 w-full h-full object-cover object-[78%_center] sm:object-right pointer-events-none opacity-50 sm:opacity-90 lg:opacity-100"
          fetchPriority="high"
        />

        {/* Dynamic gradient overlay to ensure text is 100% readable on both mobile and desktop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#00221A] via-[#00221A]/85 to-[#00221A]/40 sm:bg-gradient-to-r sm:from-[#00221A] sm:via-[#00221A]/80 sm:to-transparent pointer-events-none"
        />

        <div className="max-w-[1440px] w-full mx-auto px-4 xs:px-5 sm:px-8 lg:px-12 xl:px-16 relative z-10 py-10 sm:py-16">
          <div className="max-w-xl">
            <h1 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-bold font-heading tracking-tight text-white leading-[1.16] drop-shadow-md mb-3.5 sm:mb-4">
              Launch Your Career with Dedicated Industry Placement Support
            </h1>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenEnroll ? onOpenEnroll('Career Assistance') : navigate('/enroll')}
                className="btn-primary text-xs sm:text-sm h-11 w-full sm:w-auto px-6 rounded-xl font-bold cursor-pointer inline-flex items-center justify-center gap-2 shadow-lg shadow-lime-500/20 active:scale-95 transition-all"
              >
                <span>Get Career Counseling</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Placement Stats Bar */}
      <section className="py-6 sm:py-12 bg-white border-b border-[#E2EBE5]">
        <div className="max-w-[1440px] w-full mx-auto px-4 xs:px-5 sm:px-8 lg:px-12 xl:px-16">
          <div data-anim="stagger" data-stagger="90" className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 xs:gap-3.5 sm:gap-6">
            {stats.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={i}
                  className="p-3.5 xs:p-4.5 sm:p-6 rounded-2xl bg-[#F7FAF8] border border-[#E2EBE5] text-center hover:border-lime-500/70 transition-colors"
                >
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-lime-50 text-lime-700 flex items-center justify-center mx-auto mb-2 sm:mb-2.5 border border-lime-200/60">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <p className="text-xl xs:text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#003831] font-heading leading-tight">{s.value}</p>
                  <p className="text-[11px] xs:text-xs sm:text-sm font-bold text-slate-600 mt-1 leading-tight">{s.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How We Get You Hired - Guidance for a Stronger Tomorrow */}
      <section
        aria-label="Career Assistance - Guidance for a Stronger Tomorrow"
        className="relative overflow-hidden py-14 sm:py-20 lg:py-24 bg-[#F7FAF6] border-y border-[#E2EBE5]"
      >
        {/* Subtle decorative concentric rings in bottom-right corner */}
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full border-[18px] border-[#E8F5E1]/60 pointer-events-none select-none z-0"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-40 -right-40 w-[440px] h-[440px] rounded-full border-[26px] border-[#E8F5E1]/40 pointer-events-none select-none z-0"
        />

        <div className="max-w-[1440px] w-full mx-auto px-4 xs:px-5 sm:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">

            {/* Left-Side: Subtle Angled Image Frame with Decorative Shape */}
            <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-start">
              <div className="relative w-full max-w-[340px] xs:max-w-[380px] sm:max-w-[420px] aspect-[4/4.3] flex items-center justify-center">

                {/* 1. Very light green geometric shape behind the image */}
                <div
                  aria-hidden="true"
                  className="absolute -left-5 sm:-left-8 top-3 bottom-3 w-[88%] sm:w-[92%] bg-[#E4F2DD] rounded-[28px] sm:rounded-[36px] transform -skew-x-[10deg] pointer-events-none z-0 select-none"
                />

                {/* 2. Subtle angled image frame */}
                <div className="relative z-10 w-full h-full rounded-[26px] sm:rounded-[32px] overflow-hidden transform -skew-x-[10deg] shadow-[0_8px_24px_rgba(57,117,43,0.06)] bg-gradient-to-br from-[#EEF7EC] via-[#E8F3E5] to-[#DFEEE0] border border-[#DCEAD9]/80">

                  {/* Soft campus bokeh backdrop */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-cover bg-center transform skew-x-[10deg] scale-110 opacity-70 blur-[0.5px]"
                    style={{
                      backgroundImage: `url('/career-campus-bokeh.jpg')`,
                    }}
                  />

                  {/* Girl holding laptop PNG (natural skin tone, natural clothing colours) */}
                  <div className="absolute inset-0 flex items-end justify-center transform skew-x-[10deg]">
                    <img
                      src="/career-girl.png"
                      alt="Student with laptop preparing for career placement"
                      className="h-[96%] w-auto max-w-none object-contain object-bottom select-none pointer-events-none"
                      loading="lazy"
                    />
                  </div>

                </div>
              </div>
            </div>

            {/* Right-Side: Career Assistance Content & Services */}
            <div className="lg:col-span-7">

              {/* Small heading: CAREER ASSISTANCE */}
              <div className="inline-flex items-center gap-3 sm:gap-3.5 mb-3 sm:mb-4">
                <span className="text-xs sm:text-[13px] font-bold tracking-[0.22em] text-[#405B4D] uppercase font-sans">
                  CAREER ASSISTANCE
                </span>
                <span
                  aria-hidden="true"
                  className="w-10 sm:w-12 h-[2px] bg-[#8CBD7C] rounded-full inline-block"
                />
              </div>

              {/* Main heading: Guidance for a Stronger Tomorrow */}
              <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-bold font-heading text-[#405B4D] leading-[1.14] tracking-tight mb-3 sm:mb-4">
                Guidance for a<br />
                <span className="text-[#39752B]">Stronger Tomorrow</span>
              </h2>

              {/* Description */}
              <p className="text-xs sm:text-sm md:text-base text-[#667085] leading-relaxed max-w-xl mb-6 sm:mb-8 font-normal">
                Get expert support, personalized guidance, and industry insights to help you choose the right path and build a successful career.
              </p>

              {/* Service layout: 2x2 rectangular grid with thin green dividers */}
              <div className="grid grid-cols-1 sm:grid-cols-2">
                {pillars.map((item, idx) => {
                  const isTopRow = idx < 2;
                  const isLeftCol = idx % 2 === 0;

                  return (
                    <div
                      key={item.title}
                      className={`
                        flex flex-col justify-between
                        ${/* Mobile single column: vertical dividers between items */ ''}
                        py-4 sm:py-5
                        ${idx < 3 ? 'border-b border-[#C5DDBA] sm:border-b-0' : ''}
                        ${/* Tablet & Desktop 2x2 grid dividers */ ''}
                        ${isTopRow ? 'sm:border-b sm:border-[#C5DDBA] sm:pt-0 sm:pb-6' : 'sm:pt-6 sm:pb-0'}
                        ${isLeftCol ? 'sm:border-r sm:border-[#C5DDBA] sm:pr-7 sm:pl-0' : 'sm:pl-7 sm:pr-0'}
                      `}
                    >
                      <div>
                        <h3 className="text-sm sm:text-[15px] font-bold text-[#374151] font-heading mb-1.5 leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-[#667085] leading-relaxed font-normal">
                          {item.desc}
                        </p>
                      </div>

                      {/* Minimal green arrow */}
                      <div className="flex justify-end pt-2 sm:pt-3">
                        <span
                          aria-hidden="true"
                          className="text-[#39752B] inline-flex items-center"
                        >
                          <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

          </div>

          {/* Bottom Career Progression Line: Build Skills → Gain Experience → Get Placed */}
          <div className="pt-12 sm:pt-16 lg:pt-20 pb-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-5 text-xs sm:text-sm md:text-[15px] font-bold text-[#374151] font-heading">
            <span className="shrink-0">Build Skills</span>
            <div className="w-12 sm:w-20 md:w-28 h-[1.5px] bg-[#C5DDBA] relative flex items-center justify-end shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-[#528F3D] -mr-1" />
            </div>
            <span className="shrink-0">Gain Experience</span>
            <div className="w-12 sm:w-20 md:w-28 h-[1.5px] bg-[#C5DDBA] relative flex items-center justify-end shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-[#528F3D] -mr-1" />
            </div>
            <span className="shrink-0">Get Placed</span>
          </div>

        </div>
      </section>

      {/* 6-Step Placement Pipeline */}
      <section className="py-12 sm:py-20 lg:py-24 bg-[#F7FAF8] border-y border-[#E2EBE5]">
        <div className="max-w-[1440px] w-full mx-auto px-4 xs:px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-16">
            <span className="text-xs font-bold tracking-wider text-lime-700 uppercase">
              Proven Methodology
            </span>
            <h2 className="text-xl xs:text-2xl sm:text-3xl lg:text-[32px] font-bold font-heading text-slate-900 tracking-tight mt-1">
              The 6-Step Career Pipeline
            </h2>
            <p className="text-xs sm:text-base text-slate-600 mt-2 sm:mt-2.5">
              From foundational gap audits to your first commercial software contract.
            </p>
          </div>

          <div data-anim="stagger" data-stagger="80" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {placementStages.map((stage, i) => (
              <div
                key={i}
                className="p-6 rounded-none bg-white border border-[#E2EBE5] hover:border-lime-500/70 hover:shadow-xs transition-all duration-200 flex flex-col"
              >
                <h3 className="text-base sm:text-lg font-bold font-heading text-slate-900 mb-2">{stage.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">{stage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring Partner Callout */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-[1440px] w-full mx-auto px-4 xs:px-5 sm:px-8 lg:px-12 xl:px-16 text-center">
          <span className="text-xs font-bold tracking-wider text-lime-700 uppercase">
            Industry Connections
          </span>
          <h2 className="text-xl xs:text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight mt-1 mb-2.5 sm:mb-3">
            Partnered with 100+ Companies Across India
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto text-xs sm:text-sm mb-6 sm:mb-8">
            Our graduates work at tech agencies, product startups, enterprise IT firms, and remote digital marketing operations.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 xs:gap-3 max-w-3xl mx-auto">
            {[
              'Bangalore Product Startups', 'Trivandrum Technopark', 'Kochi Infopark IT Teams',
              'Chennai Tech Agencies', 'Remote Global Teams', 'Direct In-House Studio Placements'
            ].map(partner => (
              <span
                key={partner}
                className="px-4 py-2.5 rounded-xl bg-[#F7FAF8] border border-[#E2EBE5] text-xs font-bold text-slate-800 shadow-xs"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-12 sm:py-20 bg-[#F7FAF8] border-t border-[#E2EBE5]">
        <div className="max-w-3xl w-full mx-auto px-4 xs:px-5 sm:px-8">
          <div className="text-center mb-8 sm:mb-10">
            <span className="text-xs font-bold tracking-wider text-lime-700 uppercase">
              Got Questions?
            </span>
            <h2 className="text-xl xs:text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight mt-1">
              Common Questions About Placement
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white border border-[#E2EBE5] overflow-hidden transition-all shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left cursor-pointer hover:bg-[#F7FAF8] transition-colors"
                >
                  <span className="text-xs sm:text-base font-bold text-slate-900">{faq.q}</span>
                  <span className="text-lime-700 font-bold text-lg sm:text-xl ml-3 sm:ml-4 shrink-0">
                    {openFaq === i ? '−' : '+'}
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-[#F0F5F2] pt-3 sm:pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-8 sm:mt-12">
            <button
              type="button"
              onClick={() => onOpenEnroll ? onOpenEnroll() : navigate('/enroll')}
              className="btn-primary text-xs sm:text-sm h-10 px-5.5 rounded-lg font-bold cursor-pointer inline-flex items-center justify-center gap-2 w-full xs:w-auto shadow-xs active:scale-95 transition-all"
            >
              Enroll &amp; Start Career Prep <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
