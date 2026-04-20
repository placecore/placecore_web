import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  return (
    <section className="py-24 bg-blue-50">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        
        {/* Large Quote */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Quote className="w-12 h-12 text-blue-200 mx-auto mb-6" />
          <h2 className="text-2xl lg:text-3xl font-medium text-slate-800 leading-relaxed max-w-4xl mx-auto mb-8">
            "We used to spend 3 days compiling placement data every semester. PlaceCore reduced that to 30 seconds. I'm not exaggerating."
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
              <img src="https://i.pravatar.cc/150?img=11" alt="Dr. Ramesh" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" />
            </div>
            <div className="text-left">
              <div className="font-bold text-slate-900">Dr. Ramesh K.</div>
              <div className="text-sm text-slate-500">TPO — Pune Engineering College</div>
            </div>
          </div>
        </motion.div>

        {/* Two smaller quotes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
          >
            <p className="text-slate-700 font-medium mb-6 leading-relaxed">
              "Our placement % went up because students stopped missing drives."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
                <img src="https://i.pravatar.cc/150?img=5" alt="Prof. Anita" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" />
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm">Prof. Anita M.</div>
                <div className="text-xs text-slate-500">TPO — GGSIPU Affiliated College</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
          >
            <p className="text-slate-700 font-medium mb-6 leading-relaxed">
              "Finally something that actually understands how Indian TPOs work."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
                <img src="https://i.pravatar.cc/150?img=8" alt="Mr. Suresh" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" />
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm">Mr. Suresh T.</div>
                <div className="text-xs text-slate-500">Placement Coordinator — Tier-2 College, MP</div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
