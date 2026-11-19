import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Hero from '../Component/Hero';
import Highlights from '../Component/Highlights';
import CourseCategories from '../Component/CourseCategories';
import KickstartBanner from '../Component/KickstartBanner';
import { getPortfolioItems } from '../services/api';
import { portfolioProjects as initialFallbackProjects } from '../data/coursesData';
import { resolveImageUrl, handleImageError, DEFAULT_PORTFOLIO_FALLBACK } from '../utils/imageHelper';
import { ArrowRight } from 'lucide-react';

export default function HomePage({ onOpenEnroll, onSelectCourse }) {
  const navigate = useNavigate();
  const [courseSearch, setCourseSearch] = useState('');
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);

  // Fetch real backend portfolio items
  const loadPortfolio = async () => {
    try {
      const res = await getPortfolioItems();

      if (res && res.data && Array.isArray(res.data) && res.data.length > 0) {
        setProjects(res.data);
      } else {
        setProjects(initialFallbackProjects);
      }
    } catch {
      setProjects(initialFallbackProjects);
    } finally {
      setLoadingProjects(false);
    }
  };

  useEffect(() => {
    loadPortfolio();

    const handlePortfolioUpdate = () => {
      loadPortfolio();
    };

    window.addEventListener('portfolio_updated', handlePortfolioUpdate);

    return () =>
      window.removeEventListener('portfolio_updated', handlePortfolioUpdate);
  }, []);

  return (
    <div className="bg-white text-slate-800">

      {/* 1. Hero */}
      <Hero onOpenEnroll={onOpenEnroll} />

      {/* 2. Core Pillars */}
      <Highlights onOpenEnroll={onOpenEnroll} />

      {/* 3. Professional Courses Section */}
      <section
        data-anim="fade-up"
        data-delay="50"
        className="\n          relative\n          py-12 sm:py-16\n          bg-[#F7FAF8]\n          border-y border-[#E2EBE5]\n        "
      >
        <div className="max-w-[1440px] w-full mx-auto px-4 xs:px-5 sm:px-8 lg:px-12 xl:px-16">

          {/* Section Heading - Highlighted, clean, not oversized */}
          <div className="scroll-reveal flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6 sm:mb-10">

            <div className="max-w-3xl">
              <h2 className="text-xl xs:text-2xl sm:text-3xl lg:text-[32px] font-bold font-heading text-slate-900 leading-tight tracking-tight">
                Industry-Oriented <span className="text-[#003831]">Tech &amp; Marketing</span>{' '}
                <span className="text-lime-600">Courses</span>
              </h2>
            </div>

            <Link
              to="/courses"
              className="\n                group\n                btn-dark-green\n                text-xs sm:text-sm\n                py-2.5 px-4.5\n                rounded-lg\n                font-semibold\n                inline-flex items-center justify-center gap-2\n                w-full sm:w-auto shrink-0\n                no-underline\n                transition-all duration-200\n                hover:-translate-y-0.5\n                active:scale-95\n              "
            >
              <span>View All 6 Domains</span>
              <ArrowRight className="w-3.5 h-3.5 text-lime-400 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

          </div>

          {/* Course Categories */}
          <div
            className="\
              [&_.grid]:!gap-6\
              [&_.grid]:!gap-y-6\
              [&_.grid>*]:min-w-0\
              [&_.grid>*]:h-full\
              [&_.grid>*]:rounded-xl\
              [&_.grid>*]:transition-all\
              [&_.grid>*]:duration-300\
            "
          >
            <CourseCategories
              searchQuery={courseSearch}
              setSearchQuery={setCourseSearch}
              onSelectCourse={onSelectCourse}
              onOpenEnroll={onOpenEnroll}
              maxCategories={3}
            />
          </div>

        </div>
      </section>

      {/* 4. Career Placement Banner */}
      <KickstartBanner onOpenEnroll={onOpenEnroll} />

      {/* 5. Practical Projects */}
      <section data-anim="fade-up" data-delay="80" className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-[1440px] w-full mx-auto px-4 xs:px-5 sm:px-8 lg:px-12 xl:px-16">

          {/* Projects Heading */}
          <div className="scroll-reveal flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6 sm:mb-10">

            <div className="max-w-2xl">
              <h2 className="text-xl xs:text-2xl sm:text-3xl lg:text-[32px] font-bold font-heading text-slate-900 tracking-tight leading-tight">
                Real Systems Our Trainees Build
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-xl leading-relaxed">
                Not generic to-do apps — production software shipped to real commercial clients inside our studio.
              </p>
            </div>

            <Link
              to="/projects"
              className="btn-outline text-xs sm:text-sm py-2.5 px-4.5 rounded-lg font-semibold inline-flex items-center justify-center gap-2 w-full sm:w-auto no-underline shrink-0 active:scale-95 transition-all group"
            >
              <span>View All Case Studies</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#003831] group-hover:text-lime-600 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

          </div>

          {/* Project Cards */}
          <div data-anim="stagger" data-stagger="110" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-7 items-stretch">

            {projects.slice(0, 3).map((item, index) => {
              const itemId = item._id || item.id;

              return (
                <article
                  key={itemId}
                  style={{ transitionDelay: `${index * 90}ms` }}
                  className="\
                    scroll-reveal\
                    group\
                    bg-white\
                    rounded-2xl\
                    border border-[#E2EBE5]\
                    hover:border-lime-500/60\
                    shadow-xs\
                    hover:shadow-[0_14px_36px_rgba(3,59,50,0.08)]\
                    transition-all duration-300\
                    hover:-translate-y-1\
                    flex flex-col\
                    overflow-hidden\
                    h-full\
                  "
                >
                  <div className="flex-1 flex flex-col">
                    {/* Project Image */}
                    <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-slate-100">

                      <img
                        src={resolveImageUrl(item.image, DEFAULT_PORTFOLIO_FALLBACK)}
                        alt={item.title}
                        className="\
                          w-full h-full object-cover\
                          transition-transform duration-500 ease-out\
                          group-hover:scale-105\
                        "
                        loading="lazy"
                        onError={(e) => handleImageError(e, DEFAULT_PORTFOLIO_FALLBACK)}
                      />

                    </div>

                    {/* Project Content */}
                    <div className="p-5 sm:p-6 flex-1 flex flex-col">
                      <div className="min-w-0">
                        <h3 className="text-base sm:text-[17px] font-bold text-slate-900 group-hover:text-[#003831] transition-colors font-heading mb-2 leading-snug line-clamp-2 min-h-[2.6rem]">
                          {item.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3 line-clamp-2 min-h-[2.5rem]">
                          {item.description}
                        </p>
                      </div>
                      <Link
                        to="/projects"
                        className="mt-auto pt-4 text-sm font-bold text-[#003831] hover:text-lime-700 inline-flex items-center justify-end gap-1.5 transition-colors no-underline group/link text-right leading-snug"
                      >
                        <span>Explore Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover/link:translate-x-1 text-lime-600" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}

          </div>

        </div>
      </section>

    </div>
  );
}
