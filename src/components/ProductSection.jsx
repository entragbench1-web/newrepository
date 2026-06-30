import { Building2, Briefcase, MapPin, Users, BookOpen, User, Landmark, TrendingUp, Code2, Sparkles } from 'lucide-react';
import ecosystemImg from '../assets/ontology.jpeg';
import demoVideo from '../assets/demo.mp4';

const floorTypes = [
  { Icon: Building2, label: 'Campus',        desc: 'Students, departments, placements, alumni, and events',  color: '#3b82f6', bg: '#eff6ff' },
  { Icon: Briefcase, label: 'Business',      desc: 'Teams, SOPs, documents, workflows, and decisions',       color: '#8b5cf6', bg: '#f5f3ff' },
  { Icon: MapPin,    label: 'City',          desc: 'Wards, issues, reports, and public updates',              color: '#06b6d4', bg: '#ecfeff' },
  { Icon: Users,     label: 'Community',     desc: 'Members, discussions, resources, and events',             color: '#22c55e', bg: '#f0fdf4' },
  { Icon: BookOpen,  label: 'Knowledge Hub', desc: 'Documents, connectors, search, and AI chat',              color: '#f97316', bg: '#fff7ed' },
];

const audiences = [
  { Icon: User,       color: '#3b82f6', bg: '#eff6ff', title: 'For End Users',                   desc: 'Ask, discover, participate.' },
  { Icon: Landmark,   color: '#8b5cf6', bg: '#f5f3ff', title: 'For Institutions',                 desc: 'Create an AI-ready digital space.' },
  { Icon: TrendingUp, color: '#06b6d4', bg: '#ecfeff', title: 'For Investors',                    desc: 'A new layer between LLMs and real-world systems.' },
  { Icon: Code2,      color: '#6366f1', bg: '#eef2ff', title: 'For Builders & Tech Influencers',  desc: 'Explore world modelling, retrieval, memory, and agents.' },
];

// Orbit diagram constants
const VW = 440, VH = 360;
const HX = 220, HY = 180, R = 140;

const nodeAngles = [-90, -162, -18, 162, 18];
const nodeData = [
  { label: 'Campus Floor',         Icon: Building2 },
  { label: 'City Floor',           Icon: MapPin    },
  { label: 'Business Floor',       Icon: Briefcase },
  { label: 'Community Floor',      Icon: Users     },
  { label: 'Knowledge Hub Floor',  Icon: BookOpen  },
];
const CW = 128, CH = 34;

const nodes = nodeData.map((n, i) => {
  const rad = (nodeAngles[i] * Math.PI) / 180;
  const cx = HX + R * Math.cos(rad);
  const cy = HY + R * Math.sin(rad);
  return { ...n, cx, cy, x: cx - CW / 2, y: cy - CH / 2 };
});

const nodeIconColors = ['#3b82f6', '#8b5cf6', '#3b82f6', '#3b82f6', '#6366f1'];

function OrbitDiagram() {
  return (
    <svg viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMid meet"
      style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
      <defs>
        <linearGradient id="hubGrad" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#06b6d4"/>
          <stop offset=".45" stopColor="#3b82f6"/>
          <stop offset="1" stopColor="#8b5cf6"/>
        </linearGradient>
        <radialGradient id="orbitBg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f0f4ff" stopOpacity="0.9"/>
          <stop offset="100%" stopColor="#e8f0fe" stopOpacity="0.4"/>
        </radialGradient>
        <filter id="hubShadow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#3b82f6" floodOpacity="0.22"/>
        </filter>
        <filter id="cardShadow" x="-15%" y="-25%" width="130%" height="150%">
          <feDropShadow dx="0" dy="2" stdDeviation="5" floodColor="#000" floodOpacity="0.07"/>
        </filter>
      </defs>

      <circle cx={HX} cy={HY} r={R} fill="url(#orbitBg)"/>
      <circle cx={HX} cy={HY} r={R} fill="none" stroke="#c7d7f0" strokeWidth="1.5" strokeDasharray="5 5"/>

      {nodes.map((n, i) => (
        <line key={`sp${i}`} x1={HX} y1={HY} x2={n.cx} y2={n.cy}
          stroke="#bfdbfe" strokeWidth="1.2" opacity=".7"/>
      ))}

      {nodes.map((n, i) => (
        <circle key={`dot${i}`} cx={n.cx} cy={n.cy} r="4" fill="#3b82f6" opacity=".75">
          <animate attributeName="opacity" values=".4;.9;.4" dur={`${2.2+i*.35}s`} repeatCount="indefinite"/>
          <animate attributeName="r"       values="3;5;3"   dur={`${2.2+i*.35}s`} repeatCount="indefinite"/>
        </circle>
      ))}

      <circle cx={HX} cy={HY} r="62" fill="white" filter="url(#hubShadow)"/>
      <rect x={HX-34} y={HY-40} width="68" height="68" rx="17" fill="url(#hubGrad)"/>
      <g transform={`translate(${HX},${HY-10})`}>
        <path d="M0-14 L-15-5.5 L0 3 L15-5.5Z" fill="white" opacity=".96"/>
        <path d="M-15 4.5 L0 13 L15 4.5"  stroke="white" strokeWidth="2.4" fill="none" strokeLinecap="round"/>
        <path d="M-15 11 L0 19 L15 11" stroke="white" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity=".55"/>
      </g>
      <text x={HX} y={HY+38} textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e293b">xFloor.ai</text>
      <text x={HX} y={HY+51} textAnchor="middle" fontSize="8" fill="#64748b">One ecosystem.</text>
      <text x={HX} y={HY+62} textAnchor="middle" fontSize="8" fill="#64748b">All your floors connected.</text>

      {nodes.map((n, i) => (
        <g key={`card${i}`} filter="url(#cardShadow)">
          <rect x={n.x} y={n.y} width={CW} height={CH} rx="10"
            fill="white" stroke="#e2e8f0" strokeWidth="1"/>
          <foreignObject x={n.x} y={n.y} width={CW} height={CH}>
            <div
              xmlns="http://www.w3.org/1999/xhtml"
              style={{
                display: 'flex', alignItems: 'center', gap: 7,
                padding: '0 11px', width: '100%', height: '100%',
                boxSizing: 'border-box', fontSize: 10.5, fontWeight: 600,
                color: '#1e293b', whiteSpace: 'nowrap',
              }}
            >
              <n.Icon size={13} style={{ color: nodeIconColors[i], flexShrink: 0 }}/>
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{n.label}</span>
            </div>
          </foreignObject>
        </g>
      ))}
    </svg>
  );
}

function DemoVideo() {
  return (
    <div style={{
      background: '#0a0a14', border: '1px solid rgba(148,163,184,0.3)', borderRadius: 16,
      boxShadow: '0 4px 24px rgba(0,0,0,0.12)', overflow: 'hidden', width: '100%', height: '100%',
    }}>
      <video
        src={demoVideo}
        controls
        playsInline
        style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }}
      />
    </div>
  );
}

export default function ProductSection() {
  return (
    <section id="product" className="bg-slate-50 dark:bg-slate-900/50 overflow-x-hidden" style={{ paddingTop: 16, paddingBottom: 20 }}>
      <div className="w-full max-w-full px-4 sm:px-6 lg:px-10 flex flex-col gap-3 box-border">

        {/* ── TOP: "What is xFloor?" — title+text+cards left, orbit right ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-4 items-start">
          <div>
            <h2 className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white leading-tight mb-1">
              What is xFloor<span className="text-blue-500">?.</span>
            </h2>
            <p className="text-sm text-slate-500 mb-1">From ontology thinking to AI-ready workspaces</p>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed" style={{ maxWidth: 380 }}>
              xFloor Studio uses ontology-inspired concepts to help communities, campuses, businesses, and civic groups build live AI memory spaces — <span style={{ background: 'linear-gradient(90deg,#4facf7,#7c6ff7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 600 }}>without needing formal ontology tools.</span>
            </p>

            {/* 5 floor type cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 mt-3">
              {floorTypes.map(ft => (
                <div key={ft.label} className="card-hover flex flex-col items-center text-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 shadow-sm">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: ft.bg }}>
                    <ft.Icon size={18} style={{ color: ft.color }} />
                  </div>
                  <div className="text-[11.5px] font-bold" style={{ color: ft.color }}>{ft.label}</div>
                  <div className="text-[9.5px] text-slate-400 dark:text-slate-500 leading-snug">{ft.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Ecosystem image */}
          <div className="min-w-0 bg-white dark:bg-[#e8e4f0]" style={{ height: 290, borderRadius: 16, border: '2px solid #3b82f6', boxShadow: '0 4px 24px rgba(59,130,246,0.18)', overflow: 'hidden' }}>
            <img src={ecosystemImg} alt="xFloor ecosystem" className="dark:brightness-90" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
          </div>
        </div>

        {/* ── "Who is it for?" bordered container ── */}
        <div className="border border-slate-200 dark:border-slate-700 rounded-2xl p-4 bg-slate-50/50 dark:bg-slate-800/20">
          <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-4 items-start">
            {/* Left: heading + audience cards */}
            <div>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-3">Who is it for?</h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                {audiences.map(a => (
                  <div key={a.title} className="card-hover flex flex-col gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 shadow-sm">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: a.bg }}>
                      <a.Icon size={17} style={{ color: a.color }} />
                    </div>
                    <div className="text-xs font-bold" style={{ color: a.color }}>{a.title}</div>
                    <div className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-snug">{a.desc}</div>
                    <div className="mt-auto h-0.5 w-6 rounded-full" style={{ background: 'linear-gradient(90deg,#3b82f6,#8b5cf6)' }} />
                  </div>
                ))}
              </div>
            </div>

            {/* Demo video — top-aligned with heading */}
            <div className="min-w-0" style={{ height: 290 }}>
              <DemoVideo />
            </div>
          </div>
        </div>

        {/* Callout */}
        <div className="flex items-center gap-2 rounded-xl border border-blue-100 dark:border-slate-700 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-800 px-4 py-2.5">
          <Sparkles size={15} className="text-purple-500 shrink-0" />
          <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-300 m-0">
            A floor is not just a website. It is a{' '}
            <span className="font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              living context space for AI.
            </span>
          </p>
        </div>

      </div>
    </section>
  );
}
