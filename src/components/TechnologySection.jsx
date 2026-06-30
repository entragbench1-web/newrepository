import { Layers, GitBranch, Target, Brain, Bot, ArrowRight, TrendingUp, Network, GraduationCap, Zap } from 'lucide-react';
import { SiNotion, SiSlack, SiGithub } from 'react-icons/si';

function GoogleDriveIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
      <path d="M8.567 2L2 13.5l3.567 6L12.133 8z" fill="#4285F4"/>
      <path d="M15.433 2H8.567L15.133 14h6.866L15.433 2z" fill="#FBBC05"/>
      <path d="M5.567 19.5h12.866l3.567-6H2l3.567 6z" fill="#34A853"/>
    </svg>
  );
}

const stack = [
  {
    Icon: Layers,
    title: 'Federated Spaces',
    desc: 'Decentralized, permissioned spaces across organizations and communities.',
    badge: 'Trust & Governance',
    badgeColor: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300',
    color: 'text-blue-600 dark:text-blue-400',
    gradient: 'linear-gradient(135deg,#a78bfa,#6366f1)',
  },
  {
    Icon: GitBranch,
    title: 'Structured Context',
    desc: 'Entities, events, relationships, and metadata normalized into a shared model.',
    badge: 'World Model',
    badgeColor: 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300',
    color: 'text-purple-600 dark:text-purple-400',
    gradient: 'linear-gradient(135deg,#60a5fa,#3b82f6)',
  },
  {
    Icon: Target,
    title: 'Scoped Retrieval',
    desc: 'Context-aware retrieval across spaces with filters, ranking, and re-ranking.',
    badge: 'Precision & Relevance',
    badgeColor: 'bg-cyan-100 dark:bg-cyan-900/40 text-cyan-700 dark:text-cyan-300',
    color: 'text-cyan-600 dark:text-cyan-400',
    gradient: 'linear-gradient(135deg,#22d3ee,#06b6d4)',
  },
  {
    Icon: Brain,
    title: 'Memory',
    desc: 'Short-term, long-term, and semantic memory across users and spaces.',
    badge: 'Continuity',
    badgeColor: 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300',
    color: 'text-green-600 dark:text-green-400',
    gradient: 'linear-gradient(135deg,#c084fc,#8b5cf6)',
  },
  {
    Icon: Bot,
    title: 'LLM & Agents',
    desc: 'AI interaction layer for reasoning, generation, and action in context.',
    badge: 'Intelligence',
    badgeColor: 'bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300',
    color: 'text-orange-600 dark:text-orange-400',
    gradient: 'linear-gradient(135deg,#818cf8,#4f46e5)',
    bg: 'bg-orange-50 dark:bg-orange-900/20',
  },
];

const connectors = [
  { name: 'Google Drive', color: 'text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700', icon: <GoogleDriveIcon /> },
  { name: 'GitHub', color: 'text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700', icon: <SiGithub size={18} /> },
  { name: 'Slack', color: 'text-purple-700 bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800', icon: <SiSlack size={18} className="text-[#E01E5A]" /> },
  { name: 'Notion', color: 'text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700', icon: <SiNotion size={18} /> },
];

const proofCards = [
  {
    icon: <TrendingUp size={20} className="text-blue-500" />,
    num: '1.',
    title: 'Enterprise RAG Benchmark',
    desc: 'Tested on large-scale enterprise retrieval benchmarks with focus on recall, correctness, completeness, and low-noise responses.',
    bg: 'bg-blue-50 dark:bg-blue-900/10',
  },
  {
    icon: <Network size={20} className="text-purple-500" />,
    num: '2.',
    title: 'Working Federations',
    desc: 'Live use across civic, education, campus, enterprise, and community contexts.',
    bg: 'bg-purple-50 dark:bg-purple-900/10',
  },
  {
    icon: <GraduationCap size={20} className="text-cyan-500" />,
    num: '3.',
    title: 'Academic Review Direction',
    desc: 'Engaging with senior academic experts on world modelling, validation, and AI grounding.',
    bg: 'bg-cyan-50 dark:bg-cyan-900/10',
  },
  {
    icon: <Zap size={20} className="text-orange-500" />,
    num: '4.',
    title: 'Why it matters now',
    desc: 'The AI stack is evolving from models and prompts to structured context. xFloor is building that layer.',
    bg: 'bg-orange-50 dark:bg-orange-900/10',
  },
];

export default function TechnologySection() {
  return (
    <section id="technology" className="pt-10 pb-10 bg-slate-50 dark:bg-slate-900/50">
      <div className="w-full px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white mb-2">
            Built as a context layer for AI systems<span className="text-blue-600">.</span>
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            xFloor combines structured world modelling, retrieval, memory, connectors, and AI interaction into one operational layer.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-5 mb-2">
          {/* Left: Architecture stack with dotted connector + connectors section */}
          <div>
            {/* Stack items — icon inside card, dotted line from icon-bottom through gap to next icon-top */}
            {/* Card py-2.5=10px, icon h-11=44px. Line: from top of icon (10px) downward through padding+gap+padding to next icon top */}
            <div className="relative flex flex-col" style={{ gap: 1 }}>
              {stack.map((item, i) => (
                <div key={item.title} className="relative">
                  {/* Line from bottom of this icon (top:10+44=54px) down 28px (10px padding + 8px gap + 10px next padding) */}
                  {i < stack.length - 1 && (
                    <div className="absolute border-l-2 border-dotted border-violet-300 dark:border-violet-600 z-10"
                      style={{ left: 33, top: 54, height: 19 }} />
                  )}
                  <div className="flex items-center gap-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm px-3 py-2.5 card-hover">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: item.gradient }}>
                      <item.Icon size={20} color="white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className={`font-bold text-sm ${item.color}`}>{item.title}</span>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">{item.desc}</p>
                    </div>
                    <span className={`text-[9px] font-semibold px-2 py-0.5 rounded flex-shrink-0 self-start ${item.badgeColor}`}>{item.badge}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Connectors section */}
            <div className="mt-2">
              <div className="relative" style={{ height: 70 }}>
                <svg viewBox="0 0 460 70" className="w-full h-full" preserveAspectRatio="none">
                  {/* Left: top line curves into horizontal — corner radius 10 */}
                  <path d="M 6 0 L 6 12 Q 6 22 16 22 L 230 22"
                    fill="none" stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="1,5" strokeLinecap="round"/>
                  {/* Right: top line curves into horizontal — corner radius 10 */}
                  <path d="M 454 0 L 454 12 Q 454 22 444 22 L 230 22"
                    fill="none" stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="1,5" strokeLinecap="round"/>
                  {/* Dots at top of each upward line */}
                  <circle cx="6" cy="0" r="3" fill="#8b5cf6"/>
                  <circle cx="454" cy="0" r="3" fill="#8b5cf6"/>
                  {/* 4 curved drops — small curve at T-junction, shorter height */}
                  {[60, 180, 280, 400].map(x => (
                    <path key={x} d={`M ${x} 22 Q ${x} 28 ${x} 30 L ${x} 56`}
                      fill="none" stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="1,5" strokeLinecap="round"/>
                  ))}
                  {/* Downward arrows at each drop — reduced height */}
                  {[60, 180, 280, 400].map(x => (
                    <polygon key={x} points={`${x-4},56 ${x+4},56 ${x},62`} fill="#8b5cf6"/>
                  ))}
                </svg>
                {/* Connectors label centered ON the horizontal line */}
                <div className="absolute inset-x-0 flex justify-center" style={{ top: 13 }}>
                  <span className="text-[11px] font-semibold text-violet-500 dark:text-violet-400 bg-slate-50 dark:bg-slate-900 px-2 whitespace-nowrap">
                    Connectors
                  </span>
                </div>
              </div>
              {/* Connector badges — no border, evenly spaced */}
              <div className="flex justify-around">
                {connectors.map(c => (
                  <span key={c.name} className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold ${c.color.split(' ').filter(cls => !cls.startsWith('border')).join(' ')}`}>
                    {c.icon}{c.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Proof cards filling same height as left stack, buttons outside at connectors level */}
          <div className="flex flex-col">
            <div className="grid grid-cols-2 gap-3 flex-1">
              {/* Column 1: cards 1 & 3 */}
              <div className="flex flex-col gap-2">
                {[proofCards[0], proofCards[2]].map(p => (
                  <div key={p.title} className={`flex-1 rounded-xl border border-slate-200 dark:border-slate-700 p-3 shadow-sm card-hover ${p.bg}`}>
                    <div className="w-10 h-10 rounded-full bg-white/60 dark:bg-white/10 backdrop-blur-sm flex items-center justify-center mb-3 shadow-sm">
                      {p.icon}
                    </div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-xs mb-1">{p.num} {p.title}</h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">{p.desc}</p>
                  </div>
                ))}
              </div>
              {/* Column 2: cards 2 & 4 */}
              <div className="flex flex-col gap-2">
                {[proofCards[1], proofCards[3]].map(p => (
                  <div key={p.title} className={`flex-1 rounded-xl border border-slate-200 dark:border-slate-700 p-3 shadow-sm card-hover ${p.bg}`}>
                    <div className="w-10 h-10 rounded-full bg-white/60 dark:bg-white/10 backdrop-blur-sm flex items-center justify-center mb-3 shadow-sm">
                      {p.icon}
                    </div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-xs mb-1">{p.num} {p.title}</h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            {/* Buttons aligned at connectors level */}
            <div className="flex gap-2 mt-2">
              <a
                href="mailto:harip@ipomo.in?subject=xFloor Technical Notes"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 rounded-lg border border-slate-200 dark:border-slate-600 bg-white/40 dark:bg-white/5 backdrop-blur-md hover:bg-white/60 dark:hover:bg-white/10 transition-all duration-200 shadow-sm"
              >
                <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="4" width="16" height="14" rx="2"/><path d="M2 7l8 5 8-5"/>
                </svg>
                Read Technical Notes <ArrowRight size={14} />
              </a>
              <a
                href="mailto:harip@ipomo.in?subject=xFloor Investor Brief"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white rounded-lg border border-white/20 backdrop-blur-md hover:opacity-90 hover:shadow-lg transition-all duration-200 shadow-md"
                style={{ background: 'linear-gradient(90deg,#4facf7,#7c6ff7,#9b59f5)' }}
              >
                <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="6" width="16" height="12" rx="1.5"/><path d="M6 6V4a4 4 0 018 0v2"/>
                </svg>
                Request Investor Brief <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>


        {/* Technical note */}
        <div className="bg-slate-800 dark:bg-slate-950 rounded-xl px-5 py-4 text-center">
          <p className="text-slate-300 text-xs leading-relaxed max-w-3xl mx-auto">
            For technical and academic audiences, xFloor can be understood as an{' '}
            <strong className="text-white">ontology-inspired world-modelling layer</strong>{' '}
            connected directly to LLMs, retrieval, memory, and agents.
          </p>
        </div>
      </div>
    </section>
  );
}
