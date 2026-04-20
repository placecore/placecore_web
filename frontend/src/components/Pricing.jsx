import { Check } from 'lucide-react';

const Pricing = () => {
  const scrollToDemo = () => {
    document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-text mb-4">Simple, Transparent Pricing</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">Choose the plan that fits your college's placement size.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
          {/* Starter Plan */}
          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:border-blue-200 transition-colors">
            <h3 className="text-xl font-bold text-dark-text mb-2">Starter</h3>
            <p className="text-slate-500 mb-6">For small departments and colleges</p>
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-dark-text">₹X</span>
              <span className="text-slate-500">/month</span>
            </div>
            <p className="text-sm font-medium text-primary mb-6 bg-blue-50 py-1 px-3 rounded-full inline-block">Up to 300 students</p>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-slate-600">Drive Creation & Management</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-slate-600">Student Profiles</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-slate-600">Basic Reporting</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-slate-600">Email Support</span>
              </li>
            </ul>
            <button onClick={scrollToDemo} className="w-full py-3 rounded-xl border-2 border-primary text-primary font-semibold hover:bg-light-bg transition-colors">
              Book a Demo
            </button>
          </div>

          {/* Growth Plan - Highlighted */}
          <div className="bg-dark-text rounded-2xl p-8 shadow-xl relative transform md:-translate-y-4 border-2 border-primary">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wide">
              Most Popular
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Growth</h3>
            <p className="text-blue-200 mb-6">For growing engineering colleges</p>
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-white">₹X</span>
              <span className="text-blue-200">/month</span>
            </div>
            <p className="text-sm font-medium text-dark-text mb-6 bg-blue-100 py-1 px-3 rounded-full inline-block">Up to 1000 students</p>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-white">Everything in Starter</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-white">Automated Notifications</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-white">Advanced Eligibility Filters</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-white">Off-Campus Tracking</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-white">Priority Support</span>
              </li>
            </ul>
            <button onClick={scrollToDemo} className="w-full py-3 rounded-xl bg-primary text-white font-semibold hover:bg-secondary transition-colors">
              Book a Demo
            </button>
          </div>

          {/* Enterprise Plan */}
          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:border-blue-200 transition-colors">
            <h3 className="text-xl font-bold text-dark-text mb-2">Enterprise</h3>
            <p className="text-slate-500 mb-6">For universities & large campuses</p>
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-dark-text">Custom</span>
            </div>
            <p className="text-sm font-medium text-primary mb-6 bg-blue-50 py-1 px-3 rounded-full inline-block">Unlimited students</p>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-slate-600">Everything in Growth</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-slate-600">Multiple TPO Logins</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-slate-600">Custom Integration (ERP)</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-slate-600">Dedicated Account Manager</span>
              </li>
            </ul>
            <button onClick={scrollToDemo} className="w-full py-3 rounded-xl border-2 border-primary text-primary font-semibold hover:bg-light-bg transition-colors">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
