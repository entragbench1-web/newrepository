import React from 'react';

const subDomainWebUrl = '.xfloor.ai';

const PricingPlans = () => {
  const handleMessageUsClick = () => {
    window.open('https://sales' + subDomainWebUrl, '_blank');
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 mt-0 pt-8 pb-12 bg-white dark:bg-[#0a0a14]">
      <div className="border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden shadow-sm">

        {/* Floor Plan Table */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-700">
          <h2 className="text-lg font-bold mb-4 text-slate-800 dark:text-white">Floor Plan</h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="min-w-full table-auto text-sm">
              <thead>
                <tr className="text-white font-semibold bg-indigo-500 dark:bg-indigo-600">
                  <th className="p-3 border-r border-indigo-400 dark:border-indigo-500 text-left w-1/3">Plan</th>
                  <th className="p-3 text-left" colSpan={3}>Details</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
                  <td className="p-3 border-r border-slate-200 dark:border-slate-700 font-medium text-slate-700 dark:text-slate-200">Starter Plan</td>
                  <td className="p-3 text-slate-600 dark:text-slate-300" colSpan={3}>
                    <span className="font-bold text-green-600 dark:text-green-400">FREE</span> — Includes 1 Floor + 5,000 tokens in account pool
                  </td>
                </tr>

                <tr className="bg-green-50 dark:bg-green-900/40 border-t border-slate-200 dark:border-slate-700 font-semibold text-slate-700 dark:text-white">
                  <td className="p-3 border-r border-slate-200 dark:border-slate-700">Recharge Tokens</td>
                  <td className="p-3 border-r border-slate-200 dark:border-slate-700 text-center">₹999</td>
                  <td className="p-3 border-r border-slate-200 dark:border-slate-700 text-center">₹1,999</td>
                  <td className="p-3 text-center">₹2,999</td>
                </tr>
                <tr className="bg-green-100 dark:bg-green-800/30 border-t border-slate-200 dark:border-slate-700 font-semibold text-green-700 dark:text-green-300">
                  <td className="p-3 border-r border-slate-200 dark:border-slate-700">at just Rs 0.0019/Token</td>
                  <td className="p-3 border-r border-slate-200 dark:border-slate-700 text-center">100,000 Tokens</td>
                  <td className="p-3 border-r border-slate-200 dark:border-slate-700 text-center">500,000 Tokens</td>
                  <td className="p-3 text-center">1 Million Tokens</td>
                </tr>

                <tr className="bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
                  <td className="p-3 border-r border-slate-200 dark:border-slate-700 font-medium text-slate-700 dark:text-slate-200">Additional Floor</td>
                  <td className="p-3 text-slate-600 dark:text-slate-300" colSpan={3}>
                    ₹9,999 one-time <span className="text-slate-400 dark:text-slate-500 text-xs">(e.g: for dept within a campus)</span>
                  </td>
                </tr>
                <tr className="bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-700">
                  <td className="p-3 border-r border-slate-200 dark:border-slate-700 font-medium text-slate-700 dark:text-slate-200">Additional Block</td>
                  <td className="p-3 text-slate-600 dark:text-slate-300" colSpan={3}>
                    ₹2,999 one-time <span className="text-slate-400 dark:text-slate-500 text-xs">(e.g: for subject within a floor)</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Federation Plan Table */}
        <div className="p-6">
          <h2 className="text-lg font-bold mb-4 text-slate-800 dark:text-white">Federation Plan</h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="min-w-full table-auto text-sm">
              <thead>
                <tr className="text-white font-semibold bg-indigo-500 dark:bg-indigo-600">
                  <th className="p-3 border-r border-indigo-400 dark:border-indigo-500 text-left w-1/3">Plan Type</th>
                  <th className="p-3 text-left" colSpan={3}>Price</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
                  <td className="p-3 border-r border-slate-200 dark:border-slate-700 font-medium text-slate-700 dark:text-slate-200">Small: 5–10 Floors</td>
                  <td className="p-3 text-slate-600 dark:text-slate-300" colSpan={3}>
                    ₹99,999 one-time + Dedicated Support
                  </td>
                </tr>
                <tr className="bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-700">
                  <td className="p-3 border-r border-slate-200 dark:border-slate-700 font-medium text-slate-700 dark:text-slate-200">Large: &gt; 10 Floors</td>
                  <td className="p-3" colSpan={3}>
                    <button
                      onClick={handleMessageUsClick}
                      className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                    >
                      Contact Sales
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PricingPlans;
