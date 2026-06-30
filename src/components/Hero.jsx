import { ArrowRight, Users, Building2, Rocket, Layers, MapPin, Briefcase, Link2, Settings, RefreshCw, MoreHorizontal, TrendingUp, Box } from 'lucide-react';

function FederatedTree() {
  const floors = [
    { label: 'Campus Floor',    Icon: Building2, color: '#3b82f6', bg: '#eff6ff', darkBg: '#1e3a5f', border: '#bfdbfe', darkBorder: '#1d4ed8' },
    { label: 'City Floor',      Icon: MapPin,    color: '#06b6d4', bg: '#ecfeff', darkBg: '#0e3a45', border: '#a5f3fc', darkBorder: '#0891b2' },
    { label: 'Community Floor', Icon: Users,     color: '#8b5cf6', bg: '#f5f3ff', darkBg: '#2e1a5e', border: '#ddd6fe', darkBorder: '#7c3aed' },
    { label: 'Business Floor',  Icon: Briefcase, color: '#6366f1', bg: '#eef2ff', darkBg: '#1e1f5e', border: '#c7d2fe', darkBorder: '#4f46e5' },
  ];

  return (
    <div className="relative pb-0">
      <div className="text-center mb-1.5">
        <span className="text-xs font-semibold text-purple-500" style={{ letterSpacing: 0.3 }}>Federated AI Spaces</span>
      </div>

      {/* Hub node */}
      <div className="flex justify-center relative z-10">
        <div style={{
          width: 44, height: 44, borderRadius: '50%',
          background: 'linear-gradient(135deg,#06b6d4,#3b82f6,#8b5cf6)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 14px rgba(139,92,246,0.35)',
        }}>
          <Layers size={20} color="white" />
        </div>
      </div>

      {/* SVG connecting lines — uses 100% width, scales with container */}
      <svg className="absolute z-0" style={{ top: 42, left: 0, width: '100%', height: 64, overflow: 'visible' }}
        viewBox="0 0 400 64" preserveAspectRatio="xMidYMid meet">
        <defs>
          <marker id="heroTreeDot" markerWidth="6" markerHeight="6" refX="3" refY="3">
            <circle cx="3" cy="3" r="2.5" fill="#8b5cf6" />
          </marker>
        </defs>
        {[50, 150, 250, 350].map((cx, i) => (
          <path key={i}
            d={`M 200 0 C 200 32 ${cx} 22 ${cx} 56`}
            stroke="#c4b5fd" strokeWidth="1.5" fill="none" strokeDasharray="4 3"
            markerEnd="url(#heroTreeDot)"
          />
        ))}
        <circle cx="200" cy="0" r="3.5" fill="#8b5cf6" />
      </svg>

      {/* Floor nodes — 2x2 on mobile, 4 cols on sm+ */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-14 relative z-10">
        {floors.map(f => (
          <div key={f.label}
            className="floor-chip flex items-center gap-1.5 rounded-xl border px-2 py-1.5"
            style={{
              '--chip-bg': f.bg, '--chip-border': f.border,
              '--chip-bg-dark': f.darkBg, '--chip-border-dark': f.darkBorder,
              background: f.bg, borderColor: f.border,
            }}>
            <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: f.bg, border: `1px solid ${f.border}` }}>
              <f.Icon size={13} style={{ color: f.color }} />
            </div>
            <span style={{ fontSize: 10, fontWeight: 700, color: f.color, lineHeight: 1.3 }}>{f.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MockBrowser() {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-xl">
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
        <span className="w-2 h-2 rounded-full bg-red-400 inline-block" />
        <span className="w-2 h-2 rounded-full bg-yellow-400 inline-block" />
        <span className="w-2 h-2 rounded-full bg-green-400 inline-block" />
        <div className="flex-1 min-w-0 ml-1.5 flex items-center gap-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-md px-2 py-0.5 text-[10px] text-slate-500 dark:text-slate-400">
          <svg viewBox="0 0 16 16" style={{ width: 9, height: 9, flexShrink: 0 }} fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="1" y="3" width="14" height="10" rx="1.5" /><path d="M1 6h14" />
          </svg>
          <span className="overflow-hidden text-ellipsis whitespace-nowrap">xfloor.ai/askbengaluru</span>
        </div>
        <MoreHorizontal size={12} className="text-slate-400 flex-shrink-0" />
      </div>

      {/* Content */}
      <div className="flex overflow-hidden" style={{ minHeight: 220 }}>
        {/* Owner Mode sidebar */}
        <div className="flex-shrink-0 border-r border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2" style={{ width: 96 }}>
          <div className="text-[8.5px] font-extrabold text-blue-500 uppercase mb-2" style={{ letterSpacing: 0.5 }}>Owner Mode</div>
          {[
            { label: 'Model',   Icon: Box,      active: true },
            { label: 'Connect', Icon: Link2,    active: false },
            { label: 'Manage',  Icon: Settings, active: false },
          ].map(item => (
            <div key={item.label} className={`flex items-center gap-1.5 px-1.5 py-1 rounded-md mb-0.5 ${item.active ? 'bg-blue-50 dark:bg-blue-900/30' : ''}`}>
              <item.Icon size={12} style={{ color: item.active ? '#3b82f6' : '#94a3b8', flexShrink: 0 }} />
              <span style={{ fontSize: 10.5, fontWeight: item.active ? 700 : 500, color: item.active ? '#1d4ed8' : '#94a3b8' }}
                className={item.active ? 'dark:!text-blue-400' : 'dark:!text-slate-500'}>{item.label}</span>
            </div>
          ))}
        </div>

        {/* Chat area */}
        <div className="flex-1 min-w-0 flex flex-col gap-2 p-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-blue-500">User Mode</span>
            <div className="flex gap-1">
              <RefreshCw size={11} className="text-slate-400" />
              <MoreHorizontal size={11} className="text-slate-400" />
            </div>
          </div>

          {/* User message */}
          <div className="flex justify-end items-end gap-1.5">
            <div className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-[10px] px-2.5 py-1.5 rounded-xl rounded-br-sm max-w-[80%]">
              Any drainage issues reported today?
            </div>
            <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-[8px] font-bold text-white"
              style={{ background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)' }}>U</div>
          </div>

          {/* AI answer */}
          <div className="flex items-start gap-1.5">
            <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-[8px] font-extrabold text-white"
              style={{ background: 'linear-gradient(135deg,#06b6d4,#3b82f6,#8b5cf6)' }}>x</div>
            <div className="bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 text-[10px] leading-relaxed px-2.5 py-1.5 rounded-xl rounded-tl-sm">
              Yes. Waterlogging was reported in 2 locations in Koramangala due to heavy rainfall. BBMP teams have been notified and are on site.
            </div>
          </div>

          {/* Input bar */}
          <div className="mt-auto flex items-center gap-1.5 border border-slate-200 dark:border-slate-600 rounded-lg px-2 py-1.5 bg-slate-50 dark:bg-slate-800">
            <span className="text-[10px] text-slate-400 flex-1 overflow-hidden whitespace-nowrap text-ellipsis">Ask anything about Ask Bengaluru...</span>
            <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)' }}>
              <ArrowRight size={10} color="white" />
            </div>
          </div>
        </div>

        {/* Stats panel */}
        <div className="flex-shrink-0 border-l border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 flex flex-col gap-1.5 p-2" style={{ width: 80 }}>
          {[
            { label: 'Contexts',    value: '128', color: '#3b82f6' },
            { label: 'Sources',   value: '342', color: '#06b6d4' },
            { label: 'Followers', value: '8.2K', color: '#8b5cf6' },
          ].map(stat => (
            <div key={stat.label} className="bg-white dark:bg-slate-700 border border-slate-100 dark:border-slate-600 rounded-lg px-1.5 py-1">
              <div className="flex items-center justify-between mb-0.5">
                <span className="text-sm font-extrabold" style={{ color: stat.color }}>{stat.value}</span>
                <TrendingUp size={11} className="text-green-500" />
              </div>
              <div className="text-[8.5px] text-slate-400 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Hero({ onCreateFloor }) {
  const handleScroll = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-white dark:bg-[#0a0a14] grid-bg">
      <div className="absolute top-20 left-1/4 w-96 h-96 blob-cyan rounded-full blur-3xl opacity-20 pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 blob-purple rounded-full blur-3xl opacity-20 pointer-events-none" />

      <div className="w-full px-4 sm:px-6 lg:px-10 py-12">
        {/* Main grid: stack on mobile, side-by-side on lg */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* Left: copy */}
          <div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight mb-5">
              Model your world.<br />
              <span className="gradient-text">Let AI operate in it.</span>
            </h1>

            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-7 max-w-lg">
              Create AI-ready spaces for your campus, business, community, or city — where people, knowledge, processes, and context come together.
            </p>

            <div className="flex flex-wrap gap-3 mb-7">
              <button
                onClick={onCreateFloor}
                className="flex items-center gap-2 px-6 py-3 font-semibold text-white rounded-xl hover:opacity-90 hover:shadow-lg transition-all duration-200"
                style={{ background: 'linear-gradient(90deg,#4facf7,#7c6ff7,#9b59f5)' }}
              >
                Create a Floor <ArrowRight size={16} />
              </button>
              <a
                href="https://xfloor.ai/apps"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 font-semibold text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-200"
              >
                Explore Live Examples <ArrowRight size={16} />
              </a>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { Icon: Users,     label: 'For Users' },
                { Icon: Building2, label: 'For Institutions' },
                { Icon: Rocket,    label: 'For Builders & Investors' },
              ].map(chip => (
                <div key={chip.label} className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-xs font-medium text-slate-600 dark:text-slate-300">
                  <chip.Icon size={13} className="text-blue-500" />
                  {chip.label}
                </div>
              ))}
            </div>
          </div>

          {/* Right: federated tree + browser */}
          <div className="relative flex flex-col gap-3 min-w-0">
            <div className="absolute -top-8 -right-8 w-40 h-40 blob-purple rounded-full blur-3xl opacity-30 pointer-events-none" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 blob-cyan rounded-full blur-3xl opacity-30 pointer-events-none" />
            <div className="relative z-10 flex flex-col gap-3 min-w-0">
              <FederatedTree />
              <MockBrowser />
            </div>
          </div>
        </div>

        {/* Bottom strip — 1 col mobile, 3 col sm+ */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { Icon: Link2,    iconColor: '#3b82f6', iconBg: '#eff6ff', title: 'One URL',            desc: 'Your unique entry point.' },
            { Icon: Layers,   iconColor: '#8b5cf6', iconBg: '#f5f3ff', title: 'One AI-ready space', desc: 'Structured, connected, and grounded.' },
            { Icon: Users,    iconColor: '#06b6d4', iconBg: '#ecfeff', title: 'Many roles',         desc: 'Owners, users, contributors, and more.' },
          ].map(item => (
            <div key={item.title} className="flex items-center gap-4 bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl px-5 py-4 shadow-sm">
              <div style={{
                width: 40, height: 40, borderRadius: 12, flexShrink: 0,
                background: item.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <item.Icon size={20} style={{ color: item.iconColor }} />
              </div>
              <div>
                <div className="font-semibold text-slate-900 dark:text-white text-sm">{item.title}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
