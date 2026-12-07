import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';
import { X } from 'lucide-react';

export default function CourseModal({ course, category, onClose, onOpenEnroll }) {
  useEffect(() => {
    if (course) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [course]);

  if (!course) return null;

  const modalJSX = (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 xs:p-4 bg-slate-950/75 backdrop-blur-md animate-backdrop"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="relative w-full max-w-2xl bg-white border border-[#E2EBE5] rounded-2xl p-4 xs:p-5 sm:p-8 shadow-2xl max-h-[92dvh] overflow-y-auto overscroll-contain z-[10000] animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 xs:top-5 xs:right-5 w-8 h-8 xs:w-9 xs:h-9 rounded-full bg-[#F7FAF8] border border-[#E2EBE5] text-slate-500 hover:text-[#003831] hover:bg-lime-50 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4 xs:w-5 xs:h-5" />
        </button>

        {/* Modal Category Badge */}
        <div className="inline-flex max-w-[calc(100%-2.5rem)] items-center px-3 py-1 xs:px-3.5 xs:py-1.5 rounded-full bg-lime-50 border border-lime-200 text-[#003831] text-[10.5px] xs:text-xs font-extrabold uppercase tracking-wider mb-3 xs:mb-3.5">
          {category ? category.title : 'XentroX Labs Domain Academy'}
        </div>

        {/* Title */}
        <h3 className="text-xl xs:text-2xl sm:text-3xl font-black text-[#003831] mb-3 sm:mb-4 pr-9 font-heading leading-tight break-words">
          {course.name}
        </h3>

        {/* Meta Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 mb-5 sm:mb-6 p-3 sm:p-4 rounded-xl bg-[#F7FAF8] border border-[#E2EBE5]">
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500">Duration</p>
            <p className="text-sm font-bold text-slate-900 break-words">{course.duration || 'Studio Cohort'}</p>
          </div>

          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500">Skill Level</p>
            <p className="text-sm font-bold text-slate-900 break-words">{course.level || 'All Levels'}</p>
          </div>

          <div className="min-w-0 col-span-2 sm:col-span-1">
            <p className="text-xs font-medium text-slate-500">Training Format</p>
            <p className="text-sm font-bold text-slate-900 break-words">Practical Studio Lab</p>
          </div>
        </div>

        {/* Syllabus & Practical Highlights */}
        <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-7">
          <h4 className="text-xs sm:text-sm font-bold text-[#003831] uppercase tracking-wider font-heading leading-snug">
            What You Build &amp; Master in this Track:
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700">
            <div className="p-3 sm:p-3.5 rounded-xl bg-[#F7FAF8] border border-[#E2EBE5] shadow-xs leading-relaxed">
              <span>Real commercial client software codebases &amp; live studio delivery.</span>
            </div>
            <div className="p-3 sm:p-3.5 rounded-xl bg-[#F7FAF8] border border-[#E2EBE5] shadow-xs leading-relaxed">
              <span>Weekly 1-on-1 code reviews with active software leads and architects.</span>
            </div>
            <div className="p-3 sm:p-3.5 rounded-xl bg-[#F7FAF8] border border-[#E2EBE5] shadow-xs leading-relaxed">
              <span>Mock technical interviews, DSA drills, and ATS-optimized resume polish.</span>
            </div>
            <div className="p-3 sm:p-3.5 rounded-xl bg-[#F7FAF8] border border-[#E2EBE5] shadow-xs leading-relaxed">
              <span>Recognized XentroX Labs graduation certification &amp; GitHub portfolio.</span>
            </div>
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="pt-4 border-t border-[#E2EBE5] flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-[#E2EBE5] text-xs sm:text-sm font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-50 cursor-pointer"
          >
            Close
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              if (onOpenEnroll) onOpenEnroll(course.name);
            }}
            className="w-full sm:w-auto btn-primary py-3 px-6 text-xs sm:text-sm rounded-xl font-extrabold cursor-pointer flex items-center justify-center text-center leading-snug break-words shadow-xs"
          >
            <span>Enroll in {course.name}</span>
          </button>
        </div>

      </div>
    </div>
  );

  return ReactDOM.createPortal(modalJSX, document.body);
}
