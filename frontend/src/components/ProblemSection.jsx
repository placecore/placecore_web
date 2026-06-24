import { FileSpreadsheet, FormInput, MessageCircleWarning } from 'lucide-react';

const ProblemSection = () => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-text mb-4">Sound Familiar?</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">The current placement process is broken, manual, and exhausting for everyone involved.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Card 1 */}
          <div className="bg-card-bg rounded-2xl p-8 border border-blue-200 transition-transform hover:-translate-y-1">
            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
              <FormInput className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-dark-text mb-3">Form Fatigue</h3>
            <p className="text-slate-700 leading-relaxed">
              Students fill the same Google Form 30–50 times a semester, entering their 10th, 12th, and SGPA marks over and over.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-card-bg rounded-2xl p-8 border border-blue-200 transition-transform hover:-translate-y-1">
            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
              <FileSpreadsheet className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-dark-text mb-3">Data Chaos</h3>
            <p className="text-slate-700 leading-relaxed">
              TPO manually copies data from Forms → Excel → Email. Every. Single. Drive. Dealing with typos, wrong formats, and missing data.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-card-bg rounded-2xl p-8 border border-blue-200 transition-transform hover:-translate-y-1">
            <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
              <MessageCircleWarning className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-dark-text mb-3">Communication Gap</h3>
            <p className="text-slate-700 leading-relaxed">
              Off-campus placements? Invisible. TPO chases students on WhatsApp groups for updates, but messages get ignored.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
