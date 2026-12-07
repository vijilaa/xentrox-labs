import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { Search, ArrowRight, Menu, X, Sparkles } from 'lucide-react';
import { posterCategories } from './CourseCategories';

export default function Navbar({ onOpenEnroll, onSelectCourse }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showDrop, setShowDrop] = useState(false);
  const [isEnrolling, setIsEnrolling] = useState(false);
  const searchRef = useRef(null);
  const mobileDrawerRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      const scrollY = window.lenis ? window.lenis.scroll : window.scrollY;
      setScrolled(scrollY > 20);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    if (window.lenis) {
      window.lenis.on('scroll', onScroll);
    } else {
      const interval = setInterval(() => {
        if (window.lenis) {
          window.lenis.on('scroll', onScroll);
          clearInterval(interval);
        }
      }, 100);
      setTimeout(() => clearInterval(interval), 3000);
    }

    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (window.lenis) {
        window.lenis.off('scroll', onScroll);
      }
    };
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
    setShowDrop(false);
  }, [location.pathname]);

  // Lock body scroll when mobile drawer is open to prevent overlapping scroll bugs
  useEffect(() => {
    if (!mobileOpen) return undefined;

    const scrollY = window.scrollY || window.pageYOffset || 0;
    const body = document.body;
    const html = document.documentElement;
    const previousBodyStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    };
    const previousHtmlOverflow = html.style.overflow;

    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';
    body.style.overflow = 'hidden';
    html.style.overflow = 'hidden';

    if (window.lenis) window.lenis.stop();

    const preventBackgroundScroll = (event) => {
      if (!mobileDrawerRef.current?.contains(event.target)) {
        event.preventDefault();
      }
    };

    document.addEventListener('touchmove', preventBackgroundScroll, { passive: false });
    document.addEventListener('wheel', preventBackgroundScroll, { passive: false });

    return () => {
      document.removeEventListener('touchmove', preventBackgroundScroll);
      document.removeEventListener('wheel', preventBackgroundScroll);

      body.style.position = previousBodyStyles.position;
      body.style.top = previousBodyStyles.top;
      body.style.left = previousBodyStyles.left;
      body.style.right = previousBodyStyles.right;
      body.style.width = previousBodyStyles.width;
      body.style.overflow = previousBodyStyles.overflow;
      html.style.overflow = previousHtmlOverflow;

      if (window.lenis) {
        window.lenis.start();
        window.lenis.scrollTo(scrollY, { immediate: true });
      } else {
        window.scrollTo(0, scrollY);
      }
    };
  }, [mobileOpen]);

  // Click outside listener for search dropdown
  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setShowDrop(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Courses', path: '/courses' },
    { label: 'Projects', path: '/projects' },
    { label: 'Career Assistance', path: '/career-assistance' },
    { label: 'Blogs', path: '/blogs' },
    { label: 'Contact Us', path: '/contact' },
  ];

  // Flat list from the official poster categories
  const liveResults = searchQuery.trim().length > 0
    ? posterCategories.flatMap((cat) =>
        cat.courses
          .filter((c) => c.toLowerCase().includes(searchQuery.toLowerCase()))
          .map((c) => ({ name: c, categoryTitle: cat.title, categoryObj: cat }))
      ).slice(0, 5)
    : [];

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    if (searchQuery.trim()) {
      setShowDrop(false);
      setMobileOpen(false);
      navigate(`/courses?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleSelectResult = (course) => {
    setShowDrop(false);
    setSearchQuery('');
    setMobileOpen(false);
    if (onSelectCourse) onSelectCourse(course, course.categoryObj);
    else navigate(`/courses?search=${encodeURIComponent(course.name)}`);
  };

  const handleEnrollClick = () => {
    setIsEnrolling(true);
    setTimeout(() => {
      setIsEnrolling(false);
      setMobileOpen(false);
      if (onOpenEnroll) {
        onOpenEnroll();
      } else {
        navigate('/enroll');
      }
    }, 150);
  };

  const isPill = scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed z-50 left-0 right-0 mx-auto transition-all duration-300 ease-in-out ${
          mobileOpen
            ? 'top-0 w-full rounded-none bg-white py-2.5 border-b border-[#E2EBE5] shadow-md'
            : isPill
            ? 'top-3 sm:top-4 w-[calc(100%-1.5rem)] sm:w-[calc(100%-2.5rem)] lg:w-[calc(100%-3.5rem)] max-w-[1360px] rounded-full bg-white/95 backdrop-blur-md border border-[#E2EBE5] shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1),0_4px_12px_-2px_rgba(0,0,0,0.05)]'
            : 'top-0 w-full rounded-none bg-white/95 backdrop-blur-md border border-transparent border-b-[#E2EBE5] shadow-none'
        }`}
      >
        <div
          className={`w-full mx-auto flex items-center justify-between transition-all duration-300 ease-in-out ${
            isPill
              ? 'px-4 sm:px-6 lg:px-7 py-2 sm:py-2.5 gap-2 sm:gap-4'
              : 'max-w-[1440px] px-4 xs:px-5 sm:px-8 lg:px-12 xl:px-16 py-2.5 sm:py-3 gap-2 sm:gap-3'
          }`}
        >

          {/* Logo with official Dark Teal + Lime theme */}
          <div className="shrink-0 max-w-[160px] xs:max-w-[210px] sm:max-w-none">
            <Logo size="md" href="/" />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `relative py-1 text-[13px] tracking-normal no-underline transition-colors group ${
                    isActive ? 'text-[#003831] font-semibold' : 'text-slate-600 hover:text-[#003831] font-medium'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{link.label}</span>
                    <span
                      className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-[#84CC16] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right: Search + Enroll */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <div ref={searchRef} className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              <form onSubmit={handleSearchSubmit}>
                <input
                  type="search"
                  aria-label="Search courses"
                  placeholder="Search courses..."
                  value={searchQuery}
                  onFocus={() => setShowDrop(true)}
                  onChange={(e) => { setSearchQuery(e.target.value); setShowDrop(true); }}
                  className={`w-32 xl:w-48 h-9 pl-8 pr-7 text-[12px] bg-[#F4F9F6] border border-[#E2EBE5] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#84CC16] focus:ring-1 focus:ring-[#84CC16]/30 transition-all duration-300 ${
                    isPill ? 'rounded-full' : 'rounded-lg'
                  }`}
                />
              </form>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => { setSearchQuery(''); setShowDrop(false); }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X size={13} />
                </button>
              )}

              {showDrop && searchQuery.trim().length > 0 && (
                <div className="absolute top-full mt-2 right-0 min-w-[280px] sm:min-w-[320px] bg-white border border-[#E2EBE5] rounded-2xl shadow-xl overflow-hidden z-50 animate-scale-in">
                  <div className="px-3.5 py-2.5 border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-500 flex justify-between">
                    <span>Matching Courses</span>
                    <span className="text-lime-600">{liveResults.length} found</span>
                  </div>
                  {liveResults.length === 0 ? (
                    <div className="p-4 text-center text-xs text-slate-500">No match. Press Enter to view all.</div>
                  ) : (
                    <div className="max-h-56 overflow-y-auto divide-y divide-slate-100">
                      {liveResults.map((course, idx) => (
                        <div
                          key={idx}
                          onMouseDown={(e) => { e.preventDefault(); handleSelectResult(course); }}
                          className="px-3.5 py-2.5 hover:bg-[#F0FDF4] cursor-pointer flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 truncate">{course.name}</p>
                            <p className="text-[11px] text-lime-700 font-semibold">{course.categoryTitle}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  <div
                    onMouseDown={(e) => { e.preventDefault(); handleSearchSubmit(); }}
                    className="px-3 py-2 text-center bg-[#F6FAF8] text-xs font-bold text-[#003831] hover:underline cursor-pointer border-t border-slate-100"
                  >
                    View all in catalog →
                  </div>
                </div>
              )}
            </div>

            {/* Enroll Now Button */}
            <button
              type="button"
              onClick={handleEnrollClick}
              className={`inline-flex items-center justify-center gap-1.5 h-9 text-xs font-bold bg-[#84CC16] hover:bg-[#92dc1d] active:bg-[#78ba14] text-[#003831] shadow-xs hover:shadow-sm transition-all duration-300 whitespace-nowrap cursor-pointer select-none border border-[#72b513]/30 active:scale-95 ${
                isPill ? 'rounded-full px-4 sm:px-5' : 'rounded-lg px-3.5'
              } ${isEnrolling ? 'scale-95' : ''}`}
            >
              <span>Enroll Now</span>
              <ArrowRight size={13} className="stroke-[2.5]" />
            </button>
          </div>

          {/* Mobile: Hamburger Button (Visible on all screens < lg) */}
          <div className="flex lg:hidden items-center gap-2 shrink-0 z-50">
            <button
              type="button"
              onClick={handleEnrollClick}
              className={`px-3 py-1 text-xs font-bold bg-[#84CC16] text-[#003831] shadow-xs active:scale-95 transition-all duration-300 cursor-pointer ${
                isPill ? 'h-8 sm:h-9 rounded-full min-w-[68px]' : 'h-10 sm:h-11 rounded-lg min-w-[72px]'
              }`}
            >
              Enroll
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className={`flex items-center justify-center border transition-all duration-300 cursor-pointer ${
                isPill ? 'w-8 h-8 sm:w-9 sm:h-9 rounded-full' : 'w-10 h-10 sm:w-11 sm:h-11 rounded-lg'
              } ${
                mobileOpen
                  ? 'bg-[#84CC16] text-[#003831] border-lime-500'
                  : 'bg-[#F4F9F6] border-[#E2EBE5] text-slate-800'
              } active:scale-90`}
            >
              {mobileOpen ? <X size={17} className="animate-scale-in" /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {/* Mobile Full-Width Drawer with Solid 100% Opaque Background */}
        {mobileOpen && (
          <div ref={mobileDrawerRef} className="lg:hidden absolute top-full left-0 right-0 z-50 bg-white border-b border-[#E2EBE5] px-4 sm:px-5 py-4 sm:py-5 shadow-2xl max-h-[calc(100dvh-60px)] overflow-y-auto animate-drawer overscroll-contain">
            <form onSubmit={handleSearchSubmit} className="mb-4">
              <div className="relative">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  type="search"
                  placeholder="Search 50+ courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl py-2.5 pl-10 pr-3 text-base sm:text-sm bg-[#F4F9F6] border border-[#E2EBE5] text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-lime-500/40"
                />
              </div>
            </form>

            <div className="flex flex-col space-y-1 mb-5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-[15px] font-semibold transition-all flex items-center justify-between ${
                      isActive
                        ? 'bg-[#EBF7EE] text-[#003831] border border-[#BDE8CA] font-bold shadow-xs'
                        : 'text-slate-800 hover:bg-[#F4F9F6] hover:text-[#003831] bg-white border border-transparent'
                    }`
                  }
                >
                  <span>{link.label}</span>
                  <ArrowRight size={14} className="opacity-40" />
                </NavLink>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200">
              <button
                type="button"
                onClick={handleEnrollClick}
                className="w-full btn-primary py-3.5 text-sm justify-center font-black shadow-md cursor-pointer"
              >
                <span>ENROLL NOW</span>
                <ArrowRight size={16} />
              </button>
              <p className="text-center text-xs text-slate-500 mt-3 font-medium">
                XentroX Labs • Official Academy of XentroX Solutions
              </p>
            </div>
          </div>
        )}
      </header>

      {/* Backdrop overlay on phone view */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden animate-fade-in"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
