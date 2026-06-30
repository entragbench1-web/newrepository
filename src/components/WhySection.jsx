import { FileText, Database, Table2, Users, Briefcase, GitFork, Handshake, BookOpen, Clock, Globe, ArrowRight, Layers, CheckCircle2, Sparkles } from 'lucide-react';

const quotes = [
  'A university is not a collection of PDFs.',
  'A business is not a collection of databases.',
  'A city is not a collection of complaint records.',
];

const aiSees = [
  { Icon: FileText, label: 'PDFs',         color: '#ef4444', bg: '#fef2f2' },
  { Icon: Database, label: 'Databases',    color: '#3b82f6', bg: '#eff6ff' },
  { Icon: Table2,   label: 'Spreadsheets', color: '#22c55e', bg: '#f0fdf4' },
];

// SVG network diagram — white rectangle cards with arrow lines matching reference
function NeedsNetwork() {
  const W = 480, H = 290;
  const CW = 128, CH = 40; // card width/height

  const nodes = {
    People:        { x: 90,  y: 52  },
    Roles:         { x: 240, y: 52  },
    Processes:     { x: 390, y: 52  },
    Relationships: { x: 240, y: 152 },
    Knowledge:     { x: 90,  y: 252 },
    History:       { x: 240, y: 252 },
    Context:       { x: 390, y: 252 },
  };

  const nodeList = [
    { key: 'People',        Icon: Users,     label: 'People',        color: '#3b82f6' },
    { key: 'Roles',         Icon: Briefcase, label: 'Roles',         color: '#3b82f6' },
    { key: 'Processes',     Icon: GitFork,   label: 'Processes',     color: '#3b82f6' },
    { key: 'Relationships', Icon: Handshake, label: 'Relationships', color: '#8b5cf6' },
    { key: 'Knowledge',     Icon: BookOpen,  label: 'Knowledge',     color: '#3b82f6' },
    { key: 'History',       Icon: Clock,     label: 'History',       color: '#3b82f6' },
    { key: 'Context',       Icon: Globe,     label: 'Context',       color: '#3b82f6' },
  ];

  const outer = ['People','Roles','Processes','Knowledge','History','Context'];

  // Arrow marker pointing toward target
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: '100%' }}>
      {/* Horizontal lines top row */}
      <line x1={nodes.People.x + CW/2} y1={nodes.People.y}
            x2={nodes.Roles.x - CW/2} y2={nodes.Roles.y}
            stroke="#c7d2fe" strokeWidth="1.5" strokeDasharray="5 4"/>
      <line x1={nodes.Roles.x + CW/2} y1={nodes.Roles.y}
            x2={nodes.Processes.x - CW/2} y2={nodes.Processes.y}
            stroke="#c7d2fe" strokeWidth="1.5" strokeDasharray="5 4"/>

      {/* Horizontal lines bottom row */}
      <line x1={nodes.Knowledge.x + CW/2} y1={nodes.Knowledge.y}
            x2={nodes.History.x - CW/2} y2={nodes.History.y}
            stroke="#c7d2fe" strokeWidth="1.5" strokeDasharray="5 4"/>
      <line x1={nodes.History.x + CW/2} y1={nodes.History.y}
            x2={nodes.Context.x - CW/2} y2={nodes.Context.y}
            stroke="#c7d2fe" strokeWidth="1.5" strokeDasharray="5 4"/>

      {/* Vertical lines: People↔Knowledge, Processes↔Context */}
      <line x1={nodes.People.x} y1={nodes.People.y + CH/2}
            x2={nodes.Knowledge.x} y2={nodes.Knowledge.y - CH/2}
            stroke="#c7d2fe" strokeWidth="1.5" strokeDasharray="5 4"/>
      <line x1={nodes.Processes.x} y1={nodes.Processes.y + CH/2}
            x2={nodes.Context.x} y2={nodes.Context.y - CH/2}
            stroke="#c7d2fe" strokeWidth="1.5" strokeDasharray="5 4"/>

      {/* Diagonal lines from Relationships to each outer node — no arrows */}
      {outer.map(key => {
        const from = nodes.Relationships;
        const to = nodes[key];
        const dx = to.x - from.x, dy = to.y - from.y;
        const len = Math.sqrt(dx*dx + dy*dy);
        const shrink = 22;
        const x1 = from.x + (dx/len)*shrink;
        const y1 = from.y + (dy/len)*shrink;
        const x2 = to.x - (dx/len)*shrink;
        const y2 = to.y - (dy/len)*shrink;
        return (
          <line key={key} x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="#c7d2fe" strokeWidth="1.5" strokeDasharray="5 4"/>
        );
      })}

      {/* White rectangle cards */}
      {nodeList.map(n => {
        const { x, y } = nodes[n.key];
        const isCenter = n.key === 'Relationships';
        const cw = isCenter ? 148 : CW;
        const ch = CH;
        return (
          <foreignObject key={n.key} x={x - cw/2} y={y - ch/2} width={cw} height={ch}>
            <div xmlns="http://www.w3.org/1999/xhtml" className="dark-node-card" style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
              border: `1.5px solid ${isCenter ? '#ddd6fe' : '#e2e8f0'}`,
              borderRadius: 10, width: '100%', height: '100%', boxSizing: 'border-box',
              boxShadow: isCenter ? '0 4px 16px rgba(139,92,246,0.15)' : '0 2px 8px rgba(0,0,0,0.08)',
            }}>
              <n.Icon size={15} style={{ color: n.color, flexShrink: 0 }} />
              <span className="dark-node-text" style={{ fontSize: 12.5, fontWeight: 700, whiteSpace: 'nowrap' }}>{n.label}</span>
            </div>
          </foreignObject>
        );
      })}
    </svg>
  );
}

export default function WhySection() {
  return (
    <section id="why" className="bg-white dark:bg-[#0a0a14]" style={{ paddingTop: 24, paddingBottom: 24 }}>
      <div className="w-full px-4 sm:px-6 lg:px-10">

        {/* Label */}
        <div className="mb-2 text-sm font-semibold text-purple-600 dark:text-purple-400">Why xFloor matters</div>

        {/* Heading + description */}
        <div className="grid lg:grid-cols-[55%_45%] gap-6 items-start mb-4">
          <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white leading-tight" style={{ maxWidth: 560 }}>
            Most AI failures are not model failures. They are{' '}
            <span className="gradient-text-purple">world-model failures.</span>
          </h2>
          <div className="pt-1 space-y-1.5">
            <p className="text-base text-slate-600 dark:text-slate-300">AI can access files, chats, databases, and APIs.</p>
            <p className="text-base text-slate-600 dark:text-slate-300">But real systems are more than information stores.</p>
            <p className="text-base text-slate-600 dark:text-slate-300">They are made of people, roles, relationships,</p>
            <p className="text-base text-slate-600 dark:text-slate-300">processes, responsibilities, history, context, and decisions.</p>
          </div>
        </div>

        {/* Two panels + arrow between */}
        <div className="relative grid lg:grid-cols-2 gap-4 mb-4">

          {/* Left: What AI often sees */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-5">
            <div className="text-sm font-semibold text-slate-500 mb-4 text-center">What AI often sees</div>
            <div className="flex items-center gap-3 mb-5">
              {aiSees.map(item => (
                <div key={item.label} className="ai-sees-card flex flex-col items-center gap-2 flex-1 rounded-2xl border p-4"
                  style={{ '--card-bg': item.bg, '--card-border': `${item.color}20`, background: item.bg, borderColor: `${item.color}20` }}>
                  <item.Icon size={28} style={{ color: item.color }} />
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{item.label}</span>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-4 flex flex-col gap-2.5">
              {quotes.map(q => (
                <div key={q} className="flex items-start gap-3">
                  <span className="text-2xl leading-none text-blue-500 font-bold flex-shrink-0 -mt-0.5" style={{ fontFamily: 'Georgia,serif' }}>&ldquo;</span>
                  <p className="text-sm text-slate-600 dark:text-slate-300 m-0 leading-snug font-medium">{q}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Arrow between panels */}
          <div className="hidden lg:flex absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 z-10 items-center justify-center"
            style={{
              width: 44, height: 44, borderRadius: '50%',
              background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)',
              boxShadow: '0 6px 20px rgba(99,102,241,0.4)',
            }}>
            <ArrowRight size={18} color="white" />
          </div>

          {/* Right: What AI actually needs */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-5">
            <div className="text-sm font-semibold text-slate-500 mb-2 text-center">What AI actually needs</div>
            <div style={{ width: '100%', height: 260 }}>
              <NeedsNetwork />
            </div>
          </div>
        </div>

        {/* Bottom callout — gradient border like reference */}
        <div style={{ padding: 2, borderRadius: 18, background: 'linear-gradient(135deg,#06b6d4,#3b82f6,#8b5cf6)' }}>
          <div className="bg-white dark:bg-slate-900 rounded-2xl">
            <div className="flex flex-wrap items-center divide-x divide-slate-100 dark:divide-slate-800">
              {/* Left: icon + text */}
              <div className="flex items-center gap-4 px-6 py-4 flex-1 min-w-0">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg,#eff6ff,#f5f3ff)', border: '1.5px solid #c7d2fe' }}>
                  <Layers size={20} style={{ color: '#3b82f6' }} />
                </div>
                <span className="font-bold text-slate-900 dark:text-white text-lg">xFloor helps model that world for AI.</span>
              </div>

              {/* 3 badge items */}
              {[
                { Icon: CheckCircle2, iconColor: '#3b82f6', label: 'Structured, connected', sub: 'and grounded.' },
                { Icon: Sparkles,     iconColor: '#8b5cf6', label: 'Context-rich and',      sub: 'decision-aware.' },
                { Icon: Users,        iconColor: '#3b82f6', label: 'Built for people.',     sub: 'Designed for AI.' },
              ].map(b => (
                <div key={b.label} className="flex items-center gap-3 px-6 py-4">
                  <b.Icon size={22} style={{ color: b.iconColor, flexShrink: 0 }} />
                  <div>
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">{b.label}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{b.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
