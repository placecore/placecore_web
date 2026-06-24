import { FilePlus2, UserCheck, DownloadCloud } from 'lucide-react';

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 px-4 bg-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">One Platform. Zero Manual Work.</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">A seamless workflow designed to eliminate repetitive tasks and save hundreds of hours.</p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-blue-200 z-0"></div>
          <div className="flex flex-col md:grid md:grid-cols-3 gap-12 relative z-10">
            {/* Step 1 */}
            <div className="flex gap-6 md:flex-col md:items-center md:text-center relative">
              {/* Vertical line for mobile */}
              <div className="md:hidden absolute left-8 sm:left-10 top-16 bottom-[-48px] w-0.5 bg-blue-200 -z-10"></div>
              
              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-white rounded-full flex items-center justify-center border-4 border-slate-100 shadow-lg relative shrink-0 z-10">
                <div className="absolute -top-2 -right-2 md:-top-3 md:-right-3 w-6 h-6 md:w-8 md:h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-[10px] md:text-sm">1</div>
                <FilePlus2 className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-blue-600" />
              </div>
              <div className="flex flex-col pt-2 md:pt-0">
                <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-2 md:mb-3">Create a Drive in 2 Mins</h3>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                  TPO sets eligibility criteria (CGPA, branch, backlogs), details, and publishes the drive. Done.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-6 md:flex-col md:items-center md:text-center relative">
              {/* Vertical line for mobile */}
              <div className="md:hidden absolute left-8 sm:left-10 top-16 bottom-[-48px] w-0.5 bg-blue-200 -z-10"></div>
              
              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-white rounded-full flex items-center justify-center border-4 border-slate-100 shadow-lg relative shrink-0 z-10">
                <div className="absolute -top-2 -right-2 md:-top-3 md:-right-3 w-6 h-6 md:w-8 md:h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-[10px] md:text-sm">2</div>
                <UserCheck className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-blue-600" />
              </div>
              <div className="flex flex-col pt-2 md:pt-0">
                <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-2 md:mb-3">Students Apply in 1 Click</h3>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                  Students fill their profile once. Eligible students get notified and register with a single click.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-6 md:flex-col md:items-center md:text-center relative">
              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-white rounded-full flex items-center justify-center border-4 border-slate-100 shadow-lg relative shrink-0 z-10">
                <div className="absolute -top-2 -right-2 md:-top-3 md:-right-3 w-6 h-6 md:w-8 md:h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-[10px] md:text-sm">3</div>
                <DownloadCloud className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-blue-600" />
              </div>
              <div className="flex flex-col pt-2 md:pt-0">
                <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-2 md:mb-3">Get Clean Data Instantly</h3>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                  Auto-generated, error-free list of registered students ready for Excel export. Auto-notify students about next steps.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
