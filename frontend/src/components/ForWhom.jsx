import { Briefcase, User, Building, ArrowRight } from 'lucide-react';

const ForWhom = () => {
  const personas = [
    {
      icon: <Briefcase className="w-10 h-10 text-blue-600" />,
      title: "For TPOs",
      heading: "Stop being a data-entry clerk.",
      points: [
        "Create drives in 2 min, not 2 hours",
        "Get auto-filtered student lists",
        "Target companies with real hiring data"
      ]
    },
    {
      icon: <User className="w-10 h-10 text-blue-600" />,
      title: "For Students",
      heading: "Never miss an opportunity.",
      points: [
        "One profile, zero re-filling",
        "Instant drive notifications",
        "Real-time status updates"
      ]
    },
    {
      icon: <Building className="w-10 h-10 text-blue-600" />,
      title: "For The College",
      heading: "Impress NAAC. Attract companies.",
      points: [
        "Placement reports in 30 seconds",
        "Year-over-year analytics",
        "Centralized, audit-ready data"
      ]
    }
  ];

  return (
    <section className="py-24 bg-slate-50" id="benefits">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {personas.map((persona, i) => (
            <div
              key={i}
              className="bg-white p-10 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-l-4 hover:border-l-blue-600 transition-all duration-300 min-h-[400px] flex flex-col"
            >
              <div className="mb-6 bg-blue-50 w-16 h-16 rounded-xl flex items-center justify-center">
                {persona.icon}
              </div>
              <div className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-2">{persona.title}</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-8 leading-snug">{persona.heading}</h3>

              <div className="mt-auto space-y-4">
                {persona.points.map((point, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <ArrowRight className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                    <span className="text-slate-600 font-medium">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ForWhom;
