import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Server, ArrowRightLeft, TrendingDown, Shield, Zap, ShieldCheck } from "lucide-react";
import { FaAws } from "react-icons/fa";

export default function AWS() {
  const techs = [
    { label: "EC2", icon: FaAws },
    { label: "S3", icon: FaAws },
    { label: "Lambda", icon: FaAws },
    { label: "RDS", icon: FaAws },
    { label: "EKS", icon: FaAws },
    { label: "CloudFormation", icon: FaAws },
    { label: "CodePipeline", icon: FaAws },
    { label: "CloudWatch", icon: FaAws },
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
            <span className="text-slate-300">AWS Cloud</span>
          </div>

          <motion.h1 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-4xl"
          >
            AWS Cloud Solutions — Built for Scale and Reliability
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-slate-400 max-w-2xl mt-6 leading-relaxed"
          >
            From greenfield account setup to multi-account Control Tower architectures — we design AWS infrastructure that is secure, well-governed, and cost-efficient.
          </motion.p>
        </div>
      </section>

      <section className="py-16 bg-[#0A0E1A]">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="mb-12">
            <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">Capabilities</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">What We Do on AWS</h2>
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
              <div className="w-11 h-11 bg-orange-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-orange-500/20 transition">
                <Server className="w-5 h-5 text-orange-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">AWS Infrastructure Design & Setup</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Account structure, VPC design, IAM baselines, and Control Tower landing zones. We follow the AWS Well-Architected Framework from the first <code className="font-mono text-xs bg-slate-800 text-cyan-400 px-1 rounded">terraform init</code>.
              </p>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-orange-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-orange-500/20 transition">
                <ArrowRightLeft className="w-5 h-5 text-orange-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">AWS Migration Services</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Workload assessment, dependency mapping, and phased migration execution. We use AWS Migration Hub and Application Migration Service for lift-and-shift workloads.
              </p>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-orange-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-orange-500/20 transition">
                <TrendingDown className="w-5 h-5 text-orange-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Cost Optimization & Billing Analysis</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                AWS Cost Explorer, Savings Plans, Spot Instance strategies, and rightsizing recommendations. Average 30–40% cost reduction in the first 6 months.
              </p>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-orange-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-orange-500/20 transition">
                <Shield className="w-5 h-5 text-orange-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">AWS Managed Services</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                24/7 monitoring via CloudWatch and GuardDuty, automated remediation, patch management, and monthly infrastructure reviews.
              </p>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-orange-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-orange-500/20 transition">
                <Zap className="w-5 h-5 text-orange-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Serverless Architecture</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Lambda functions, API Gateway, EventBridge, and Step Functions. We design serverless patterns that are observable, testable, and cost-efficient.
              </p>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-orange-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-orange-500/20 transition">
                <ShieldCheck className="w-5 h-5 text-orange-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Security & IAM Configuration</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                IAM policy hardening, SCPs for AWS Organizations, CloudTrail audit logging, Security Hub, and automated compliance checks.
              </p>
            </motion.div>
          </motion.div>
          
          <div className="mt-16 pt-12 border-t border-border">
            <h3 className="text-white font-semibold mb-6">AWS Stack</h3>
            <div className="flex flex-wrap gap-3">
              {techs.map(t => (
                <div key={t.label} className="flex items-center gap-2 bg-[#0d1224] border border-border rounded-lg px-4 py-2 text-sm text-slate-300">
                  <t.icon className="w-4 h-4 text-orange-400" />
                  {t.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-blue-900/20 to-cyan-900/10 border-t border-blue-500/20">
        <div className="max-w-2xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold text-white mb-4">Building on AWS?</h2>
          <p className="text-slate-400 mb-8">Let's build scalable infrastructure for your workloads.</p>
          <Link href="/contact">
            <span className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-xl transition-all hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] cursor-pointer">
              Discuss Your AWS Strategy <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}