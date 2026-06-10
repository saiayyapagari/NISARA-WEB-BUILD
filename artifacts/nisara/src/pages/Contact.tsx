import { Mail, MapPin, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <div className="bg-[#0A0E1A] min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Form */}
          <motion.div 
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-[#0d1224] border border-border rounded-2xl p-8 shadow-2xl"
          >
            <h2 className="text-3xl font-bold text-white tracking-tight mb-2">Get in Touch</h2>
            <p className="text-slate-400 text-sm mb-8">Tell us about your infrastructure. We'll respond within one business day.</p>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1.5 block">Name</label>
                <input 
                  type="text" 
                  placeholder="Your name" 
                  className="w-full bg-[#080e1e] border border-border rounded-lg px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/30 transition"
                />
              </div>
              
              <div>
                <label className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1.5 block">Work Email</label>
                <input 
                  type="email" 
                  placeholder="you@company.com" 
                  className="w-full bg-[#080e1e] border border-border rounded-lg px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/30 transition"
                />
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1.5 block">Company</label>
                <input 
                  type="text" 
                  placeholder="Company name" 
                  className="w-full bg-[#080e1e] border border-border rounded-lg px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/30 transition"
                />
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1.5 block">Service Interest</label>
                <select className="w-full bg-[#080e1e] border border-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/30 transition appearance-none">
                  <option value="" disabled selected className="text-slate-600">Select a service</option>
                  <option value="azure">Azure Cloud</option>
                  <option value="aws">AWS Cloud</option>
                  <option value="devops">DevOps Engineering</option>
                  <option value="cicd">CI/CD & Automation</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1.5 block">Message</label>
                <textarea 
                  rows={5} 
                  placeholder="Describe your infrastructure challenge..." 
                  className="w-full bg-[#080e1e] border border-border rounded-lg px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/30 transition resize-none"
                ></textarea>
              </div>

              <button 
                type="button" 
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold py-4 rounded-xl transition-all shadow-[0_4px_14px_rgba(59,130,246,0.3)] hover:shadow-[0_6px_20px_rgba(59,130,246,0.4)]"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Right Info */}
          <motion.div 
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <div className="space-y-10">
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <a href="mailto:info@nisaraconsulting.com" className="flex items-center gap-4 text-slate-300 hover:text-blue-400 transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                      <Mail className="w-5 h-5 text-blue-500" />
                    </div>
                    <span className="font-medium text-lg">info@nisaraconsulting.com</span>
                  </a>
                  
                  <div className="flex items-center gap-4 text-slate-300">
                    <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-slate-400" />
                    </div>
                    <span className="font-medium text-lg">Hyderabad, Telangana, India</span>
                  </div>
                </div>
              </div>

              <div className="pt-10 border-t border-border">
                <h3 className="text-lg font-bold text-white mb-4">Or book a call directly</h3>
                <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                  No sales pitch. A 30-minute technical conversation about your infrastructure.
                </p>
                <a href="#" className="inline-flex items-center gap-3 border-2 border-slate-700 hover:border-blue-500 text-white font-semibold px-6 py-4 rounded-xl transition-colors w-full sm:w-auto justify-center">
                  <Calendar className="w-5 h-5 text-blue-400" />
                  Book a 30-min Call
                </a>

                <div className="flex items-center gap-2 text-sm text-slate-500 mt-8">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div> 
                  Usually responds within a few hours
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}