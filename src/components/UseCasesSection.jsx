import { GraduationCap, Briefcase, Building2, Users, Sparkles } from 'lucide-react';

// Campus illustration — university building with flag, trees, clouds
function CampusIllustration() {
  return (
    <svg viewBox="0 0 220 130" style={{ width: '100%', height: '100%' }} fill="none">
      {/* Sky / clouds */}
      <ellipse cx="40" cy="22" rx="22" ry="10" fill="white" opacity="0.7"/>
      <ellipse cx="56" cy="18" rx="16" ry="9" fill="white" opacity="0.6"/>
      <ellipse cx="170" cy="25" rx="18" ry="8" fill="white" opacity="0.6"/>
      <ellipse cx="185" cy="20" rx="14" ry="7" fill="white" opacity="0.5"/>
      {/* Main building */}
      <rect x="65" y="50" width="90" height="70" rx="3" fill="#93c5fd" opacity="0.7"/>
      {/* Roof / pediment */}
      <polygon points="65,50 110,28 155,50" fill="#60a5fa" opacity="0.85"/>
      {/* Columns */}
      {[78,93,108,123,138].map(x => (
        <rect key={x} x={x} y="50" width="5" height="70" rx="2" fill="#bfdbfe" opacity="0.8"/>
      ))}
      {/* Door */}
      <rect x="98" y="88" width="24" height="32" rx="2" fill="#1d4ed8" opacity="0.5"/>
      {/* Flag */}
      <line x1="110" y1="28" x2="110" y2="10" stroke="#60a5fa" strokeWidth="1.5"/>
      <polygon points="110,10 124,15 110,20" fill="#3b82f6" opacity="0.9"/>
      {/* Windows */}
      {[78,118].map(x => (
        <rect key={x} x={x} y="62" width="14" height="16" rx="2" fill="#dbeafe" opacity="0.9"/>
      ))}
      {/* Side buildings */}
      <rect x="25" y="72" width="38" height="48" rx="2" fill="#bfdbfe" opacity="0.6"/>
      <rect x="157" y="72" width="38" height="48" rx="2" fill="#bfdbfe" opacity="0.6"/>
      {/* Trees */}
      <ellipse cx="18" cy="90" rx="10" ry="14" fill="#86efac" opacity="0.8"/>
      <rect x="16" y="102" width="4" height="18" fill="#4ade80" opacity="0.7"/>
      <ellipse cx="202" cy="90" rx="10" ry="14" fill="#86efac" opacity="0.8"/>
      <rect x="200" y="102" width="4" height="18" fill="#4ade80" opacity="0.7"/>
      {/* Ground */}
      <rect x="0" y="118" width="220" height="12" rx="0" fill="#bfdbfe" opacity="0.3"/>
    </svg>
  );
}

// Enterprise illustration — office towers
function EnterpriseIllustration() {
  return (
    <svg viewBox="0 0 220 130" style={{ width: '100%', height: '100%' }} fill="none">
      <ellipse cx="45" cy="20" rx="20" ry="9" fill="white" opacity="0.6"/>
      <ellipse cx="175" cy="22" rx="18" ry="8" fill="white" opacity="0.5"/>
      {/* Tall center tower */}
      <rect x="80" y="20" width="60" height="100" rx="3" fill="#c4b5fd" opacity="0.75"/>
      {/* Windows grid center */}
      {[88,100,112,124].map(x => [30,46,62,78].map(y => (
        <rect key={`${x}${y}`} x={x} y={y} width="8" height="10" rx="1" fill="#ede9fe" opacity="0.9"/>
      )))}
      {/* Left tower */}
      <rect x="30" y="45" width="46" height="75" rx="3" fill="#ddd6fe" opacity="0.7"/>
      {[36,48,60].map(x => [52,66,80,94].map(y => (
        <rect key={`${x}${y}`} x={x} y={y} width="7" height="9" rx="1" fill="#ede9fe" opacity="0.8"/>
      )))}
      {/* Right tower */}
      <rect x="144" y="55" width="46" height="65" rx="3" fill="#ddd6fe" opacity="0.7"/>
      {[150,162,174].map(x => [62,76,90,104].map(y => (
        <rect key={`${x}${y}`} x={x} y={y} width="7" height="9" rx="1" fill="#ede9fe" opacity="0.8"/>
      )))}
      {/* Antenna on center */}
      <line x1="110" y1="20" x2="110" y2="6" stroke="#8b5cf6" strokeWidth="1.5"/>
      <circle cx="110" cy="5" r="3" fill="#8b5cf6" opacity="0.8"/>
      {/* Trees */}
      <ellipse cx="12" cy="104" rx="9" ry="12" fill="#86efac" opacity="0.7"/>
      <ellipse cx="208" cy="104" rx="9" ry="12" fill="#86efac" opacity="0.7"/>
      <rect x="0" y="118" width="220" height="12" fill="#ddd6fe" opacity="0.25"/>
    </svg>
  );
}

// Civic illustration — government dome building
function CivicIllustration() {
  return (
    <svg viewBox="0 0 220 130" style={{ width: '100%', height: '100%' }} fill="none">
      <ellipse cx="40" cy="22" rx="22" ry="10" fill="white" opacity="0.65"/>
      <ellipse cx="180" cy="20" rx="18" ry="8" fill="white" opacity="0.55"/>
      {/* Main building */}
      <rect x="55" y="62" width="110" height="58" rx="3" fill="#67e8f9" opacity="0.6"/>
      {/* Dome */}
      <ellipse cx="110" cy="54" rx="38" ry="22" fill="#22d3ee" opacity="0.7"/>
      <ellipse cx="110" cy="52" rx="26" ry="16" fill="#06b6d4" opacity="0.55"/>
      {/* Drum / base of dome */}
      <rect x="80" y="60" width="60" height="12" fill="#67e8f9" opacity="0.8"/>
      {/* Lantern on top */}
      <rect x="106" y="32" width="8" height="10" rx="2" fill="#0891b2" opacity="0.8"/>
      <line x1="110" y1="32" x2="110" y2="22" stroke="#0891b2" strokeWidth="1.5"/>
      {/* Columns */}
      {[65,80,95,110,125,140,155].map(x => (
        <rect key={x} x={x} y="62" width="5" height="58" rx="2" fill="#a5f3fc" opacity="0.6"/>
      ))}
      {/* Door */}
      <rect x="98" y="90" width="24" height="30" rx="2" fill="#0e7490" opacity="0.5"/>
      {/* Side wings */}
      <rect x="20" y="78" width="33" height="42" rx="2" fill="#a5f3fc" opacity="0.55"/>
      <rect x="167" y="78" width="33" height="42" rx="2" fill="#a5f3fc" opacity="0.55"/>
      {/* Trees */}
      <ellipse cx="10" cy="100" rx="9" ry="13" fill="#6ee7b7" opacity="0.8"/>
      <ellipse cx="210" cy="100" rx="9" ry="13" fill="#6ee7b7" opacity="0.8"/>
      <rect x="0" y="118" width="220" height="12" fill="#a5f3fc" opacity="0.25"/>
    </svg>
  );
}

// Community illustration — people + speech bubbles
function CommunityIllustration() {
  return (
    <svg viewBox="0 0 220 130" style={{ width: '100%', height: '100%' }} fill="none">
      <ellipse cx="110" cy="18" rx="28" ry="11" fill="white" opacity="0.6"/>
      {/* Speech bubbles */}
      <rect x="120" y="22" width="62" height="32" rx="10" fill="#bbf7d0" opacity="0.9"/>
      <polygon points="130,54 140,54 134,64" fill="#bbf7d0" opacity="0.9"/>
      <rect x="38" y="28" width="54" height="26" rx="8" fill="#d1fae5" opacity="0.9"/>
      <polygon points="58,54 70,54 62,62" fill="#d1fae5" opacity="0.9"/>
      {/* Chat icons inside bubbles */}
      <circle cx="138" cy="36" r="4" fill="#22c55e" opacity="0.7"/>
      <circle cx="152" cy="36" r="4" fill="#22c55e" opacity="0.5"/>
      <circle cx="166" cy="36" r="4" fill="#22c55e" opacity="0.35"/>
      {/* People group */}
      {/* Center person */}
      <circle cx="110" cy="74" r="14" fill="#4ade80" opacity="0.6"/>
      <circle cx="110" cy="66" r="7" fill="#86efac" opacity="0.8"/>
      <ellipse cx="110" cy="86" rx="10" ry="8" fill="#4ade80" opacity="0.7"/>
      {/* Left person */}
      <circle cx="72" cy="78" r="12" fill="#6ee7b7" opacity="0.55"/>
      <circle cx="72" cy="71" r="6" fill="#a7f3d0" opacity="0.8"/>
      <ellipse cx="72" cy="88" rx="9" ry="7" fill="#6ee7b7" opacity="0.6"/>
      {/* Right person */}
      <circle cx="148" cy="78" r="12" fill="#6ee7b7" opacity="0.55"/>
      <circle cx="148" cy="71" r="6" fill="#a7f3d0" opacity="0.8"/>
      <ellipse cx="148" cy="88" rx="9" ry="7" fill="#6ee7b7" opacity="0.6"/>
      {/* Far left */}
      <circle cx="38" cy="84" r="10" fill="#d1fae5" opacity="0.6"/>
      <circle cx="38" cy="78" r="5" fill="#a7f3d0" opacity="0.7"/>
      {/* Far right */}
      <circle cx="182" cy="84" r="10" fill="#d1fae5" opacity="0.6"/>
      <circle cx="182" cy="78" r="5" fill="#a7f3d0" opacity="0.7"/>
      {/* Houses/community */}
      <polygon points="30,120 50,100 70,120" fill="#4ade80" opacity="0.4"/>
      <rect x="36" y="110" width="28" height="10" fill="#4ade80" opacity="0.4"/>
      <polygon points="150,120 170,100 190,120" fill="#4ade80" opacity="0.4"/>
      <rect x="156" y="110" width="28" height="10" fill="#4ade80" opacity="0.4"/>
      <rect x="0" y="118" width="220" height="12" fill="#bbf7d0" opacity="0.3"/>
    </svg>
  );
}

const cases = [
  {
    Icon: GraduationCap, Illustration: CampusIllustration,
    title: 'Campus AI Floor',
    color: '#2563eb', iconBg: '#dbeafe', cardBg: 'from-blue-50 to-blue-100',
    items: ['Admissions', 'Placements', 'Events', 'Student support', 'Career guidance', 'Alumni engagement'],
    checkColor: '#2563eb',
  },
  {
    Icon: Briefcase, Illustration: EnterpriseIllustration,
    title: 'Enterprise AI Floor',
    color: '#7c3aed', iconBg: '#ede9fe', cardBg: 'from-purple-50 to-purple-100',
    items: ['Policies', 'Processes', 'Escalations', 'Training', 'Project knowledge', 'Document search'],
    checkColor: '#7c3aed',
  },
  {
    Icon: Building2, Illustration: CivicIllustration,
    title: 'Civic AI Floor',
    color: '#0891b2', iconBg: '#cffafe', cardBg: 'from-cyan-50 to-teal-100',
    items: ['Civic issue tracking', 'Ward-level knowledge', 'Citizen reports', 'RTI information', 'Public works', 'Community participation'],
    checkColor: '#0891b2',
  },
  {
    Icon: Users, Illustration: CommunityIllustration,
    title: 'Community AI Floor',
    color: '#16a34a', iconBg: '#dcfce7', cardBg: 'from-green-50 to-emerald-100',
    items: ['Member engagement', 'Events', 'Discussions', 'Resources', 'Polls', 'Shared memory'],
    checkColor: '#16a34a',
  },
];

export default function UseCasesSection() {
  return (
    <section id="use-cases" className="pt-10 pb-12 bg-white dark:bg-[#0a0a14] grid-bg">
      <div className="w-full px-4 sm:px-6 lg:px-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full px-4 py-1.5 mb-3">
              <svg viewBox="0 0 16 16" className="w-4 h-4 text-blue-500" fill="currentColor">
                <path d="M8 0L2 4v4l6 4 6-4V4L8 0zM4 5l4-2.4L12 5v4l-4 2.4L4 9V5z" />
              </svg>
              <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Flexible by design</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-2">
              Use cases<span className="text-blue-600">.</span>
            </h2>
            <p className="text-lg text-slate-500 dark:text-slate-400">Built for campuses, businesses, cities, and communities.</p>
          </div>
          <div className="lg:max-w-xs flex flex-col justify-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 shadow-sm">
            <div className="flex items-start gap-2 mb-1.5">
              <Sparkles size={18} className="text-purple-500 flex-shrink-0 mt-0.5" />
              <p className="font-bold text-slate-900 dark:text-white text-sm leading-snug">A floor adapts to the world you want AI to understand.</p>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Create AI-ready spaces tailored to your context, data, and people — with the flexibility to grow.</p>
          </div>
        </div>

        {/* Case cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cases.map(c => (
            <div key={c.title} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden card-hover">
              {/* Illustration area */}
              <div className={`h-36 bg-gradient-to-br ${c.cardBg} relative overflow-hidden`}>
                {/* Icon badge top-right */}
                <div className="absolute top-3 right-3 w-10 h-10 rounded-xl flex items-center justify-center z-10"
                  style={{ background: c.iconBg }}>
                  <c.Icon size={20} style={{ color: c.color }} />
                </div>
                {/* Illustration */}
                <div className="absolute inset-0 flex items-end justify-center pb-0">
                  <c.Illustration />
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-bold text-slate-900 dark:text-white mb-3 text-base">{c.title}</h3>
                <ul className="space-y-1.5">
                  {c.items.map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                      <svg viewBox="0 0 20 20" className="w-4 h-4 flex-shrink-0" fill="currentColor" style={{ color: c.checkColor }}>
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
