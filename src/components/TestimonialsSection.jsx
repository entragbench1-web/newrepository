import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  { name: 'Prof. Narahari', role: 'Academic Advisor', initials: 'PN' },
  { name: 'Wooday P. Krishna', role: 'Knowledge Systems Expert', initials: 'WK' },
  { name: 'Ajoy', role: 'Early Adopter', initials: 'AJ' },
  { name: 'Udayabhanu', role: 'Platform Contributor', initials: 'UB' },
  { name: 'RPRWA President', role: 'Resident Welfare Association', initials: 'RP' },
];

const ACCENT = '#6366f1'; // single consistent indigo accent

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const total = testimonials.length;
  const prev = (active - 1 + total) % total;
  const next = (active + 1) % total;

  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-900">
      <div className="w-full px-4 sm:px-6 lg:px-10 text-center">

        <h2 className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white mb-2">Testimonials</h2>
        <div className="mx-auto mb-12 h-0.5 w-16 rounded-full" style={{ background: 'linear-gradient(90deg,#6366f1,#8b5cf6)' }} />

        {/* Slider */}
        <div className="flex items-center justify-center gap-4 max-w-2xl mx-auto">

          <button
            onClick={() => setActive(prev)}
            className="shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 shadow-sm hover:shadow-md transition-all"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Fixed-size 3-card row */}
          <div className="flex items-end justify-center gap-4 flex-1">
            {[prev, active, next].map((idx, pos) => {
              const t = testimonials[idx];
              const isCenter = pos === 1;
              return (
                <div
                  key={`${idx}-${pos}`}
                  onClick={() => !isCenter && setActive(idx)}
                  className="flex flex-col items-center transition-all duration-400"
                  style={{
                    width: 160,
                    opacity: isCenter ? 1 : 0.5,
                    transform: isCenter ? 'scale(1)' : 'scale(0.9)',
                    cursor: isCenter ? 'default' : 'pointer',
                  }}
                >
                  {/* Avatar */}
                  <div
                    className="rounded-full flex items-center justify-center text-white font-bold border-4 z-10 relative shadow-md"
                    style={{
                      width: 64,
                      height: 64,
                      fontSize: 18,
                      background: isCenter
                        ? `linear-gradient(135deg, #6366f1, #8b5cf6)`
                        : '#475569',
                      borderColor: isCenter ? '#e0e7ff' : '#1e293b',
                      marginBottom: -20,
                    }}
                  >
                    {t.initials}
                  </div>

                  {/* Card */}
                  <div
                    className="w-full rounded-2xl pt-9 pb-6 px-4 flex flex-col items-center gap-1.5 shadow-md"
                    style={{
                      height: 160,
                      background: isCenter
                        ? 'linear-gradient(150deg, #6366f1, #8b5cf6)'
                        : 'rgb(30 41 59)',
                    }}
                  >
                    <svg width="20" height="14" viewBox="0 0 28 20" fill="none" className="opacity-40 mb-1 shrink-0">
                      <path d="M0 20V12.4C0 9.07 0.8 6.27 2.4 4 4.05 1.73 6.45.27 9.6 0L10.8 2.4C8.69 2.83 7.12 3.76 6.08 5.2 5.09 6.59 4.6 8.27 4.6 10.24H8.8V20H0ZM17.2 20V12.4C17.2 9.07 18 6.27 19.6 4 21.25 1.73 23.65.27 26.8 0L28 2.4C25.89 2.83 24.32 3.76 23.28 5.2 22.29 6.59 21.8 8.27 21.8 10.24H26V20H17.2Z" fill="white"/>
                    </svg>
                    <p className="text-white font-bold text-sm leading-snug text-center">{t.name}</p>
                    <p className="text-white/60 text-[10px] text-center leading-tight">{t.role}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => setActive(next)}
            className="shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 shadow-sm hover:shadow-md transition-all"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === active ? 28 : 8,
                height: 8,
                background: i === active ? ACCENT : '#cbd5e1',
              }}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
