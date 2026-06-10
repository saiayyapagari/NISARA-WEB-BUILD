import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
import {
  SiTerraform,
  SiKubernetes,
  SiDocker,
  SiGithubactions,
  SiJenkins,
  SiGitlab
} from "react-icons/si";
import { FaAws, FaMicrosoft } from "react-icons/fa";

export default function Home() {
  return (
    <div className="bg-[#0A0E1A]">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 pb-20 overflow-hidden">
        {/* Animated dot grid background */}
        <div 
          className="absolute inset-0 opacity-40 pointer-events-none" 
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(59,130,246,0.15) 1px, transparent 0)',
            backgroundSize: '32px 32px'
          }} 
        />
        {/* Blurred glows */}
        <div className="w-[700px] h-[700px] rounded-full filter blur-[100px] absolute pointer-events-none bg-[rgba(59,130,246,0.28)] top-0 right-0 translate-x-1/4 -translate-y-1/4" />
        <div className="w-[600px] h-[600px] rounded-full filter blur-[100px] absolute pointer-events-none bg-[rgba(6,182,212,0.18)] bottom-0 left-0 -translate-x-1/4 translate-y-1/4" />
        <div className="w-[400px] h-[400px] rounded-full filter blur-[100px] absolute pointer-events-none bg-[rgba(139,92,246,0.15)] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan-300 border border-cyan-400/40 bg-cyan-400/10 px-3 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Cloud & DevOps Consulting · Hyderabad, India
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 24 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] text-white"
          >
            Engineering Cloud Infrastructure That <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">Scales With Your Ambition</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 24 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-slate-400 max-w-2xl mx-auto mt-6 leading-relaxed"
          >
            We help technology companies build, deploy, and scale on Azure, AWS, and modern DevOps — so your engineering team can focus on what matters.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 24 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/contact">
              <span className="inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold px-8 py-4 rounded-xl transition-all cursor-pointer shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:shadow-[0_0_50px_rgba(59,130,246,0.6)]">
                Book a Discovery Call
              </span>
            </Link>
            <Link href="#services">
              <span className="inline-flex items-center justify-center border border-slate-700 hover:border-slate-500 text-white font-medium px-8 py-4 rounded-xl transition-all cursor-pointer bg-white/5 backdrop-blur-sm">
                Explore Services
              </span>
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-8 text-sm text-slate-500"
          >
            13 engineers · Azure & AWS certified · Based in Hyderabad
          </motion.div>
        </div>
      </section>

      {/* Tech Stack Marquee */}
      <section className="border-y border-border bg-[#0A0E1A] overflow-hidden py-8">
        <div className="container mx-auto px-6 text-center mb-6">
          <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Technologies we work with</span>
        </div>
        <div className="relative flex overflow-x-hidden">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-16 py-2 px-8">
            {/* First Set */}
            <div className="flex items-center gap-3 text-slate-300 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all cursor-default">
              <FaMicrosoft className="w-8 h-8" /><span className="font-semibold text-lg">Azure</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all cursor-default">
              <FaAws className="w-8 h-8" /><span className="font-semibold text-lg">AWS</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all cursor-default">
              <SiKubernetes className="w-8 h-8" /><span className="font-semibold text-lg">Kubernetes</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all cursor-default">
              <SiTerraform className="w-8 h-8" /><span className="font-semibold text-lg">Terraform</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all cursor-default">
              <SiDocker className="w-8 h-8" /><span className="font-semibold text-lg">Docker</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all cursor-default">
              <SiGithubactions className="w-8 h-8" /><span className="font-semibold text-lg">GitHub Actions</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all cursor-default">
              <SiJenkins className="w-8 h-8" /><span className="font-semibold text-lg">Jenkins</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all cursor-default">
              <SiGitlab className="w-8 h-8" /><span className="font-semibold text-lg">GitLab</span>
            </div>
            {/* Duplicate for seamless loop */}
            <div className="flex items-center gap-3 text-slate-300 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all cursor-default">
              <FaMicrosoft className="w-8 h-8" /><span className="font-semibold text-lg">Azure</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all cursor-default">
              <FaAws className="w-8 h-8" /><span className="font-semibold text-lg">AWS</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all cursor-default">
              <SiKubernetes className="w-8 h-8" /><span className="font-semibold text-lg">Kubernetes</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all cursor-default">
              <SiTerraform className="w-8 h-8" /><span className="font-semibold text-lg">Terraform</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all cursor-default">
              <SiDocker className="w-8 h-8" /><span className="font-semibold text-lg">Docker</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all cursor-default">
              <SiGithubactions className="w-8 h-8" /><span className="font-semibold text-lg">GitHub Actions</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all cursor-default">
              <SiJenkins className="w-8 h-8" /><span className="font-semibold text-lg">Jenkins</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all cursor-default">
              <SiGitlab className="w-8 h-8" /><span className="font-semibold text-lg">GitLab</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-[#0A0E1A]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">What We Build</h2>
            <div className="h-0.5 w-12 bg-blue-500 mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Card 1 — Azure: blue */}
            <Link href="/services/azure">
              <div className="group relative bg-[#0d1224] border border-blue-500/20 rounded-2xl p-7 hover:border-blue-400/60 transition-all duration-300 hover:shadow-[0_0_50px_rgba(59,130,246,0.15)] cursor-pointer h-full flex flex-col">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl" />
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500/15 ring-1 ring-blue-500/30 rounded-xl flex items-center justify-center">
                      <FaMicrosoft className="w-5 h-5 text-blue-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">Azure Cloud Services</h3>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-slate-400 leading-relaxed flex-1">
                  Cloud migration, Landing Zones, Cost Optimization, Managed Services. We design Azure environments that are compliant, cost-controlled, and production-ready.
                </p>
              </div>
            </Link>

            {/* Card 2 — AWS: amber/orange */}
            <Link href="/services/aws">
              <div className="group relative bg-[#0d1224] border border-amber-500/20 rounded-2xl p-7 hover:border-amber-400/60 transition-all duration-300 hover:shadow-[0_0_50px_rgba(245,158,11,0.12)] cursor-pointer h-full flex flex-col">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl" />
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-400/10 ring-1 ring-amber-400/30 rounded-xl flex items-center justify-center">
                      <FaAws className="w-6 h-6 text-amber-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">AWS Cloud Services</h3>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-slate-400 leading-relaxed flex-1">
                  Infrastructure design, Migration, Optimization, Managed AWS. From greenfield accounts to complex multi-account architectures with Control Tower.
                </p>
              </div>
            </Link>

            {/* Card 3 — DevOps: violet */}
            <Link href="/services/devops">
              <div className="group relative bg-[#0d1224] border border-violet-500/20 rounded-2xl p-7 hover:border-violet-400/60 transition-all duration-300 hover:shadow-[0_0_50px_rgba(139,92,246,0.15)] cursor-pointer h-full flex flex-col">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl" />
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-violet-500/15 ring-1 ring-violet-500/30 rounded-xl flex items-center justify-center">
                      <SiTerraform className="w-5 h-5 text-violet-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">DevOps Engineering</h3>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-violet-400 group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-slate-400 leading-relaxed flex-1">
                  CI/CD pipelines, Infrastructure as Code, Container orchestration, Monitoring. <code className="font-mono text-xs bg-slate-800 text-cyan-400 px-1.5 py-0.5 rounded mx-1">terraform apply</code> is the start — we build the modules, the pipelines, and the runbooks.
                </p>
              </div>
            </Link>

            {/* Card 4 — CI/CD: emerald */}
            <Link href="/services/cicd">
              <div className="group relative bg-[#0d1224] border border-emerald-500/20 rounded-2xl p-7 hover:border-emerald-400/60 transition-all duration-300 hover:shadow-[0_0_50px_rgba(16,185,129,0.12)] cursor-pointer h-full flex flex-col">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl" />
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-500/15 ring-1 ring-emerald-500/30 rounded-xl flex items-center justify-center">
                      <SiGithubactions className="w-5 h-5 text-emerald-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">CI/CD & Automation</h3>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-slate-400 leading-relaxed flex-1">
                  Pipeline design, GitHub Actions, Azure DevOps, Automated testing, Release management. Every commit moves safely toward production.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Nisara Section */}
      <section className="py-24 bg-[#0A0E1A]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Why Nisara</h2>
            <div className="h-0.5 w-12 bg-blue-500 mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            <div className="bg-[#0d1224] border border-blue-500/20 rounded-xl p-6 hover:border-blue-400/40 transition-colors">
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">13+</div>
              <p className="text-slate-400 text-sm">Certified cloud and DevOps engineers across Azure and AWS</p>
            </div>
            <div className="bg-[#0d1224] border border-violet-500/20 rounded-xl p-6 hover:border-violet-400/40 transition-colors">
              <div className="text-4xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent mb-2">Azure & AWS</div>
              <p className="text-slate-400 text-sm">Multi-cloud expertise across both major platforms</p>
            </div>
            <div className="bg-[#0d1224] border border-emerald-500/20 rounded-xl p-6 hover:border-emerald-400/40 transition-colors">
              <div className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-2">24/7</div>
              <p className="text-slate-400 text-sm">Support for managed services clients, including on-call coverage</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-slate-300 leading-relaxed">
                Nisara was built by engineers who got tired of bloated consulting projects. We are a team of 13 specialists — no account managers, no bench-warmers. Every engineer who works on your project has production experience with the tools they're using.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-cyan-400 shrink-0 mt-0.5" />
                <span className="text-slate-300">Fixed-scope engagements with clear deliverables</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-violet-400 shrink-0 mt-0.5" />
                <span className="text-slate-300">Weekly progress updates and transparent billing</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-slate-300">Documentation and knowledge transfer included in every project</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/40 via-violet-900/30 to-cyan-900/30 border-y border-blue-500/25" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="w-[500px] h-[300px] rounded-full filter blur-[80px] absolute bg-blue-500/20 -top-20 left-1/4" />
          <div className="w-[400px] h-[300px] rounded-full filter blur-[80px] absolute bg-violet-500/15 bottom-0 right-1/4" />
        </div>
        <div className="container mx-auto px-6 text-center max-w-3xl relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">Let's Talk About Your Infrastructure</h2>
          <p className="text-lg text-slate-300 mb-10">
            Book a 30-minute call. We'll review your current setup and tell you exactly what we'd do.
          </p>
          <Link href="/contact">
            <span className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold px-10 py-4 rounded-xl transition-all shadow-[0_0_40px_rgba(59,130,246,0.4)] hover:shadow-[0_0_60px_rgba(59,130,246,0.6)] cursor-pointer text-lg">
              Schedule a Call <ArrowRight className="w-5 h-5" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}