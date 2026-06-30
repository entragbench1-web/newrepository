import { Layers } from 'lucide-react';
import modelImg from '../assets/model.jpeg';
import contentImg from '../assets/content.jpeg';
import chatImg from '../assets/chat.jpeg';

const features = [
  'Model floors, blocks, roles, and relationships',
  'Connect documents and external sources',
  'Organize context for AI',
  'Let users ask inside the modelled world',
];

export default function StudioSection() {
  return (
    <section id="studio" className="pt-6 pb-8 bg-white dark:bg-[#0a0a14] grid-bg overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-purple-50 dark:bg-purple-900/20 border border-purple-100 dark:border-purple-800 rounded-full px-4 py-1.5 mb-3">
            <Layers size={14} className="text-purple-500" />
            <span className="text-sm font-medium text-purple-700 dark:text-purple-300">Owner Mode</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-3">
            Model your world inside xFloor<span className="text-purple-600">.</span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Owners can structure their floors, connect knowledge, and define context before users interact with AI.
          </p>
          <div className="mt-3 inline-block bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 py-2 max-w-2xl">
            <p className="text-sm text-slate-600 dark:text-slate-300 text-center">
              <strong className="text-slate-900 dark:text-white">xFloor Studio</strong> is where owners model the context.{' '}
              <strong className="text-slate-900 dark:text-white">xFloor Chat</strong> is where users interact with it. Both live inside the same xFloor space.
            </p>
          </div>
        </div>

        {/* 3-column images */}
        <div className="grid lg:grid-cols-3 gap-4 mb-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <img src={modelImg} alt="xFloor Model Canvas" className="w-full h-full object-cover" />
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <img src={contentImg} alt="xFloor Content Management" className="w-full h-full object-cover" />
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <img src={chatImg} alt="xFloor Chat Interface" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Feature bullets */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {features.map((f, i) => (
            <div key={f} className="flex items-start gap-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-100 dark:border-slate-700">
              <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5" style={{ background: 'linear-gradient(135deg,#06b6d4,#8b5cf6)' }}>
                <svg viewBox="0 0 12 12" className="w-3 h-3" fill="none">
                  <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="text-sm text-slate-700 dark:text-slate-200">{f}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
