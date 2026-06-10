import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, ClipboardList, Code2, Layers, Activity, ShieldCheck, RefreshCw } from "lucide-react";
import { SiTerraform, SiKubernetes, SiDocker, SiHelm, SiPrometheus, SiGrafana } from "react-icons/si";

export default function DevOps() {
  const techs = [
    { label: "Terraform", icon: SiTerraform },
    { label: "Kubernetes", icon: SiKubernetes },
    { label: "Docker", icon: SiDocker },
    { label: "Helm", icon: SiHelm },
    { label: "Prometheus", icon: SiPrometheus },
    { label: "Grafana", icon: SiGrafana },
    { label: "SonarQube" },
    { label: "Trivy" },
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
            <span className="text-slate-300">DevOps</span>
          </div>

          <motion.h1 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-4xl"
          >
            DevOps That Actually Ships — Faster, Safer, Every Time
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-slate-400 max-w-2xl mt-6 leading-relaxed"
          >
            Infrastructure as Code, container platforms, observability stacks, and SRE practices. We build the platform your engineers run their workloads on.
          </motion.p>
        </div>
      </section>

      <section className="py-16 bg-[#0A0E1A]">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="mb-12">
            <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">Capabilities</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Platform Engineering Services</h2>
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
              <h3 className="text-lg font-semibold text-white mb-3">DevOps Assessment & Roadmap</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                A structured review of your current pipelines, environments, and deployment process. Deliverable: a prioritized improvement roadmap with effort estimates.
              </p>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition">
                <Code2 className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Infrastructure as Code</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                <code className="font-mono text-xs bg-slate-800 text-cyan-400 px-1 rounded">terraform apply</code> and <code className="font-mono text-xs bg-slate-800 text-cyan-400 px-1 rounded">bicep deploy</code> are how we provision everything — no click-ops. Reusable modules, remote state, and drift detection built in.
              </p>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition">
                <Layers className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Container Orchestration</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Docker image hardening, Kubernetes cluster setup (EKS or AKS), Helm chart development, and namespace-level RBAC policies.
              </p>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition">
                <Activity className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Monitoring & Observability</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Prometheus + Grafana dashboards, alerting rules, log aggregation, distributed tracing, and on-call runbooks. You'll know about incidents before your users do.
              </p>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition">
                <ShieldCheck className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">DevSecOps Implementation</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                SAST/DAST scanning with SonarQube and Trivy in your pipelines, secret scanning, container image signing, and supply-chain security practices.
              </p>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition">
                <RefreshCw className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Managed DevOps Retainer</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Monthly retainer for ongoing platform engineering — sprint participation, incident response, platform upgrades, and continuous improvement.
              </p>
            </motion.div>
          </motion.div>
          
          <div className="mt-16 pt-12 border-t border-border">
            <h3 className="text-white font-semibold mb-6">Tools We Master</h3>
            <div className="flex flex-wrap gap-3">
              {techs.map(t => (
                <div key={t.label} className="flex items-center gap-2 bg-[#0d1224] border border-border rounded-lg px-4 py-2 text-sm text-slate-300">
                  {t.icon && <t.icon className="w-4 h-4 text-purple-400" />}
                  {t.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-blue-900/20 to-cyan-900/10 border-t border-blue-500/20">
        <div className="max-w-2xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold text-white mb-4">Want to improve your DevOps?</h2>
          <p className="text-slate-400 mb-8">We can audit your pipelines and show you exactly where to improve.</p>
          <Link href="/contact">
            <span className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-xl transition-all hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] cursor-pointer">
              Audit My DevOps Pipeline <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}