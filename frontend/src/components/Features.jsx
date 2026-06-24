import { motion } from 'framer-motion';
import { Settings2, CheckCircle2, User, Search, TrendingUp, BarChart3, ChevronRight } from 'lucide-react';

const Features = () => {
  return (
    <section className="py-24 bg-white overflow-hidden" id="features">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-32">
        
        {/* ROW 1 */}
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2">
            <div className="text-blue-600 font-bold text-sm tracking-widest uppercase mb-4">01 — Drive Creation</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">Create a Drive in 2 Minutes.</h2>
            <p className="text-lg text-slate-600">
              Set CGPA cutoff, branches, backlog limit. Hit publish. Eligible students are auto-notified instantly.
            </p>
          </div>
          
          <div className="w-full lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white border border-slate-200 rounded-2xl shadow-xl p-5 sm:p-8 mockup-shadow relative"
            >
              <div className="space-y-6">
                <div>
                  <label className="text-xs font-semibold text-slate-500 uppercase">Company Name</label>
                  <div className="mt-2 w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-800 font-medium flex justify-between items-center">
                    Infosys
                    <Search className="w-4 h-4 text-slate-400" />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-xs font-semibold text-slate-500 uppercase">Min CGPA</label>
                    <span className="text-sm font-bold text-blue-600">7.5</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full w-[75%]"></div>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-500 uppercase mb-2 block">Branches</label>
                  <div className="flex gap-2">
                    <div className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-md text-sm font-medium border border-blue-100 flex items-center gap-1">
                      CSE <CheckCircle2 className="w-3 h-3" />
                    </div>
                    <div className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-md text-sm font-medium border border-blue-100 flex items-center gap-1">
                      IT <CheckCircle2 className="w-3 h-3" />
                    </div>
                    <div className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-md text-sm font-medium border border-blue-100 flex items-center gap-1">
                      ECE <CheckCircle2 className="w-3 h-3" />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-col-reverse sm:flex-row justify-between items-center gap-3 sm:gap-0">
                  <button className="w-full sm:w-auto justify-center bg-blue-600 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 relative overflow-hidden group hover:bg-blue-700 transition-colors">
                    Generate Shortlist <ChevronRight className="w-4 h-4" />
                  </button>
                  <div className="text-sm font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-100">
                    47 students eligible
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ROW 2 */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white border border-slate-200 rounded-2xl shadow-xl p-5 sm:p-8 mockup-shadow w-full max-w-md mx-auto"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center border-4 border-white shadow-sm">
                  <User className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-slate-900">Rahul Sharma</h3>
                  <p className="text-slate-500 text-sm">B.Tech CSE • 8.2 CGPA</p>
                  <div className="flex items-center gap-1 text-green-600 text-xs font-bold mt-1 bg-green-50 w-fit px-2 py-0.5 rounded-full border border-green-100">
                    <CheckCircle2 className="w-3 h-3" /> 100% Verified
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-xs font-semibold text-slate-500 uppercase mb-1">Recent Applications</div>
                {[
                  { name: 'TCS Digital' },
                  { name: 'Accenture' },
                  { name: 'Amazon' }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center p-3 border border-slate-100 rounded-lg bg-slate-50">
                    <span className="font-medium text-slate-800">{item.name}</span>
                    <span className="flex items-center gap-1 text-green-600 text-xs font-bold bg-white px-2 py-1 rounded border border-green-100 shadow-sm">
                      Registered <CheckCircle2 className="w-3 h-3" />
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="text-blue-600 font-bold text-sm tracking-widest uppercase mb-4">02 — Student Profiles</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">Fill Once. Register Forever.</h2>
            <p className="text-lg text-slate-600">
              Students build their profile one time. For every future drive — one tap, done.
            </p>
          </div>
        </div>

        {/* ROW 3 */}
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2">
            <div className="text-blue-600 font-bold text-sm tracking-widest uppercase mb-4">03 — Intelligence Layer</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">Know Who's Hiring Your Students.</h2>
            <p className="text-lg text-slate-600">
              Track off-campus placements automatically. Use that data to invite the right companies for campus drives.
            </p>
          </div>
          
          <div className="w-full lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white border border-slate-200 rounded-2xl shadow-xl p-5 sm:p-8 mockup-shadow relative"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-600" /> Off-Campus Insights
                </h3>
              </div>

              <div className="space-y-6 mb-8">
                <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span className="font-semibold text-slate-700">Accenture</span>
                    <span className="text-slate-500">30 students</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-3">
                    <div className="bg-blue-600 h-3 rounded-full w-[80%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span className="font-semibold text-slate-700">TCS</span>
                    <span className="text-slate-500">22 students</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-3">
                    <div className="bg-blue-500 h-3 rounded-full w-[60%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span className="font-semibold text-slate-700">Amazon</span>
                    <span className="text-slate-500">12 students</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-3">
                    <div className="bg-blue-400 h-3 rounded-full w-[35%]"></div>
                  </div>
                </div>
              </div>

              <button className="w-full bg-blue-50 text-blue-700 border border-blue-200 px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-blue-100 transition-colors">
                <TrendingUp className="w-4 h-4" /> Invite Accenture for Campus Drive <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Features;
