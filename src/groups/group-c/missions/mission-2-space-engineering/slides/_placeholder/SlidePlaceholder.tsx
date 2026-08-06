import React from 'react';
import type { SlideProps } from '../../Mission';

const SlidePlaceholder: React.FC<SlideProps> = ({
  onNext,
  onPrev,
  slideIndex,
  totalSlides,
}) => {
  const slideNumStr = String(slideIndex).padStart(2, '0');

  return (
    <div className="w-full h-screen bg-[#020408] flex flex-col items-center justify-center relative overflow-hidden select-none">
      {/* Animated grid background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,212,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.15) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Centre content */}
      <div className="relative z-10 flex flex-col items-center gap-6 max-w-lg text-center px-8">
        <div className="w-20 h-20 rounded-2xl border border-cyan-500/30 flex items-center justify-center bg-cyan-500/5 backdrop-blur-sm">
          <span className="text-3xl">⚙️</span>
        </div>

        <div>
          <p className="text-cyan-400/60 text-xs tracking-[0.4em] uppercase mb-2">
            Slide {slideNumStr} / {String(totalSlides).padStart(2, '0')}
          </p>
          <h2 className="text-white/80 text-2xl font-light">Under Construction</h2>
          <p className="text-white/30 text-sm mt-2 font-light">
            This slide's cinematic experience is coming soon.
          </p>
        </div>

        <p className="text-cyan-500/40 text-xs font-mono">
          slides/slide-{slideNumStr}/Slide.tsx
        </p>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-8 left-0 right-0 flex items-center justify-between px-10">
        <button
          onClick={onPrev}
          disabled={slideIndex === 1}
          className="px-5 py-2 rounded-xl border border-white/10 text-white/40 text-sm disabled:opacity-20 hover:border-cyan-500/40 hover:text-cyan-300 transition-all duration-300"
        >
          ← Prev
        </button>
        <div className="flex gap-1.5">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <div
              key={i}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                i + 1 === slideIndex ? 'bg-cyan-400 scale-125' : 'bg-white/10'
              }`}
            />
          ))}
        </div>
        <button
          onClick={onNext}
          disabled={slideIndex === totalSlides}
          className="px-5 py-2 rounded-xl border border-white/10 text-white/40 text-sm disabled:opacity-20 hover:border-cyan-500/40 hover:text-cyan-300 transition-all duration-300"
        >
          Next →
        </button>
      </div>
    </div>
  );
};

export default SlidePlaceholder;
