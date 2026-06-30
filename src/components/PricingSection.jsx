import { Check, Info, Star, Infinity, CreditCard, Users, Building2, Bot, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import PricingPlans from './PricingPlans';

const highlights = [
  { icon: <Infinity size={16} />, label: 'Unlimited floors & models', iconBg: 'bg-blue-100 dark:bg-blue-900/40', iconColor: 'text-blue-600' },
  { icon: <CreditCard size={16} />, label: 'Usage-based AI Credits', iconBg: 'bg-indigo-100 dark:bg-indigo-900/40', iconColor: 'text-indigo-600' },
  { icon: <Info size={16} />, label: 'Minimum 5,000 credits to create', iconBg: 'bg-cyan-100 dark:bg-cyan-900/40', iconColor: 'text-cyan-600' },
  { icon: <Users size={16} />, label: 'Partner revenue share', iconBg: 'bg-purple-100 dark:bg-purple-900/40', iconColor: 'text-purple-600' },
];

const creditsFeatures = [
  'Create and manage unlimited floors and models',
  'Credits are deducted only for AI-powered actions',
  'Recharge and continue as you grow',
];

const howItWorks = [
  'Maintain credits',
  'Create a floor or model',
  'Use AI features',
  'Recharge when balance is low',
];

const partnerFeatures = [
  'Earn revenue share from recharges',
  'Earn from plug or onboarding fees',
  'Grow your own federation or floor ecosystem',
  'Ideal for institutions, consultants, and local partners',
];

const bottomStrip = [
  { icon: <Building2 size={20} className="text-blue-500" />, bg: 'bg-blue-50 dark:bg-blue-900/20', title: 'No limit on floors', desc: 'Model your world freely.' },
  { icon: <Bot size={20} className="text-purple-500" />, bg: 'bg-purple-50 dark:bg-purple-900/20', title: 'Pay only when AI operates', desc: 'Flexible and usage-based.' },
  { icon: <TrendingUp size={20} className="text-cyan-500" />, bg: 'bg-cyan-50 dark:bg-cyan-900/20', title: 'Earn as your ecosystem grows', desc: 'Built for partners too.' },
];

export default function PricingSection() {
  const [activeCard, setActiveCard] = useState(null);
  return (
    <section id="pricing" className="pt-6 pb-10 bg-white dark:bg-[#0a0a14]">
      <div className="w-full px-4 sm:px-6 lg:px-10">

        {/* Header — left aligned */}
        <div className="mb-4">
          <div className="inline-flex items-center bg-slate-100 dark:bg-slate-800 rounded-full px-3 py-1 mb-3">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">PRICING</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-2">
            Create freely. Pay for AI usage<span className="text-blue-600">.</span><span className="text-purple-600">.</span>
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg">
            Create any number of floors, models, and federations. AI Credits are used only when AI-powered actions happen.
          </p>
        </div>

        {/* Highlight chips */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
          {highlights.map(h => (
            <div key={h.label} className="flex items-center gap-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 shadow-sm">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${h.iconBg}`}>
                <span className={h.iconColor}>{h.icon}</span>
              </div>
              {h.label}
            </div>
          ))}
        </div>

        {/* 3 main cards */}
        <div className="grid lg:grid-cols-3 gap-4 mb-4">

          {/* Card 1: AI Credits */}
          <div onClick={() => setActiveCard(0)} className={`rounded-2xl border-2 p-5 flex flex-col gap-4 cursor-pointer transition-all duration-200 ${activeCard === 0 ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-900/10 shadow-lg shadow-blue-100 dark:shadow-blue-900/30' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm'}`}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-50 dark:bg-blue-900/20">
              <CreditCard size={22} className="text-blue-600" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">AI Credits Model</h3>
            <ul className="flex-1 flex flex-col gap-0">
              {creditsFeatures.map((f, i) => (
                <li key={f} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center mt-0.5" style={{ background: 'linear-gradient(135deg,#06b6d4,#8b5cf6)' }}>
                      <Check size={9} className="text-white" />
                    </div>
                    {i < creditsFeatures.length - 1 && <div className="w-px flex-1 my-0.5" style={{ minHeight: 10, background: 'linear-gradient(to bottom,#8b5cf6,#e2e8f0)' }} />}
                  </div>
                  <span className="pb-1.5">{f}</span>
                </li>
              ))}
            </ul>
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-xl px-3 py-2.5 flex items-center gap-2">
              <Building2 size={15} className="text-blue-500 flex-shrink-0" />
              <span className="text-xs font-semibold text-blue-700 dark:text-blue-300">Best for campuses, businesses, communities, and civic spaces</span>
            </div>
          </div>

          {/* Card 2: How it works */}
          <div onClick={() => setActiveCard(1)} className={`rounded-2xl border-2 p-5 flex flex-col gap-4 relative overflow-hidden cursor-pointer transition-all duration-200 ${activeCard === 1 ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-900/10 shadow-lg shadow-blue-100 dark:shadow-blue-900/30' : 'border-blue-200 dark:border-blue-700 bg-white dark:bg-slate-900 shadow-md'}`}>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">How it works</h3>
            <div className="flex-1 flex flex-col gap-0">
              {howItWorks.map((step, i) => (
                <div key={step} className="flex items-start gap-3">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ background: 'linear-gradient(135deg,#06b6d4,#8b5cf6)' }}>
                      {i + 1}
                    </div>
                    {i < howItWorks.length - 1 && <div className="w-px flex-1 my-0.5" style={{ minHeight: 10, background: 'linear-gradient(to bottom,#8b5cf6,#e2e8f0)' }} />}
                  </div>
                  <span className="text-sm text-slate-700 dark:text-slate-200 pb-1.5">{step}</span>
                </div>
              ))}
            </div>
            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-3 flex items-start gap-2">
              <Info size={13} className="text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-amber-700 dark:text-amber-300">
                A minimum balance of <strong>5,000 AI Credits</strong> is required to create a new floor or model.
              </p>
            </div>
          </div>

          {/* Card 3: Partner monetize */}
          <div onClick={() => setActiveCard(2)} className={`rounded-2xl border-2 p-5 flex flex-col gap-4 cursor-pointer transition-all duration-200 ${activeCard === 2 ? 'border-purple-500 bg-purple-50/50 dark:bg-purple-900/10 shadow-lg shadow-purple-100 dark:shadow-purple-900/30' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm'}`}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-purple-50 dark:bg-purple-900/20">
              <Users size={22} className="text-purple-600" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Partners can monetize</h3>
            <ul className="flex-1 flex flex-col gap-0">
              {partnerFeatures.map((f, i) => (
                <li key={f} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center mt-0.5" style={{ background: 'linear-gradient(135deg,#8b5cf6,#c026d3)' }}>
                      <Check size={9} className="text-white" />
                    </div>
                    {i < partnerFeatures.length - 1 && <div className="w-px flex-1 my-0.5" style={{ minHeight: 10, background: 'linear-gradient(to bottom,#c026d3,#e2e8f0)' }} />}
                  </div>
                  <span className="pb-1.5">{f}</span>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2 bg-purple-50 dark:bg-purple-900/20 border border-purple-100 dark:border-purple-800 rounded-xl px-3 py-2.5">
              <Star size={13} className="text-purple-500" />
              <span className="text-sm font-semibold text-purple-700 dark:text-purple-300">Partner-led growth model</span>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="grid sm:grid-cols-3 gap-3">
          {bottomStrip.map(item => (
            <div key={item.title} className="bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-3 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${item.bg}`}>
                {item.icon}
              </div>
              <div>
                <div className="font-bold text-slate-900 dark:text-white text-xs">{item.title}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
      <PricingPlans />
    </section>
  );
}
