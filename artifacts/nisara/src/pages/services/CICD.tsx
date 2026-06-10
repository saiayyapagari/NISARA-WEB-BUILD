import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, GitBranch, CheckSquare } from "lucide-react";
import { SiGithubactions, SiJenkins, SiArgo, SiGitlab } from "react-icons/si";
import { FaMicrosoft, FaAws } from "react-icons/fa";

export default function CICD() {
  const techs = [
    { label: "GitHub Actions", icon: SiGithubactions },
    { label: "Azure DevOps", icon: FaMicrosoft },
    { label: "Jenkins", icon: SiJenkins },
    { label: "ArgoCD", icon: SiArgo },
    { label: "GitLab CI", icon: SiGitlab },
    { label: "FluxCD" },
    { label: "CodePipeline" },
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
            <span className="text-slate-300">CI/CD & Automation</span>
          </div>

          <motion.h1 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-4xl"
          >
            Automated Pipelines — From Code Commit to Production in Minutes
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-slate-400 max-w-2xl mt-6 leading-relaxed"
          >
            We design and implement CI/CD pipelines that are fast, observable, and safe. Blue-green deployments, canary releases, automated rollbacks.
          </motion.p>
        </div>
      </section>

      <section className="py-16 bg-[#0A0E1A]">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="mb-12">
            <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">Capabilities</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Deployment Strategies</h2>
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
                <GitBranch className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">CI/CD Pipeline Design & Setup</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                End-to-end pipeline architecture: build, test, scan, publish, deploy. Designed for your branching strategy and release cadence.
              </p>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition">
                <SiGithubactions className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">GitHub Actions Workflows</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Reusable workflows, composite actions, self-hosted runners on Kubernetes. We've built pipelines that go from <code className="font-mono text-xs bg-slate-800 text-cyan-400 px-1 rounded">git push</code> to production in under 4 minutes.
              </p>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition">
                <FaMicrosoft className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Azure DevOps Pipelines</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                YAML pipelines, environment approvals, deployment groups, and artifact management in Azure DevOps. Full integration with Azure Container Registry and AKS.
              </p>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition">
                <FaAws className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">AWS CodePipeline & CodeBuild</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                <code className="font-mono text-xs bg-slate-800 text-cyan-400 px-1 rounded">buildspec.yml</code> configuration, CodeBuild environments, CodeDeploy blue-green deployments, and EventBridge triggers for cross-account pipeline promotion.
              </p>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition">
                <CheckSquare className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Automated Testing Integration</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Unit, integration, and end-to-end test stages in every pipeline. Parallelized test execution, test result publishing, and flaky test detection.
              </p>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="group bg-[#0d1224] border border-border rounded-2xl p-7 hover:border-blue-500/30 transition-all">
              <div className="w-11 h-11 bg-blue-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition">
                <SiArgo className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Release Management & GitOps</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                ArgoCD and FluxCD for GitOps-style deployments. Git as the source of truth — no manual <code className="font-mono text-xs bg-slate-800 text-cyan-400 px-1 rounded">kubectl apply</code> in production.
              </p>
            </motion.div>
          </motion.div>
          
          <div className="mt-16 pt-12 border-t border-border">
            <h3 className="text-white font-semibold mb-6">CI/CD Tooling</h3>
            <div className="flex flex-wrap gap-3">
              {techs.map(t => (
                <div key={t.label} className="flex items-center gap-2 bg-[#0d1224] border border-border rounded-lg px-4 py-2 text-sm text-slate-300">
                  {t.icon && <t.icon className="w-4 h-4 text-blue-400" />}
                  {t.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-blue-900/20 to-cyan-900/10 border-t border-blue-500/20">
        <div className="max-w-2xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold text-white mb-4">Tired of manual deployments?</h2>
          <p className="text-slate-400 mb-8">Let's automate your pipeline so you can deploy with confidence.</p>
          <Link href="/contact">
            <span className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-xl transition-all hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] cursor-pointer">
              Automate My Deployments <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}