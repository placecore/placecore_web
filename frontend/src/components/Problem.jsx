<<<<<<< HEAD
import { motion } from 'framer-motion';
=======
>>>>>>> d060810140a3e97bbb2341e4ddd0a4a16820a2ab
import { FileSpreadsheet, MessageCircle, Mail, FileText, XCircle } from 'lucide-react';

const Problem = () => {
  return (
    <section className="py-24 bg-blue-50 overflow-hidden" id="problem">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
<<<<<<< HEAD

=======
          
>>>>>>> d060810140a3e97bbb2341e4ddd0a4a16820a2ab
          {/* Left Text */}
          <div className="w-full lg:w-1/2">
            <div className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-6">
              The Reality
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Your TPO Is Drowning in Excel.
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
              Every drive = new Google Form. Every form = copy-paste to Excel. Every Excel = 4 hours of manual work. Every semester. Again.
            </p>
          </div>

<<<<<<< HEAD
          {/* Right Animated Chaos */}
          <div className="w-full lg:w-1/2 relative h-[300px] md:h-[400px] flex items-center justify-center scale-75 md:scale-100 origin-center md:origin-center mt-[-40px] md:mt-0">

            {/* Excel Sheet Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.3, x: -100, y: -200, rotate: -30 }}
              whileInView={{ opacity: 1, scale: 1, x: -40, y: -40, rotate: -6 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ scale: 1.05, zIndex: 50, transition: { duration: 0.2 } }}
              transition={{
                delay: 0.2,
                type: "spring",
                stiffness: 80,
                damping: 12
              }}
              className="absolute z-10 bg-white p-4 rounded-xl shadow-lg border border-red-100 flex items-center gap-3 cursor-pointer"
=======
          {/* Right Static Chaos */}
          <div className="w-full lg:w-1/2 relative h-[300px] md:h-[400px] flex items-center justify-center scale-75 md:scale-100 origin-center md:origin-center mt-[-40px] md:mt-0">
            
            <div
              className="absolute z-10 bg-white p-4 rounded-xl shadow-lg border border-red-100 flex items-center gap-3 transform -rotate-6 -translate-x-10 -translate-y-10"
>>>>>>> d060810140a3e97bbb2341e4ddd0a4a16820a2ab
            >
              <FileSpreadsheet className="w-8 h-8 text-green-600" />
              <div>
                <div className="font-semibold text-slate-800 text-sm">Drive_Registration_Oct_v3_FINAL.xlsx</div>
                <div className="text-xs text-slate-400">Modified 3 mins ago</div>
              </div>
<<<<<<< HEAD
            </motion.div>

            {/* WhatsApp Chat Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.3, x: 100, y: 150, rotate: 30 }}
              whileInView={{ opacity: 1, scale: 1, x: 40, y: 20, rotate: 6 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ scale: 1.05, zIndex: 50, transition: { duration: 0.2 } }}
              transition={{
                delay: 1.4,
                type: "spring",
                stiffness: 80,
                damping: 12
              }}
              className="absolute z-20 bg-green-50 p-4 rounded-xl shadow-lg border border-green-100 flex items-start gap-3 w-64 cursor-pointer"
=======
            </div>

            <div
              className="absolute z-20 bg-green-50 p-4 rounded-xl shadow-lg border border-green-100 flex items-start gap-3 w-64 transform rotate-6 translate-x-10 translate-y-5"
>>>>>>> d060810140a3e97bbb2341e4ddd0a4a16820a2ab
            >
              <MessageCircle className="w-6 h-6 text-green-600 mt-1" />
              <div>
                <div className="font-bold text-green-800 text-sm mb-1">WhatsApp</div>
                <div className="text-sm text-green-700">"Sir did you get my form? I submitted twice."</div>
              </div>
<<<<<<< HEAD
            </motion.div>

            {/* Mail Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.3, x: -150, y: 200, rotate: -30 }}
              whileInView={{ opacity: 1, scale: 1, x: -64, y: 64, rotate: -12 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ scale: 1.05, zIndex: 50, transition: { duration: 0.2 } }}
              transition={{
                delay: 2.0,
                type: "spring",
                stiffness: 80,
                damping: 12
              }}
              className="absolute z-30 bg-white p-4 rounded-xl shadow-lg border border-slate-200 flex items-start gap-3 w-72 cursor-pointer"
=======
            </div>

            <div
              className="absolute z-30 bg-white p-4 rounded-xl shadow-lg border border-slate-200 flex items-start gap-3 w-72 transform -rotate-12 -translate-x-16 translate-y-16"
>>>>>>> d060810140a3e97bbb2341e4ddd0a4a16820a2ab
            >
              <Mail className="w-6 h-6 text-red-500 mt-1" />
              <div>
                <div className="font-bold text-slate-800 text-sm mb-1">Re: Re: Re: Placement shortlist</div>
                <div className="text-sm text-slate-600 truncate w-48">Please find attached the updated list (again)...</div>
              </div>
<<<<<<< HEAD
            </motion.div>

            {/* Google Form Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.3, x: 100, y: -200, rotate: 30 }}
              whileInView={{ opacity: 1, scale: 1, x: 20, y: -80, rotate: 3 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ scale: 1.05, zIndex: 50, transition: { duration: 0.2 } }}
              transition={{
                delay: 0.8,
                type: "spring",
                stiffness: 80,
                damping: 12
              }}
              className="absolute z-40 bg-purple-50 p-4 rounded-xl shadow-lg border border-purple-100 flex items-center gap-3 cursor-pointer"
=======
            </div>

            <div
              className="absolute z-40 bg-purple-50 p-4 rounded-xl shadow-lg border border-purple-100 flex items-center gap-3 transform rotate-3 translate-x-5 -translate-y-20"
>>>>>>> d060810140a3e97bbb2341e4ddd0a4a16820a2ab
            >
              <FileText className="w-8 h-8 text-purple-600" />
              <div>
                <div className="font-semibold text-slate-800 text-sm">Google Form - Drive 14 of 47</div>
                <div className="text-xs text-purple-600">Accepting responses...</div>
              </div>
<<<<<<< HEAD
            </motion.div>

            {/* Red X Circle Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -90 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                delay: 2.6,
                type: "spring",
                stiffness: 120,
                damping: 10
              }}
              className="absolute z-50 bottom-10 right-1/4"
            >
              <XCircle className="w-20 h-20 text-red-500 bg-white rounded-full drop-shadow-2xl" />
            </motion.div>
=======
            </div>

            <div
              className="absolute z-10 bottom-10 right-1/4"
            >
              <XCircle className="w-20 h-20 text-red-500 bg-white rounded-full drop-shadow-2xl" />
            </div>
>>>>>>> d060810140a3e97bbb2341e4ddd0a4a16820a2ab

          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
