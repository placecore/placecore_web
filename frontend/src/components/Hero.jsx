import { useState } from 'react';
import { ArrowRight, Play, CheckCircle2, LayoutDashboard, Users, UserCheck, Briefcase, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Hero = () => {
  const [mockupSidebarOpen, setMockupSidebarOpen] = useState(false);

  return (
    <section className="relative pt-20 pb-20 lg:pt-32 lg:pb-32 overflow-hidden min-h-screen">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/15 rounded-full blur-[120px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center z-10 w-full">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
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
            className="absolute -top-6 right-4 sm:-right-6 lg:-right-12 bg-white px-3 py-2 sm:px-6 sm:py-3 rounded-2xl shadow-xl border border-blue-100 flex items-center gap-2 sm:gap-3 z-20 scale-90 sm:scale-100 origin-top-right"
          >
            <div className="bg-green-100 p-1 rounded-full"><CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" /></div>
            <span className="font-semibold text-slate-800 text-xs sm:text-base">500+ hours saved this semester</span>
          </div>

          {/* Main App Window */}
          <div 
            className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[500px] text-left mockup-shadow"
          >
            {/* Window Header */}
            <div className="h-12 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between px-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                <div className="w-3 h-3 rounded-full bg-slate-200"></div>
              </div>
              <button 
                onClick={() => setMockupSidebarOpen(!mockupSidebarOpen)}
                className="lg:hidden p-1 text-slate-500 hover:bg-slate-100 rounded-md"
              >
                {mockupSidebarOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
            
            {/* App Body */}
            <div className="flex flex-1 overflow-hidden bg-slate-50 relative">
              {/* Sidebar */}
              <div className={`
                absolute lg:relative inset-y-0 left-0 z-30
                w-64 border-r border-slate-200 bg-white p-4 
                flex flex-col gap-6 transition-transform duration-300
                ${mockupSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
              `}>
                <div className="font-bold text-lg text-blue-600 mb-4 px-2">PlaceCore</div>
                <div className="flex items-center gap-3 px-2 py-2 bg-blue-50 text-blue-600 rounded-lg cursor-pointer">
                  <LayoutDashboard className="w-5 h-5" />
                  <span className="font-medium">Active Drives</span>
                </div>
                <div className="flex items-center gap-3 px-2 py-2 text-slate-500 hover:bg-slate-50 rounded-lg cursor-pointer">
                  <Users className="w-5 h-5" />
                  <span className="font-medium">Students</span>
                </div>
                <div className="flex items-center gap-3 px-2 py-2 text-slate-500 hover:bg-slate-50 rounded-lg cursor-pointer">
                  <Briefcase className="w-5 h-5" />
                  <span className="font-medium">Companies</span>
                </div>
              </div>

              {/* Sidebar Backdrop (Mobile only) */}
              {mockupSidebarOpen && (
                <div 
                  className="absolute inset-0 bg-slate-900/10 backdrop-blur-[1px] z-20 lg:hidden"
                  onClick={() => setMockupSidebarOpen(false)}
                />
              )}

              {/* Main Content */}
              <div className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col overflow-y-auto overflow-x-hidden">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-800">Active Drives</h2>
                  <button className="w-full sm:w-auto bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm">
                    Create New
                  </button>
                </div>

                {/* Responsive Table / Cards */}
                <div className="space-y-4">
                  {/* Desktop Header */}
                  <div className="hidden sm:grid grid-cols-3 lg:grid-cols-4 gap-4 p-4 border border-slate-200 rounded-xl bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    <div className="col-span-1">Company</div>
                    <div className="hidden lg:block">Eligible</div>
                    <div className="col-span-2 lg:col-span-1">Status</div>
                  </div>

                  {/* Rows / Cards */}
                  {[
                    { name: 'TCS Digital', eligible: '142', status: 'Registration Open', color: 'bg-green-100 text-green-700' },
                    { name: 'Accenture', eligible: '350', status: 'Shortlisting', color: 'bg-blue-100 text-blue-700' },
                    { name: 'Amazon', eligible: '45', status: 'Interviews', color: 'bg-orange-100 text-orange-700' }
                  ].map((row, i) => (
                    <div key={i} className="bg-white rounded-xl border border-slate-200 p-4 sm:p-0 hover:shadow-md transition-all cursor-pointer">
                      {/* Desktop Row */}
                      <div className="hidden sm:grid grid-cols-3 lg:grid-cols-4 gap-4 p-4 items-center">
                        <div className="font-bold text-slate-800">{row.name}</div>
                        <div className="hidden lg:block text-slate-600 font-medium">{row.eligible} Students</div>
                        <div className="col-span-2 lg:col-span-1">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${row.color}`}>{row.status}</span>
                        </div>
                      </div>

                      {/* Mobile Card */}
                      <div className="sm:hidden space-y-3">
                        <div className="flex justify-between items-start">
                          <div className="font-bold text-slate-900 text-lg">{row.name}</div>
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold whitespace-nowrap ${row.color}`}>{row.status}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Eligible Students</span>
                          <span className="font-bold text-slate-800">{row.eligible}</span>
                        </div>
                        <div className="pt-2 border-t border-slate-50">
                          <button className="w-full py-2 text-blue-600 text-sm font-bold bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Overview for Mobile/Tablet (Stacked) */}
                <div className="mt-8 xl:hidden">
                  <h3 className="font-bold text-slate-800 mb-4 px-1">Overview</h3>
                  <div className="grid grid-cols-3 gap-3 sm:gap-4">
                    <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200">
                      <div className="text-[10px] sm:text-xs text-slate-500 mb-1 uppercase font-bold tracking-wider">Reg.</div>
                      <div className="text-lg sm:text-2xl font-black text-blue-600">47</div>
                    </div>
                    <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200">
                      <div className="text-[10px] sm:text-xs text-slate-500 mb-1 uppercase font-bold tracking-wider">Short.</div>
                      <div className="text-lg sm:text-2xl font-black text-slate-800">12</div>
                    </div>
                    <div className="bg-white p-3 sm:p-4 rounded-xl border border-slate-200">
                      <div className="text-[10px] sm:text-xs text-slate-500 mb-1 uppercase font-bold tracking-wider">Offers</div>
                      <div className="text-lg sm:text-2xl font-black text-green-600">3</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Stats Sidebar (hidden on mobile/tablet) */}
              <div className="hidden xl:block w-64 border-l border-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-800 mb-6">Overview</h3>
                <div className="space-y-6">
                  <div>
                    <div className="text-sm text-slate-500 mb-1 uppercase font-bold tracking-wider">Registered</div>
                    <div className="text-4xl font-black text-blue-600">47</div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 mb-1 uppercase font-bold tracking-wider">Shortlisted</div>
                    <div className="text-4xl font-black text-slate-800">12</div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 mb-1 uppercase font-bold tracking-wider">Offers</div>
                    <div className="text-4xl font-black text-green-600">3</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 sm:mt-20 max-w-5xl mx-auto border-t border-slate-200 pt-10 pb-6 px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8 text-center sm:divide-x divide-slate-200">
            <div className="px-2">
              <div className="text-3xl sm:text-4xl font-black text-slate-900 mb-2">500+ hrs</div>
              <div className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest">Saved</div>
            </div>
            <div className="px-2">
              <div className="text-3xl sm:text-4xl font-black text-slate-900 mb-2">95%</div>
              <div className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest">Data Accuracy</div>
            </div>
            <div className="px-2">
              <div className="text-3xl sm:text-4xl font-black text-slate-900 mb-2">30 sec</div>
              <div className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest">Registration</div>
            </div>
            <div className="px-2">
              <div className="text-3xl sm:text-4xl font-black text-slate-900 mb-2">10x</div>
              <div className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest">Outreach Success</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
