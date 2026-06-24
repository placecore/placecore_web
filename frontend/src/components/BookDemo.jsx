import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Lock } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import axios from 'axios';

const BookDemo = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    college_name: '',
    role: 'TPO',
    work_email: '',
    phone_number: '',
    student_strength: '<200'
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Sending request to your backend
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/demo/book`, formData);

      if (response.data.success) {
        toast.success('🎉 Demo booked! We\'ll reach out within 24 hours.', {
          duration: 5000,
          position: 'bottom-center',
          style: { background: '#10B981', color: '#fff', fontWeight: 'bold' }
        });

        // Reset form to initial state
        setFormData({
          full_name: '',
          college_name: '',
          role: 'TPO',
          work_email: '',
          phone_number: '',
          student_strength: '<200'
        });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong. Please try again.', {
        position: 'bottom-center',
        style: { background: '#EF4444', color: '#fff', fontWeight: 'bold' }
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-white" id="demo">
      <Toaster />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">

          {/* Left Side Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 flex flex-col justify-center"
          >
<<<<<<< HEAD
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">See PlaceCore in 10 Minutes.</h2>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
              No lengthy sales calls. Just a focused, rapid demo showing how it automates your college placement workflow.
=======
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">See PlaceCore in 20 Minutes.</h2>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
              No lengthy sales calls. Just a focused demo of exactly how it replaces your current system.
>>>>>>> d060810140a3e97bbb2341e4ddd0a4a16820a2ab
            </p>

            <div className="space-y-4">
              {[
                "Free demo, no commitment",
                "We'll show your exact use case",
                "Setup walkthrough included",
                "Response within 24 hours"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-blue-600" />
                  <span className="text-slate-700 font-medium text-lg">{text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <div className="bg-white p-8 lg:p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-blue-100 relative">
              <div className="absolute top-0 left-0 w-full h-2 bg-blue-600 rounded-t-2xl"></div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      name="full_name"
                      required
                      value={formData.full_name}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Rahul Sharma"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">College Name *</label>
                    <input
                      type="text"
                      name="college_name"
                      required
                      value={formData.college_name}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Pune Engineering College"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Your Role</label>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="TPO">TPO</option>
                      <option value="Dean">Dean</option>
                      <option value="Principal">Principal</option>
                      <option value="Director">Director</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Student Strength</label>
                    <select
                      name="student_strength"
                      value={formData.student_strength}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="<200">&lt; 200</option>
                      <option value="200–500">200–500</option>
                      <option value="500–1000">500–1000</option>
                      <option value="1000+">1000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Work Email *</label>
                  <input
                    type="email"
                    name="work_email"
                    required
                    value={formData.work_email}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="name@college.edu.in"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone_number"
                    required
                    value={formData.phone_number}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 text-white font-bold py-4 rounded-lg mt-4 hover:bg-blue-700 transition-all disabled:opacity-70"
                >
                  {loading ? "Submitting..." : "Book My Free Demo →"}
                </button>

                <div className="flex items-center justify-center gap-2 mt-4 text-slate-500 text-sm">
                  <Lock className="w-4 h-4" /> Your data is safe with us. No spam, ever.
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BookDemo;