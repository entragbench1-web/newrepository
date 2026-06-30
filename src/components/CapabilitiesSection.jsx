import { Layers, MessageSquare, BookOpen, Link2, Target, Brain, Shield, Users, Sparkles } from 'lucide-react';

const capabilities = [
  {
    icon: <Layers size={24} />,
    title: 'Federated Spaces',
    desc: 'Model hubs, child floors, departments, wards, stores, or communities.',
    color: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
  },
  {
    icon: <MessageSquare size={24} />,
    title: 'AI Chat',
    desc: 'Let users ask questions inside the context of a floor.',
    color: 'text-purple-600 dark:text-purple-400',
    bg: 'bg-purple-50 dark:bg-purple-900/20',
  },
  {
    icon: <BookOpen size={24} />,
    title: 'Knowledge Blocks',
    desc: 'Organize content, documents, issues, events, polls, and resources.',
    color: 'text-cyan-600 dark:text-cyan-400',
    bg: 'bg-cyan-50 dark:bg-cyan-900/20',
  },
  {
    icon: <Link2 size={24} />,
    title: 'Connectors',
    desc: 'Connect Drive, GitHub, Slack, Notion, and more.',
    color: 'text-green-600 dark:text-green-400',
    bg: 'bg-green-50 dark:bg-green-900/20',
  },
  {
    icon: <Target size={24} />,
    title: 'Scoped Retrieval',
    desc: 'AI answers from the right floor, block, source, or context.',
    color: 'text-orange-600 dark:text-orange-400',
    bg: 'bg-orange-50 dark:bg-orange-900/20',
  },
  {
    icon: <Brain size={24} />,
    title: 'Memory Layer',
    desc: 'Preserve evolving context across interactions.',
    color: 'text-rose-600 dark:text-rose-400',
    bg: 'bg-rose-50 dark:bg-rose-900/20',
  },
  {
    icon: <Shield size={24} />,
    title: 'Owner Controls',
    desc: 'Structure, moderate, connect, and manage your space.',
    color: 'text-indigo-600 dark:text-indigo-400',
    bg: 'bg-indigo-50 dark:bg-indigo-900/20',
  },
  {
    icon: <Users size={24} />,
    title: 'Social Participation',
    desc: 'Posts, reports, polls, quizzes, followers, and engagement.',
    color: 'text-teal-600 dark:text-teal-400',
    bg: 'bg-teal-50 dark:bg-teal-900/20',
  },
];

export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="pt-10 pb-16 bg-slate-50 dark:bg-slate-900/50">
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-3">
              Core capabilities<span className="text-purple-600">.</span>
            </h2>
            <p className="text-xl text-slate-500 dark:text-slate-400">Everything needed to create AI-ready spaces.</p>
          </div>
          <div className="flex items-center gap-2 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-100 dark:border-blue-800 rounded-2xl px-5 py-3 self-start lg:self-auto">
            <Sparkles size={16} className="text-purple-500" />
            <span className="font-semibold text-slate-700 dark:text-slate-200 text-sm">One URL. Many possibilities.</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {capabilities.map(cap => (
            <div key={cap.title} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-6 card-hover">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${cap.bg}`}>
                <span className={cap.color}>{cap.icon}</span>
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">{cap.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{cap.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
