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

        <div className="overflow-hidden bg-white rounded-2xl shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="p-6 text-slate-900 font-bold text-lg">Metric</th>
                  <th className="p-6 text-slate-500 font-semibold">Without PlaceCore</th>
                  <th className="p-6 text-blue-600 font-bold text-lg bg-blue-50/50">With PlaceCore</th>
                  <th className="p-6 text-green-700 font-bold text-lg">Improvement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {stats.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                    <td className="p-6 text-slate-900 font-medium">
                      {row.metric}
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-2 text-slate-500">
                        <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                        <span>{row.without}</span>
                      </div>
                    </td>
                    <td className="p-6 bg-blue-50/20">
                      <div className="flex items-center gap-2 text-blue-700 font-semibold">
                        <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
                        <span>{row.with}</span>
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-green-100 text-green-700 border border-green-200">
                        {row.improvement}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonTable;