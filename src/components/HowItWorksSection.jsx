import { X, ArrowRight, Layers, CheckCircle } from 'lucide-react';
import { SiNotion, SiGithub, SiSlack } from 'react-icons/si';

function GoogleDriveIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
      <path d="M8.567 2L2 13.5l3.567 6L12.133 8z" fill="#4285F4"/>
      <path d="M15.433 2H8.567L15.133 14h6.866L15.433 2z" fill="#FBBC05"/>
      <path d="M5.567 19.5h12.866l3.567-6H2l3.567 6z" fill="#34A853"/>
    </svg>
  );
}

function SharePointIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
      <circle cx="9" cy="9" r="7" fill="#0078D4"/>
      <circle cx="9" cy="9" r="4.5" fill="#1A9BE8"/>
      <circle cx="9" cy="9" r="2.5" fill="white"/>
      <rect x="9" y="4" width="11" height="8" rx="2" fill="#33A7E8" opacity="0.9"/>
      <text x="11" y="10.5" fontSize="7" fontWeight="900" fill="white" fontFamily="sans-serif">S</text>
    </svg>
  );
}

// SVG icons for floor types
function CampusIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function BusinessIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" strokeLinecap="round"/>
    </svg>
  );
}
function CommunityIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.5">
      <circle cx="9" cy="7" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 21v-1a7 7 0 0114 0v1M19 21v-1a4 4 0 00-3-3.87" strokeLinecap="round"/>
    </svg>
  );
}
function CityIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 21h18M9 21V9l6-3v15M3 21V13l6-4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// Google Drive logo

// Step 1 visual
function Step1Visual() {
  return (
    <div className="mt-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-600 shadow-sm p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">Create a new floor</span>
        <X size={11} className="text-slate-400" />
      </div>
      <div className="mb-1.5">
        <div className="text-[9px] text-slate-400 mb-0.5">Floor name</div>
        <div className="bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-2 py-1 text-[10px] text-slate-600 dark:text-slate-300">Koramangala Community</div>
      </div>
      <div className="mb-2">
        <div className="text-[9px] text-slate-400 mb-1">Type</div>
        <div className="grid grid-cols-4 gap-1">
          {[
            { label: 'Campus', Icon: CampusIcon },
            { label: 'Business', Icon: BusinessIcon },
            { label: 'Community', Icon: CommunityIcon, active: true },
            { label: 'City', Icon: CityIcon },
          ].map(({ label, Icon, active }) => (
            <div key={label} className={`flex flex-col items-center gap-0.5 rounded-lg py-1.5 border text-center cursor-pointer ${active ? 'border-blue-400 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' : 'border-slate-200 dark:border-slate-600 text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-700'}`}>
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth="1.5">
                {label === 'Campus' && <><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4" strokeLinecap="round" strokeLinejoin="round"/></>}
                {label === 'Business' && <><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" strokeLinecap="round"/></>}
                {label === 'Community' && <><circle cx="9" cy="7" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 21v-1a7 7 0 0114 0v1M19 21v-1a4 4 0 00-3-3.87" strokeLinecap="round"/></>}
                {label === 'City' && <><path d="M3 21h18M9 21V9l6-3v15M3 21V13l6-4" strokeLinecap="round" strokeLinejoin="round"/></>}
              </svg>
              <span className="text-[8px] font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-lg py-1.5 text-center text-[10px] font-bold text-white" style={{ background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)' }}>Create Floor</div>
    </div>
  );
}

// Step 2 visual — tree diagram
function Step2Visual() {
  const nodes = [
    // root
    { x: 60, y: 6, w: 140, h: 22, rx: 11, label: 'Koramangala Community', color: '#1d4ed8', darkColor: '#93c5fd', bg: '#eff6ff', darkBg: '#1e3a5f', border: '#93c5fd', darkBorder: '#3b5a8a', fontSize: 9, icon: true },
    // L2
    { x: 4,   y: 68, w: 68, h: 28, rx: 10, label: 'Blocks',    color: '#3b82f6', darkColor: '#60a5fa', bg: '#eff6ff', darkBg: '#1e2d4a', border: '#93c5fd', darkBorder: '#3b5a8a', fontSize: 9.5 },
    { x: 96,  y: 68, w: 68, h: 28, rx: 10, label: 'Roles',     color: '#7c3aed', darkColor: '#a78bfa', bg: '#faf5ff', darkBg: '#2d1f4a', border: '#c4b5fd', darkBorder: '#5b3fa0', fontSize: 9.5 },
    { x: 188, y: 68, w: 68, h: 28, rx: 10, label: 'Workflows', color: '#16a34a', darkColor: '#4ade80', bg: '#f0fdf4', darkBg: '#1a3a2a', border: '#86efac', darkBorder: '#2d6a4f', fontSize: 9.5 },
    // L3
    { x: 4,   y: 118, w: 68, h: 24, rx: 8, label: 'Posts',         color: '#b45309', darkColor: '#fbbf24', bg: '#fffbeb', darkBg: '#3a2a10', border: '#fcd34d', darkBorder: '#78560a', fontSize: 8.5 },
    { x: 96,  y: 118, w: 68, h: 24, rx: 8, label: 'Relationships', color: '#be123c', darkColor: '#fb7185', bg: '#fff1f2', darkBg: '#3a1020', border: '#fca5a5', darkBorder: '#7a1a30', fontSize: 8.5 },
    { x: 184, y: 118, w: 74, h: 24, rx: 8, label: 'Knowledge\nAreas', color: '#0f766e', darkColor: '#2dd4bf', bg: '#f0fdfa', darkBg: '#0f2a28', border: '#5eead4', darkBorder: '#1a5a54', fontSize: 7.5 },
  ];

  return (
    <div className="mt-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-600 shadow-sm p-2 step2-tree overflow-hidden">
      <svg viewBox="0 0 260 148" style={{ width: '100%', height: 'auto', display: 'block' }}>
        {/* Lines */}
        <line x1="130" y1="28" x2="130" y2="52" stroke="#a5b4fc" strokeWidth="1.5" strokeDasharray="3 2"/>
        <line x1="38"  y1="52" x2="222" y2="52" stroke="#a5b4fc" strokeWidth="1.5" strokeDasharray="3 2"/>
        <line x1="38"  y1="52" x2="38"  y2="68" stroke="#a5b4fc" strokeWidth="1.5" strokeDasharray="3 2"/>
        <line x1="130" y1="52" x2="130" y2="68" stroke="#a5b4fc" strokeWidth="1.5" strokeDasharray="3 2"/>
        <line x1="222" y1="52" x2="222" y2="68" stroke="#a5b4fc" strokeWidth="1.5" strokeDasharray="3 2"/>
        <circle cx="38"  cy="52" r="2.5" fill="#818cf8"/>
        <circle cx="130" cy="52" r="2.5" fill="#818cf8"/>
        <circle cx="222" cy="52" r="2.5" fill="#818cf8"/>
        <line x1="38"  y1="96" x2="38"  y2="118" stroke="#c4b5fd" strokeWidth="1.5" strokeDasharray="3 2"/>
        <line x1="130" y1="96" x2="130" y2="118" stroke="#c4b5fd" strokeWidth="1.5" strokeDasharray="3 2"/>
        <line x1="222" y1="96" x2="222" y2="118" stroke="#c4b5fd" strokeWidth="1.5" strokeDasharray="3 2"/>
        <circle cx="38"  cy="118" r="2.5" fill="#a78bfa"/>
        <circle cx="130" cy="118" r="2.5" fill="#a78bfa"/>
        <circle cx="222" cy="118" r="2.5" fill="#a78bfa"/>

        {/* Nodes as foreignObject */}
        {nodes.map((n, i) => (
          <foreignObject key={i} x={n.x} y={n.y} width={n.w} height={n.h}>
            <div xmlns="http://www.w3.org/1999/xhtml"
              className={`tree-node tree-node-${i}`}
              style={{
                width: '100%', height: '100%', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                borderRadius: n.rx, border: `1.2px solid ${n.border}`,
                background: n.bg, boxSizing: 'border-box',
                fontSize: n.fontSize, fontWeight: 700,
                color: n.color, whiteSpace: 'pre-wrap', textAlign: 'center',
                lineHeight: 1.3, padding: '0 4px',
              }}
            >
              {n.icon && <span style={{ marginRight: 4, fontSize: 10 }}>🏛</span>}
              {n.label}
            </div>
          </foreignObject>
        ))}
      </svg>
    </div>
  );
}

// Step 3 visual — service grid
function Step3Visual() {
  const services = [
    { name: 'Google Drive', Icon: GoogleDriveIcon, color: null, custom: true },
    { name: 'Notion',       Icon: SiNotion,      color: '#191919' },
    { name: 'GitHub',       Icon: SiGithub,      color: '#24292e' },
    { name: 'SharePoint',   Icon: SharePointIcon, color: '#0078D4', custom: true },
    { name: 'Slack',        Icon: SiSlack,       color: '#4A154B' },
    { name: '+ More', icon: true },
  ];
  return (
    <div className="mt-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-600 shadow-sm p-2">
      <div className="grid grid-cols-2 gap-2">
        {services.map(s => (
          <div key={s.name} className="flex items-center gap-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl px-2.5 py-2.5 shadow-sm">
            {s.icon ? (
              <div className="w-6 h-6 rounded-full border-2 border-dashed border-slate-300 dark:border-slate-500 flex items-center justify-center flex-shrink-0">
                <span className="text-[9px] text-slate-400 font-bold">+</span>
              </div>
            ) : s.custom ? <s.Icon /> : <s.Icon size={22} style={{ color: s.color }} className="flex-shrink-0" />}
            <span className="text-[10px] font-semibold text-slate-700 dark:text-slate-200">{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Sparkle/star icon for AI
function SparkleIcon() {
  return (
    <svg viewBox="0 0 16 16" className="w-3 h-3" fill="white">
      <path d="M8 1l1.5 4.5H14l-3.5 2.5 1.5 4.5L8 10l-4 2.5 1.5-4.5L2 5.5h4.5L8 1z"/>
    </svg>
  );
}
// Trending up icon
function TrendIcon({ color }) {
  return (
    <svg viewBox="0 0 16 16" style={{ width: 12, height: 12 }} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="1,11 5,7 8,9 14,3"/>
      <polyline points="10,3 14,3 14,7"/>
    </svg>
  );
}

// Step 4 visual — chat UI
function Step4Visual() {
  const blocks = [
    { label: 'Block 2', sub: '2 issues • Reported today',      color: '#3b82f6', iconBg: '#dbeafe' },
    { label: 'Block 5', sub: '1 issue • Reported yesterday',   color: '#f59e0b', iconBg: '#fef3c7' },
    { label: 'Block 7', sub: '1 issue • Reported today',       color: '#10b981', iconBg: '#d1fae5' },
  ];
  return (
    <div className="mt-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-600 shadow-sm overflow-hidden">
      {/* Question bubble */}
      <div className="px-2.5 pt-2.5 flex justify-end items-start gap-1.5">
        <div className="bg-purple-50 dark:bg-purple-900/30 border border-purple-100 dark:border-purple-800 rounded-xl rounded-tr-sm px-2 py-1.5 text-[9px] text-slate-600 dark:text-slate-300 max-w-[82%] text-right leading-relaxed">
          Which blocks have reported drainage issues this week?
        </div>
        <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center" style={{ background: '#ede9fe' }}>
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="#7c3aed"><circle cx="8" cy="5.5" r="3"/><path d="M2 14c0-3.314 2.686-5 6-5s6 1.686 6 5"/></svg>
        </div>
      </div>
      {/* AI header */}
      <div className="px-2.5 pt-2 pb-1 flex items-center gap-1.5">
        <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)' }}>
          <SparkleIcon />
        </div>
        <div className="text-[9px] font-semibold text-slate-700 dark:text-slate-200">Here's what I found</div>
      </div>
      {/* Result card */}
      <div className="mx-2.5 mb-1.5 bg-slate-50 dark:bg-slate-700 border border-slate-100 dark:border-slate-600 rounded-lg p-2">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[9px] font-semibold text-slate-700 dark:text-slate-200">Drainage issues this week</span>
          <span className="text-[8px] font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/30 px-1.5 py-0.5 rounded-full">3 blocks</span>
        </div>
        {blocks.map(b => (
          <div key={b.label} className="flex items-center gap-1.5 py-0.5">
            <div className="w-5 h-5 rounded-md flex-shrink-0 flex items-center justify-center" style={{ background: b.iconBg }}>
              <svg viewBox="0 0 12 12" style={{ width: 10, height: 10 }} fill={b.color}><rect x="1" y="4" width="10" height="7" rx="1.5"/><path d="M3 4V3a3 3 0 016 0v1" fill="none" stroke={b.color} strokeWidth="1.2"/></svg>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[9px] font-semibold text-slate-700 dark:text-slate-200">{b.label}</div>
              <div className="text-[8px] text-slate-400">{b.sub}</div>
            </div>
            <TrendIcon color={b.color} />
          </div>
        ))}
      </div>
      {/* Input bar */}
      <div className="mx-2.5 mb-2 flex items-center gap-1.5 bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 rounded-lg px-2 py-1.5">
        <span className="text-[9px] text-slate-400 flex-1">Ask anything inside this floor...</span>
        <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)' }}>
          <ArrowRight size={9} color="white" />
        </div>
      </div>
    </div>
  );
}

const steps = [
  { num: '1', title: 'Create a Floor', desc: 'Start a space for your campus, business, ward, community, or project.', numColor: '#3b82f6', numBg: '#dbeafe', Visual: Step1Visual },
  { num: '2', title: 'Model the Context', desc: 'Add floors, blocks, roles, relationships, posts, workflows, and knowledge areas.', numColor: '#8b5cf6', numBg: '#ede9fe', Visual: Step2Visual },
  { num: '3', title: 'Connect Knowledge', desc: 'Bring in documents, posts, Google Drive, GitHub, Slack, Notion, and more.', numColor: '#06b6d4', numBg: '#cffafe', Visual: Step3Visual },
  { num: '4', title: 'Let AI Operate', desc: 'Users can ask, discover, report, learn, and interact inside the modelled world.', numColor: '#10b981', numBg: '#d1fae5', Visual: Step4Visual },
];

const benefits = [
  { Icon: Layers, label: 'Structured', desc: 'Organize people, places, and processes with clarity.', color: '#3b82f6', bg: '#eff6ff' },
  {
    Icon: () => (
      <svg viewBox="0 0 20 20" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="4" cy="10" r="2" fill="currentColor" strokeWidth="0"/>
        <circle cx="16" cy="4" r="2" fill="currentColor" strokeWidth="0"/>
        <circle cx="16" cy="16" r="2" fill="currentColor" strokeWidth="0"/>
        <line x1="6" y1="10" x2="14" y2="5"/>
        <line x1="6" y1="10" x2="14" y2="15"/>
      </svg>
    ),
    label: 'Connected', desc: 'Link data, roles, and systems seamlessly.', color: '#8b5cf6', bg: '#f5f3ff',
  },
  { Icon: CheckCircle, label: 'Grounded', desc: 'AI acts with real context, trusted knowledge, and verifiable sources.', color: '#10b981', bg: '#f0fdf4' },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="pt-10 pb-10 bg-slate-50 dark:bg-slate-900/50 overflow-x-hidden">
      <div className="w-full max-w-full px-4 sm:px-6 lg:px-10 box-border">
        <div className="text-center mb-7">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-2">
            How xFloor works<span className="text-blue-600">.</span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400">From creating a floor to letting AI operate inside it.</p>
        </div>

        {/* Steps with arrows */}
        <div className="hidden lg:flex items-stretch gap-0 mb-6">
          {steps.map((step, i) => (
            <div key={step.num} className="flex items-stretch flex-1 min-w-0">
              {/* Card */}
              <div className="flex-1 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-4 card-hover">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                    style={{ background: step.numBg, color: step.numColor }}>
                    {step.num}
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm">{step.title}</h3>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{step.desc}</p>
                <step.Visual />
              </div>
              {/* Arrow between cards — overlaps both card edges */}
              {i < steps.length - 1 && (
                <div className="flex-shrink-0 flex items-center justify-center relative" style={{ width: 48, marginLeft: -10, marginRight: -10, zIndex: 10 }}>
                  <div className="flex items-center gap-0.5">
                    {[0,1,2,3].map(d => (
                      <span key={d} className="w-0.5 h-0.5 rounded-full" style={{ background: '#818cf8' }} />
                    ))}
                    <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-600 shadow-md">
                      <ArrowRight size={16} style={{ color: '#6366f1' }} />
                    </div>
                    {[0,1,2,3].map(d => (
                      <span key={d} className="w-0.5 h-0.5 rounded-full" style={{ background: '#818cf8' }} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        {/* Mobile grid — single column with vertical connectors */}
        <div className="flex flex-col lg:hidden mb-6">
          {steps.map((step, i) => (
            <div key={step.num}>
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-4">
              {i > 0 && (
                <div className="flex flex-col items-center gap-px mb-2">
                  {[0,1,2,3].map(d => <span key={d} className="w-0.5 h-0.5 rounded-full" style={{ background: '#818cf8' }}/>)}
                </div>
              )}
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{ background: step.numBg, color: step.numColor }}>
                  {step.num}
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">{step.title}</h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{step.desc}</p>
              <step.Visual />
              {/* Dots at bottom inside card, vertically stacked */}
              {i < steps.length - 1 && (
                <div className="flex flex-col items-center gap-px mt-2">
                  {[0,1,2,3].map(d => <span key={d} className="w-0.5 h-0.5 rounded-full" style={{ background: '#818cf8' }}/>)}
                </div>
              )}
              </div>
              {/* Arrow outside between cards, no margin so it's flush */}
              {i < steps.length - 1 && (
                <div className="flex justify-center -mt-3 -mb-3 relative z-10">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-600 shadow-md">
                    <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="8" y1="2" x2="8" y2="14"/><polyline points="4,10 8,14 12,10"/>
                    </svg>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="grid sm:grid-cols-3 gap-3">
          {benefits.map(b => (
            <div key={b.label} className="flex items-center gap-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 px-5 py-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: b.bg, color: b.color }}>
                <b.Icon size={20} />
              </div>
              <div>
                <div className="font-bold text-slate-900 dark:text-white mb-0.5">{b.label}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">{b.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
