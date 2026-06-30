import { ArrowRight, Heart, Eye, MessageCircle, Sparkles, Droplets, Trash2, Waves, Bell, Users, Navigation } from 'lucide-react';
import mapImg from '../assets/map.png';

const chips = [
  { label: 'Drainage',       icon: <Droplets size={13} className="text-blue-500" /> },
  { label: 'Roads',          icon: <Navigation size={13} className="text-purple-500" /> },
  { label: 'Waste',          icon: <Trash2 size={13} className="text-green-500" /> },
  { label: 'Water',          icon: <Waves size={13} className="text-cyan-500" /> },
  { label: 'Ward updates',   icon: <Bell size={13} className="text-orange-400" /> },
  { label: 'Citizen reports',icon: <Users size={13} className="text-indigo-500" /> },
];

const impactCards = [
  { icon: <Heart size={20} className="text-blue-500" />,         title: 'Citizen Awareness',   desc: "Know what's happening in your locality — in real time." },
  { icon: <Eye size={20} className="text-purple-500" />,         title: 'Local Transparency',  desc: 'Public updates and reports, visible and verifiable.' },
  { icon: <MessageCircle size={20} className="text-cyan-500" />, title: 'Civic Participation', desc: 'Empower citizens to report, contribute, and collaborate.' },
  { icon: <Sparkles size={20} className="text-green-500" />,     title: 'AI for Social Good',  desc: 'Local knowledge becomes AI-ready to drive better civic outcomes.' },
];

export default function SocialImpactSection() {
  return (
    <section id="social-impact" className="pt-8 pb-8 bg-slate-50 dark:bg-slate-900/50">
      <div className="w-full px-4 sm:px-6 lg:px-10">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-purple-50 dark:bg-purple-900/20 border border-purple-100 dark:border-purple-800 rounded-full px-3 py-1 mb-4">
          <Heart size={12} className="text-purple-500" />
          <span className="text-xs font-semibold text-purple-700 dark:text-purple-300 uppercase tracking-wider">Social Impact</span>
        </div>

        {/* Main grid: left | map */}
        <div className="grid lg:grid-cols-[1.8fr_2.5fr] gap-5 items-center mb-5">

          {/* Left */}
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
              AI for communities,<br />not just companies<span className="text-purple-600">.</span>
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              xFloor is being used to explore how local knowledge can become accessible, structured, and useful for citizens.
            </p>

            {/* Featured project card */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg,#06b6d4,#3b82f6,#8b5cf6)' }}>
                  <Building2Icon />
                </div>
                <div className="font-bold text-slate-900 dark:text-white text-sm">askbengaluru / nammaGBA</div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mb-3">
                A Bengaluru civic federation where wards, local issues, public updates, reports, and community knowledge become AI-ready civic spaces.
              </p>
              <div className="grid grid-cols-3 gap-2">
                {chips.map(chip => (
                  <div key={chip.label} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    {chip.icon}
                    <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300">{chip.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: map image */}
          <div>
            <img src={mapImg} alt="Bengaluru ward map" className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm" style={{ maxHeight: 398 }} />
          </div>

        </div>

        {/* Impact cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
          {impactCards.map(c => (
            <div key={c.title} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-4 card-hover flex items-start gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#f0f4ff' }}>{c.icon}</div>
              <div>
                <div className="font-bold text-slate-900 dark:text-white text-sm mb-1">{c.title}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 leading-snug">{c.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="https://xfloor.ai/apps"
            target="_blank"
            rel="noopener noreferrer"
            onClick={undefined}
            className="inline-flex items-center gap-2 px-8 py-3 font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-200 text-sm"
            style={{}}
          >
            Explore Civic AI Use Cases <ArrowRight size={15} />
          </a>
        </div>

      </div>
    </section>
  );
}

function Building2Icon() {
  return (
    <svg viewBox="0 0 16 16" className="w-5 h-5" fill="none">
      <rect x="2" y="4" width="12" height="11" rx="1" stroke="white" strokeWidth="1.5"/>
      <path d="M5 4V3a3 3 0 016 0v1" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      <rect x="6" y="9" width="4" height="6" rx="0.5" stroke="white" strokeWidth="1.2"/>
    </svg>
  );
}
