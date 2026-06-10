import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CaseStudies() {
  return (
    <div className="bg-[#0A0E1A] min-h-screen">
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight mb-6">Work</h1>
            <p className="text-xl text-slate-400 max-w-3xl leading-relaxed">
              A selection of proof-of-concept projects and client engagements. These represent real architectures designed and implemented by the Nisara team.
            </p>
            <div className="mt-6">
              <span className="inline-block text-xs text-slate-500 border border-slate-700 px-3 py-1.5 rounded bg-slate-900/30 font-medium">
                Some projects are marked POC — proof of concept implementations.
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-12 pb-24">
        <div className="container mx-auto px-6 max-w-5xl space-y-12">
          
          {/* Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="bg-[#0d1224] border border-border rounded-2xl p-8 md:p-10 overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
              <div className="w-32 h-32 rounded-full border-[20px] border-blue-500" />
            </div>
            
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full">
                Fintech · Azure · POC
              </span>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">Automated CI/CD Pipeline for Fintech App on Azure</h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-3">Challenge</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  A fintech startup needed to move from manual FTP deployments to a fully automated pipeline with compliance controls — zero-downtime releases, audit trails, and approval gates.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-3">Solution</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Designed a GitHub Actions pipeline deploying to AKS via Helm. Blue-green deployments with automated smoke tests and Slack notifications. Terraform manages all Azure infrastructure.
                </p>
              </div>
            </div>

            <div className="border-t border-border pt-6 flex flex-col md:flex-row gap-6 justify-between md:items-center">
              <div>
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Tech Stack</h3>
                <p className="text-sm text-slate-300 font-medium">GitHub Actions, AKS, Terraform, Helm, Azure Container Registry</p>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-blue-400 font-medium bg-blue-900/10 p-4 rounded-xl border border-blue-900/30">
                <span>Deploy time: 45m → 4m</span>
                <span className="text-slate-600">|</span>
                <span>Release: Monthly → Daily</span>
                <span className="text-slate-600">|</span>
                <span>Zero failed deployments</span>
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="bg-[#0d1224] border border-border rounded-2xl p-8 md:p-10 overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
              <div className="w-32 h-32 rounded-lg border-[20px] border-cyan-500 rotate-12" />
            </div>
            
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full">
                Data Engineering · Azure · POC
              </span>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">Data Lake Architecture on Azure Synapse + Databricks</h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-3">Challenge</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  A retail analytics company had data siloed across 6 systems with no unified reporting layer. Finance ran reports in Excel. Business decisions lagged 2 weeks behind real data.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-3">Solution</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Designed a medallion architecture (Bronze/Silver/Gold) on Azure Data Lake Gen2 with Azure Synapse for orchestration and Databricks for transformation. Power BI connected to the Gold layer.
                </p>
              </div>
            </div>

            <div className="border-t border-border pt-6 flex flex-col md:flex-row gap-6 justify-between md:items-center">
              <div>
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Tech Stack</h3>
                <p className="text-sm text-slate-300 font-medium">Azure Synapse, Databricks, Data Lake Gen2, Power BI, Azure Data Factory</p>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-cyan-400 font-medium bg-cyan-900/10 p-4 rounded-xl border border-cyan-900/30">
                <span>Reports: 2 weeks → Real-time</span>
                <span className="text-slate-600">|</span>
                <span>Sources unified: 6</span>
                <span className="text-slate-600">|</span>
                <span>Cost: 40% under budget</span>
              </div>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="bg-[#0d1224] border border-border rounded-2xl p-8 md:p-10 overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
              <div className="w-32 h-32 border-[20px] border-purple-500 rotate-45" />
            </div>
            
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full">
                Multi-cloud · Azure + AWS · POC
              </span>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">Multi-cloud Infrastructure with Terraform</h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-3">Challenge</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  A SaaS company was running on Azure but needed disaster recovery on AWS. No infrastructure-as-code. Every environment was snowflaked — impossible to reproduce.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-300 uppercase tracking-widest mb-3">Solution</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Wrote a Terraform monorepo with environment-specific workspaces, a shared module library, and remote state in Azure Blob Storage. AWS landing zone provisioned with Control Tower. Both clouds under one `plan`/`apply` workflow.
                </p>
              </div>
            </div>

            <div className="border-t border-border pt-6 flex flex-col md:flex-row gap-6 justify-between md:items-center">
              <div>
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Tech Stack</h3>
                <p className="text-sm text-slate-300 font-medium">Terraform, Azure, AWS, Control Tower, GitHub Actions, Atlantis</p>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-purple-400 font-medium bg-purple-900/10 p-4 rounded-xl border border-purple-900/30">
                <span>IaC coverage: 0% → 100%</span>
                <span className="text-slate-600">|</span>
                <span>DR provisioning: 12 mins</span>
                <span className="text-slate-600">|</span>
                <span>Environments identical</span>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Metrics Band */}
      <section className="bg-[#060810] border-y border-border py-12">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-sm font-semibold text-slate-400 uppercase tracking-wider text-center">
            <span>40% avg cost reduction</span>
            <span className="hidden md:inline text-slate-700">•</span>
            <span>3× faster deployments</span>
            <span className="hidden md:inline text-slate-700">•</span>
            <span>100% IaC coverage in delivered projects</span>
            <span className="hidden md:inline text-slate-700">•</span>
            <span>99.9% uptime targets</span>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-blue-900/20 to-cyan-900/10 border-t border-blue-500/20 mt-16">
        <div className="max-w-2xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to upgrade your infrastructure?</h2>
          <p className="text-slate-400 mb-8">Let's discuss how we can help your team scale securely.</p>
          <Link href="/contact">
            <span className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-xl transition-all hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] cursor-pointer">
              Start a Project <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}