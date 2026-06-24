import { CheckCircle2, XCircle } from 'lucide-react';

const Comparison = () => {
  const tableData = [
    { metric: 'Form Filling', old: 'Repetitive Manual Entry', new: 'One-Time Setup' },
    { metric: 'Data Compilation', old: 'Endless Copy-Pasting', new: 'Fully Automated' },
    { metric: 'Off-Campus Tracking', old: 'Zero Visibility', new: 'Centralized Dashboard' },
    { metric: 'Company Outreach', old: 'Cold Emails & Guesswork', new: 'Data-Driven Targeting' },
    { metric: 'Report Generation', old: 'Days of formatting', new: 'Instant Export' },
    { metric: 'Data Accuracy', old: 'Error-Prone & Messy', new: 'Verified & Clean' },
  ];

  return (
    <section className="py-24 bg-white" id="compare">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">

        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            The ROI Is Undeniable.
          </h2>
          <p className="text-xl text-slate-600">
            Insights your management will actually care about.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          {/* Header */}
          <div className="hidden md:grid md:grid-cols-3 bg-slate-50 border-b border-slate-200">
            <div className="p-6 text-sm font-bold text-slate-500 uppercase tracking-wider">Metric</div>
            <div className="p-6 text-sm font-bold text-slate-500 uppercase tracking-wider text-center">The Old Way</div>
            <div className="p-6 text-sm font-bold text-blue-700 uppercase tracking-wider text-center bg-blue-50 border-l border-blue-200">With PlaceCore</div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-slate-100">
            {tableData.map((row, i) => (
              <div
                key={i}
                className="grid grid-cols-1 md:grid-cols-3 hover:bg-slate-50 transition-colors group"
              >
                <div className="p-4 md:p-6 text-slate-800 font-bold md:font-medium flex items-center bg-slate-50 md:bg-transparent">{row.metric}</div>
                <div className="p-4 md:p-6 text-slate-500 flex flex-col md:flex-row items-start md:items-center justify-start md:justify-center gap-1 md:gap-2 border-b md:border-b-0 border-slate-100">
                  <span className="text-xs font-bold uppercase text-slate-400 md:hidden mb-1">The Old Way</span>
                  <div className="flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-red-400 opacity-50" />
                    <span className="line-through decoration-red-200/50">{row.old}</span>
                  </div>
                </div>
                <div className="p-4 md:p-6 text-blue-900 font-bold flex flex-col md:flex-row items-start md:items-center justify-start md:justify-center gap-1 md:gap-2 bg-blue-50/50 border-t md:border-t-0 md:border-l border-blue-100 group-hover:bg-blue-50 transition-colors">
                  <span className="text-xs font-bold uppercase text-blue-400 md:hidden mb-1">With PlaceCore</span>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-blue-600" />
                    {row.new}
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

export default Comparison;
