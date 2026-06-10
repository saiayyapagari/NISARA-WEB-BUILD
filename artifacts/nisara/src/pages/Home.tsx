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
        <div className="w-[600px] h-[600px] rounded-full filter blur-[120px] absolute pointer-events-none bg-[rgba(59,130,246,0.12)] top-0 right-0 translate-x-1/4 -translate-y-1/4" />
        <div className="w-[600px] h-[600px] rounded-full filter blur-[120px] absolute pointer-events-none bg-[rgba(6,182,212,0.08)] bottom-0 left-0 -translate-x-1/4 translate-y-1/4" />

        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-400 border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 rounded-full mb-6">
              Cloud & DevOps Consulting · Hyderabad, India
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 24 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] text-white"
          >
            Engineering Cloud Infrastructure That <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Scales With Your Ambition</span>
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
              <span className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-500 text-white font-medium px-8 py-4 rounded-xl transition-all cursor-pointer">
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
            {/* Card 1 */}
            <Link href="/services/azure">
              <div className="group relative bg-[#0d1224] border border-[rgba(59,130,246,0.12)] rounded-2xl p-7 hover:border-blue-500/40 transition-all duration-300 hover:shadow-[0_0_40px_rgba(59,130,246,0.08)] cursor-pointer h-full flex flex-col">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center">
                      <FaMicrosoft className="w-5 h-5 text-blue-500" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">Azure Cloud Services</h3>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-slate-400 leading-relaxed flex-1">
                  Cloud migration, Landing Zones, Cost Optimization, Managed Services. We design Azure environments that are compliant, cost-controlled, and production-ready.
                </p>
              </div>
            </Link>

            {/* Card 2 */}
            <Link href="/services/aws">
              <div className="group relative bg-[#0d1224] border border-[rgba(59,130,246,0.12)] rounded-2xl p-7 hover:border-blue-500/40 transition-all duration-300 hover:shadow-[0_0_40px_rgba(59,130,246,0.08)] cursor-pointer h-full flex flex-col">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-400/10 rounded-xl flex items-center justify-center">
                      <FaAws className="w-6 h-6 text-orange-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">AWS Cloud Services</h3>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-slate-400 leading-relaxed flex-1">
                  Infrastructure design, Migration, Optimization, Managed AWS. From greenfield accounts to complex multi-account architectures with Control Tower.
                </p>
              </div>
            </Link>

            {/* Card 3 */}
            <Link href="/services/devops">
              <div className="group relative bg-[#0d1224] border border-[rgba(59,130,246,0.12)] rounded-2xl p-7 hover:border-blue-500/40 transition-all duration-300 hover:shadow-[0_0_40px_rgba(59,130,246,0.08)] cursor-pointer h-full flex flex-col">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center">
                      <SiTerraform className="w-5 h-5 text-purple-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">DevOps Engineering</h3>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-slate-400 leading-relaxed flex-1">
                  CI/CD pipelines, Infrastructure as Code, Container orchestration, Monitoring. <code className="font-mono text-xs bg-slate-800 text-cyan-400 px-1.5 py-0.5 rounded mx-1">terraform apply</code> is the start — we build the modules, the pipelines, and the runbooks.
                </p>
              </div>
            </Link>

            {/* Card 4 */}
            <Link href="/services/cicd">
              <div className="group relative bg-[#0d1224] border border-[rgba(59,130,246,0.12)] rounded-2xl p-7 hover:border-blue-500/40 transition-all duration-300 hover:shadow-[0_0_40px_rgba(59,130,246,0.08)] cursor-pointer h-full flex flex-col">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-500/10 rounded-xl flex items-center justify-center">
                      <SiGithubactions className="w-5 h-5 text-slate-300" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">CI/CD & Automation</h3>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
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
            <div className="bg-[#0d1224] border border-border rounded-xl p-6">
              <div className="text-4xl font-bold text-white mb-2">13+</div>
              <p className="text-slate-400 text-sm">Certified cloud and DevOps engineers across Azure and AWS</p>
            </div>
            <div className="bg-[#0d1224] border border-border rounded-xl p-6">
              <div className="text-4xl font-bold text-white mb-2">Azure & AWS</div>
              <p className="text-slate-400 text-sm">Multi-cloud expertise across both major platforms</p>
            </div>
            <div className="bg-[#0d1224] border border-border rounded-xl p-6">
              <div className="text-4xl font-bold text-white mb-2">24/7</div>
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
                <CheckCircle className="w-6 h-6 text-blue-500 shrink-0 mt-0.5" />
                <span className="text-slate-300">Fixed-scope engagements with clear deliverables</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-blue-500 shrink-0 mt-0.5" />
                <span className="text-slate-300">Weekly progress updates and transparent billing</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-blue-500 shrink-0 mt-0.5" />
                <span className="text-slate-300">Documentation and knowledge transfer included in every project</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-blue-900/30 to-cyan-900/20 border-y border-blue-500/20 py-24">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">Let's Talk About Your Infrastructure</h2>
          <p className="text-lg text-slate-400 mb-10">
            Book a 30-minute call. We'll review your current setup and tell you exactly what we'd do.
          </p>
          <Link href="/contact">
            <span className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-500 text-white font-semibold px-10 py-4 rounded-xl transition-all hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] cursor-pointer text-lg">
              Schedule a Call
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}