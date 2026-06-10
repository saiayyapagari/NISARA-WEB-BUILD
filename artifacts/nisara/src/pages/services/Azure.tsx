import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, ClipboardList, ArrowRightLeft, Layers, TrendingDown, Shield, ShieldCheck } from "lucide-react";
import { FaMicrosoft } from "react-icons/fa";

export default function Azure() {
  const techs = [
    { label: "App Service", icon: FaMicrosoft },
    { label: "AKS", icon: FaMicrosoft },
    { label: "Azure Functions", icon: FaMicrosoft },
    { label: "SQL Database", icon: FaMicrosoft },
    { label: "Cosmos DB", icon: FaMicrosoft },
    { label: "Blob Storage", icon: FaMicrosoft },
    { label: "Azure DevOps", icon: FaMicrosoft },
    { label: "Azure Monitor", icon: FaMicrosoft },
  ];

  return (
    <div className="bg-[#0A0E1A] min-h-screen">
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-40 pointer-events-none" 
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(59,130,246,0.15) 1px, transparent 0)',
            backgroundSize: '32px 32px'
          }} 
        />
        <div className="container mx-auto px-6 max-w-5xl relative z-10">
          <div className="text-sm text-slate-500 mb-8 font-medium">
            <Link href="/"><span className="hover:text-slate-300 transition-colors cursor-pointer">Home</span></Link>
            <span className="mx-2">→</span>
            <span className="text-slate-400">Services</span>
            <span className="mx-2">→</span>
            <span className="text-slate-300">Azure Cloud</span>
          </div>

          <motion.h1 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-4xl"
          >
            Azure Cloud Expertise — From Migration to Managed Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-slate-400 max-w-2xl mt-6 leading-relaxed"
          >
            Landing zones, governance, migration playbooks, and 24/7 managed operations. We build Azure environments that comply, scale, and cost what they should.
          </motion.p>
        </div>
      </section>

      <section className="py-16 bg-[#0A0E1A]">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="mb-12">
            <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">Capabilities</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">What We Do on Azure</h2>
            <div className="h-0.5 w-10 bg-blue-500 mt-4" />
          </div>

          <motion.div 
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition">
                <ClipboardList className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Cloud Readiness Assessment</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                A structured audit of your existing workloads, dependencies, and compliance posture. Deliverable: a prioritized migration roadmap.
              </p>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition">
                <ArrowRightLeft className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Azure Migration</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Lift-and-shift, re-platform, or re-architect — we sequence migrations to minimize downtime and risk. We handle <code className="font-mono text-xs bg-slate-800 text-cyan-400 px-1 rounded">az migration</code> tooling end to end.
              </p>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition">
                <Layers className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Azure Landing Zone Setup</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Hub-spoke network topology, management group hierarchy, Azure Policy baselines, and RBAC structure built to the Cloud Adoption Framework.
              </p>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition">
                <TrendingDown className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Cost Optimization & FinOps</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Azure Cost Management + Budgets, right-sizing recommendations, Reserved Instance analysis, and monthly cost reports your finance team understands.
              </p>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition">
                <Shield className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Azure Managed Services (24/7)</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Proactive monitoring with Azure Monitor and Defender for Cloud, incident response, patch management, and monthly health reviews.
              </p>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition">
                <ShieldCheck className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Security & Compliance</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Defender for Cloud, Sentinel SIEM, policy-as-code with Bicep, and compliance reporting for ISO 27001, SOC 2, and PCI-DSS workloads.
              </p>
            </motion.div>
          </motion.div>
          
          <div className="mt-16 pt-12 border-t border-border">
            <h3 className="text-white font-semibold mb-6">Azure Stack</h3>
            <div className="flex flex-wrap gap-3">
              {techs.map(t => (
                <div key={t.label} className="flex items-center gap-2 bg-[#0d1224] border border-border rounded-lg px-4 py-2 text-sm text-slate-300">
                  <t.icon className="w-4 h-4 text-blue-500" />
                  {t.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-blue-900/20 to-cyan-900/10 border-t border-blue-500/20">
        <div className="max-w-2xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to move to Azure?</h2>
          <p className="text-slate-400 mb-8">Let's discuss your migration strategy and build a solid foundation.</p>
          <Link href="/contact">
            <span className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-xl transition-all hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] cursor-pointer">
              Discuss Your Azure Strategy <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}