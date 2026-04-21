import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

const ComparisonTable = () => {
  // Consolidating all data into a single source of truth
  const stats = [
    {
      metric: "Student form time",
      without: "4–8 hrs/sem",
      with: "10 mins (one-time)",
      improvement: "95% reduction"
    },
    {
      metric: "TPO compilation time",
      without: "150–500 hrs/sem",
      with: "0 hrs",
      improvement: "100% reduction"
    },
    {
      metric: "Off-campus visibility",
      without: "40–60%",
      with: "90%+",
      improvement: "2x better"
    },
    {
      metric: "Company outreach success",
      without: "2–5%",
      with: "20–30%",
      improvement: "10x improvement"
    },
    {
      metric: "Report generation",
      without: "2–3 days",
      with: "30 seconds",
      improvement: "99% reduction"
    },
    {
      metric: "Data accuracy",
      without: "60–70%",
      with: "95%+",
      improvement: "40% improvement"
    }
  ];

  return (
    <section className="py-20 px-4 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            The Numbers Don't Lie
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            See the massive difference PlaceCore makes in your day-to-day operations.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Header - Desktop Only */}
          <div className="hidden md:grid md:grid-cols-4 bg-gray-50 border-b border-gray-200">
            <div className="p-6 text-slate-900 font-bold text-lg">Metric</div>
            <div className="p-6 text-slate-500 font-semibold text-base text-center">Without PlaceCore</div>
            <div className="p-6 text-blue-600 font-bold text-lg bg-blue-50/50 text-center border-x border-gray-200/50">With PlaceCore</div>
            <div className="p-6 text-green-700 font-bold text-lg text-center">Improvement</div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-gray-100">
            {stats.map((row, index) => (
              <div key={index} className="flex flex-col md:grid md:grid-cols-4 hover:bg-gray-50/50 transition-colors">
                {/* Metric Label - Full width on mobile, 1st col on desktop */}
                <div className="p-4 md:p-6 text-slate-900 font-bold md:font-medium text-base md:text-lg bg-slate-50/30 md:bg-transparent border-b md:border-b-0 border-gray-100">
                  {row.metric}
                </div>

                {/* Without PlaceCore */}
                <div className="p-4 md:p-6 flex flex-col md:flex-row md:items-center justify-between md:justify-center gap-3 border-b md:border-b-0 border-gray-50">
                  <span className="md:hidden text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-100 w-fit px-2 py-0.5 rounded">
                    The Old Way
                  </span>
                  <div className="flex items-center gap-2 text-slate-500">
                    <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                    <span className="text-sm md:text-base font-medium">{row.without}</span>
                  </div>
                </div>

                {/* With PlaceCore */}
                <div className="p-4 md:p-6 bg-blue-50/30 md:bg-blue-50/50 flex flex-col md:flex-row md:items-center justify-between md:justify-center gap-3 border-b md:border-b-0 border-gray-50 md:border-x border-gray-200/50 relative">
                  {/* Highlight bar for mobile */}
                  <div className="md:hidden absolute left-0 top-0 bottom-0 w-1 bg-blue-600 rounded-r-full"></div>
                  
                  <span className="md:hidden text-[10px] font-black text-blue-600 uppercase tracking-widest bg-blue-100 w-fit px-2 py-0.5 rounded">
                    With PlaceCore
                  </span>
                  <div className="flex items-center gap-2 text-blue-700 font-bold">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
                    <span className="text-base md:text-lg">{row.with}</span>
                  </div>
                </div>

                {/* Improvement */}
                <div className="p-4 md:p-6 flex items-center justify-between md:justify-center">
                  <span className="md:hidden text-xs font-bold text-green-400 uppercase tracking-wider">Gain</span>
                  <div className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold bg-green-100 text-green-700 border border-green-200 shadow-sm">
                    {row.improvement}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonTable;