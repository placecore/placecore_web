import { ArrowRight, Play, CheckCircle2, LayoutDashboard, Users, UserCheck, Briefcase } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-screen flex flex-col justify-center">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/15 rounded-full blur-[120px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center z-10 w-full">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
            Campus Placements.<br />
            <span className="text-blue-600">Finally on Autopilot.</span>
          </h1>
          <p className="text-lg lg:text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
            Replace Google Forms, WhatsApp chaos, and Excel sheets with one intelligent platform.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a 
              href="#demo"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-blue-700 shadow-lg shadow-blue-600/30 transition-all"
            >
              Book a Demo <ArrowRight className="w-5 h-5" />
            </a>
            <a 
              href="#how-it-works"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-full text-base font-semibold hover:bg-slate-50 transition-all shadow-sm"
            >
              <Play className="w-5 h-5 text-blue-600" /> Watch How It Works
            </a>
          </div>
        </div>

        {/* Dashboard Mockup */}
        <div className="relative max-w-5xl mx-auto">
          {/* Floating Badge */}
          <div 
            className="absolute -top-6 -right-6 lg:-right-12 bg-white px-6 py-3 rounded-2xl shadow-xl border border-blue-100 flex items-center gap-3 z-20"
          >
            <div className="bg-green-100 p-1 rounded-full"><CheckCircle2 className="w-5 h-5 text-green-600" /></div>
            <span className="font-semibold text-slate-800">500+ hours saved this semester</span>
          </div>

          {/* Main App Window */}
          <div 
            className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[500px] text-left mockup-shadow"
          >
            {/* Window Header */}
            <div className="h-12 border-b border-slate-100 bg-slate-50/50 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-slate-200"></div>
              <div className="w-3 h-3 rounded-full bg-slate-200"></div>
              <div className="w-3 h-3 rounded-full bg-slate-200"></div>
            </div>
            
            {/* App Body */}
            <div className="flex flex-1 overflow-hidden bg-slate-50">
              {/* Sidebar */}
              <div className="w-16 lg:w-64 border-r border-slate-200 bg-white p-4 flex flex-col gap-6">
                <div className="hidden lg:block font-bold text-lg text-blue-600 mb-4 px-2">PlaceCore</div>
                <div className="flex items-center gap-3 px-2 py-2 bg-blue-50 text-blue-600 rounded-lg">
                  <LayoutDashboard className="w-5 h-5" />
                  <span className="hidden lg:block font-medium">Active Drives</span>
                </div>
                <div className="flex items-center gap-3 px-2 py-2 text-slate-500 hover:bg-slate-50 rounded-lg">
                  <Users className="w-5 h-5" />
                  <span className="hidden lg:block font-medium">Students</span>
                </div>
                <div className="flex items-center gap-3 px-2 py-2 text-slate-500 hover:bg-slate-50 rounded-lg">
                  <Briefcase className="w-5 h-5" />
                  <span className="hidden lg:block font-medium">Companies</span>
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 p-6 lg:p-8 flex flex-col overflow-hidden">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-bold text-slate-800">Active Drives</h2>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">Create New</button>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 flex-1 overflow-hidden flex flex-col">
                  {/* Table Header */}
                  <div className="grid grid-cols-3 lg:grid-cols-4 gap-4 p-4 border-b border-slate-100 bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    <div className="col-span-2 lg:col-span-1">Company</div>
                    <div className="hidden lg:block">Eligible</div>
                    <div>Status</div>
                  </div>
                  {/* Table Rows */}
                  {[
                    { name: 'TCS Digital', eligible: '142', status: 'Registration Open', color: 'bg-green-100 text-green-700' },
                    { name: 'Accenture', eligible: '350', status: 'Shortlisting', color: 'bg-blue-100 text-blue-700' },
                    { name: 'Amazon', eligible: '45', status: 'Interviews', color: 'bg-orange-100 text-orange-700' }
                  ].map((row, i) => (
                    <div key={i} className="grid grid-cols-3 lg:grid-cols-4 gap-4 p-4 border-b border-slate-50 items-center hover:bg-slate-50 transition-colors cursor-pointer">
                      <div className="col-span-2 lg:col-span-1 font-semibold text-slate-800">{row.name}</div>
                      <div className="hidden lg:block text-slate-600 font-medium">{row.eligible} Students</div>
                      <div><span className={`px-3 py-1 rounded-full text-xs font-medium ${row.color}`}>{row.status}</span></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Stats Sidebar (hidden on mobile) */}
              <div className="hidden xl:block w-64 border-l border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-800 mb-6">Overview</h3>
                <div className="space-y-6">
                  <div>
                    <div className="text-sm text-slate-500 mb-1">Registered</div>
                    <div className="text-3xl font-bold text-blue-600">47</div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 mb-1">Shortlisted</div>
                    <div className="text-3xl font-bold text-slate-800">12</div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 mb-1">Offers</div>
                    <div className="text-3xl font-bold text-green-600">3</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-20 max-w-5xl mx-auto border-t border-slate-200 pt-10 pb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-200">
            <div>
              <div className="text-4xl font-bold text-slate-900 mb-2">500+ hrs</div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">Saved</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-slate-900 mb-2">95%</div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">Data Accuracy</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-slate-900 mb-2">30 sec</div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">Registration</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-slate-900 mb-2">10x</div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">Outreach Success</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
