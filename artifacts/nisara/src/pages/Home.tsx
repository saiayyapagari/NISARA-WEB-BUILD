import { useState, useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { 
  SiKubernetes, 
  SiTerraform, 
  SiDocker, 
  SiGithubactions, 
  SiGitlab 
} from "react-icons/si";
import { FaAws, FaMicrosoft } from "react-icons/fa";
import { Users, BadgeCheck, ShieldCheck, Receipt, Target, Mail, MapPin } from "lucide-react";
import { Link } from "wouter";

const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const STAGGER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

function Counter({ from, to, suffix = "" }: { from: number; to: number; suffix?: string }) {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (v) => Math.round(v) + suffix);

  useEffect(() => {
    const controls = animate(count, to, { duration: 2, ease: "easeOut" });
    return controls.stop;
  }, [count, to]);

  return <motion.span>{rounded}</motion.span>;
}

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      {/* 1. Header / Nav */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-background/80 backdrop-blur-md border-b border-white/[0.06] py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_rgba(6,182,212,0.8)]"></span>
            <span className="bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">Nisara</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <button onClick={() => scrollTo('services')} className="hover:text-white transition-colors">Services</button>
            <button onClick={() => scrollTo('approach')} className="hover:text-white transition-colors">Approach</button>
            <button onClick={() => scrollTo('why-nisara')} className="hover:text-white transition-colors">Why Nisara</button>
            <button onClick={() => scrollTo('industries')} className="hover:text-white transition-colors">Industries</button>
          </nav>

          <button onClick={() => scrollTo('contact')} className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-white/5 border border-white/10 hover:bg-white/10 rounded-md transition-colors backdrop-blur-sm">
            Get in touch
          </button>
        </div>
      </header>

      <main>
        {/* 2. Hero */}
        <section className="relative min-h-screen pt-40 pb-20 flex items-center overflow-hidden">
          {/* Animated Background */}
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-[rgba(6,182,212,0.15)] blur-[120px] pointer-events-none"></div>
          <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-[rgba(139,92,246,0.1)] blur-[120px] pointer-events-none"></div>
          
          <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
          
          <div className="container mx-auto px-6 max-w-7xl relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={STAGGER}
              className="max-w-2xl"
            >
              <motion.div variants={FADE_UP} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] backdrop-blur-sm mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"></span>
                <span className="text-sm font-medium text-slate-300">Cloud & DevOps Consulting</span>
              </motion.div>

              <motion.h1 variants={FADE_UP} className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1] mb-6">
                Infrastructure that runs.<br/>
                <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">Engineers who've built it before.</span>
              </motion.h1>
              <motion.p variants={FADE_UP} className="text-lg md:text-xl text-slate-400 mb-10 leading-relaxed max-w-xl">
                Reliable, secure, and cost-efficient cloud architecture on Azure and AWS — delivered by senior platform engineers, without the overhead of an in-house team.
              </motion.p>
              
              <motion.div variants={FADE_UP} className="flex flex-wrap items-center gap-4">
                <button onClick={() => scrollTo('contact')} className="px-8 py-4 text-base font-medium text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] rounded-md transition-all">
                  Book a free consultation
                </button>
                <button onClick={() => scrollTo('services')} className="px-8 py-4 text-base font-medium text-white bg-white/5 border border-white/10 hover:bg-white/10 backdrop-blur-sm rounded-md transition-colors">
                  See our services
                </button>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden md:block"
            >
              {/* Abstract code/topology SVG with glow effects */}
              <svg viewBox="0 0 400 400" className="w-full h-auto text-white/10 stroke-current">
                <defs>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                  <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.5"/>
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.5"/>
                  </linearGradient>
                </defs>

                <path d="M50 200 L150 100 L250 100 L350 200" fill="none" stroke="url(#lineGrad)" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M50 200 L150 300 L250 300 L350 200" fill="none" stroke="url(#lineGrad)" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M150 100 L150 300" fill="none" stroke="url(#lineGrad)" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M250 100 L250 300" fill="none" stroke="url(#lineGrad)" strokeWidth="2" strokeDasharray="4 4" />
                
                <rect x="30" y="180" width="40" height="40" rx="8" className="fill-white/5 stroke-white/20 backdrop-blur-md" strokeWidth="2" />
                <rect x="130" y="80" width="40" height="40" rx="8" className="fill-white/5 stroke-white/20 backdrop-blur-md" strokeWidth="2" />
                <rect x="130" y="280" width="40" height="40" rx="8" className="fill-white/5 stroke-white/20 backdrop-blur-md" strokeWidth="2" />
                <rect x="230" y="80" width="40" height="40" rx="8" className="fill-white/5 stroke-white/20 backdrop-blur-md" strokeWidth="2" />
                <rect x="230" y="280" width="40" height="40" rx="8" className="fill-white/5 stroke-white/20 backdrop-blur-md" strokeWidth="2" />
                <rect x="330" y="180" width="40" height="40" rx="8" className="fill-cyan-500/20 stroke-cyan-400" strokeWidth="2" filter="url(#glow)" />
                
                <circle cx="250" cy="100" r="4" className="fill-cyan-400" filter="url(#glow)" />
                <circle cx="350" cy="200" r="4" className="fill-cyan-400" filter="url(#glow)" />
              </svg>
            </motion.div>
          </div>
        </section>

        {/* 3. Trust strip */}
        <section className="border-y border-white/[0.06] bg-white/[0.02] py-8 overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10"></div>
          
          <div className="container mx-auto px-6 max-w-7xl flex items-center">
            <span className="text-xs font-semibold tracking-widest text-slate-500 uppercase mr-12 shrink-0 z-20">Trusted stack:</span>
            
            <div className="flex-1 overflow-hidden">
              <div className="flex items-center gap-16 animate-marquee whitespace-nowrap">
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="flex items-center gap-16 shrink-0">
                    <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity"><FaMicrosoft className="w-8 h-8 text-[#00a4ef]" /><span className="font-semibold text-lg tracking-tight text-white">Azure</span></div>
                    <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity"><FaAws className="w-8 h-8 text-[#ff9900]" /><span className="font-semibold text-lg tracking-tight text-white">AWS</span></div>
                    <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity"><SiKubernetes className="w-8 h-8 text-[#326ce5]" /><span className="font-semibold text-lg tracking-tight text-white">Kubernetes</span></div>
                    <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity"><SiTerraform className="w-8 h-8 text-[#844FBA]" /><span className="font-semibold text-lg tracking-tight text-white">Terraform</span></div>
                    <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity"><SiDocker className="w-8 h-8 text-[#2496ed]" /><span className="font-semibold text-lg tracking-tight text-white">Docker</span></div>
                    <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity"><SiGithubactions className="w-8 h-8 text-[#2088FF]" /><span className="font-semibold text-lg tracking-tight text-white">GitHub</span></div>
                    <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity"><SiGitlab className="w-8 h-8 text-[#FCA121]" /><span className="font-semibold text-lg tracking-tight text-white">GitLab</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Services */}
        <section id="services" className="py-24 md:py-32 relative">
          <div className="container mx-auto px-6 max-w-7xl">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={FADE_UP}
              className="max-w-2xl mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">Core Services</h2>
              <p className="text-slate-400 text-lg">We focus on what we know best. No vanity metrics, no consulting fluff. Just solid engineering that scales.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              {/* Azure */}
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={FADE_UP}
                className="group bg-white/[0.03] backdrop-blur-md border border-white/[0.08] p-8 rounded-xl hover:border-cyan-400/40 hover:shadow-[0_0_40px_rgba(6,182,212,0.08)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 ring-1 ring-cyan-500/30 rounded-lg flex items-center justify-center mb-6">
                  <FaMicrosoft className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-cyan-200 transition-all">Azure Cloud</h3>
                <div className="space-y-4 text-sm relative z-10">
                  <div>
                    <span className="text-slate-200 font-medium block mb-1">Problem</span>
                    <span className="text-slate-400">Cloud migrations and landing zones done wrong create security gaps, runaway costs, and rework.</span>
                  </div>
                  <div>
                    <span className="text-slate-200 font-medium block mb-1">Deliverables</span>
                    <span className="text-slate-400">Landing zone design, subscription governance, Azure Policy baselines, cost dashboards, migration playbooks.</span>
                  </div>
                  <div>
                    <span className="text-slate-200 font-medium block mb-1">Tools</span>
                    <span className="text-slate-400">Azure Resource Manager, Bicep, Azure Policy, Cost Management, Defender for Cloud.</span>
                  </div>
                  <div className="pt-4 mt-4 border-l-2 border-cyan-400 pl-4 bg-gradient-to-r from-cyan-500/10 to-transparent p-2 rounded-r-md">
                    <span className="text-cyan-400 font-medium block mb-1">Outcome</span>
                    <span className="text-white">Predictable Azure spend, compliant architecture, faster time to production.</span>
                  </div>
                </div>
              </motion.div>

              {/* AWS */}
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={FADE_UP}
                className="group bg-white/[0.03] backdrop-blur-md border border-white/[0.08] p-8 rounded-xl hover:border-cyan-400/40 hover:shadow-[0_0_40px_rgba(6,182,212,0.08)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 ring-1 ring-cyan-500/30 rounded-lg flex items-center justify-center mb-6">
                  <FaAws className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-cyan-200 transition-all">AWS Cloud</h3>
                <div className="space-y-4 text-sm relative z-10">
                  <div>
                    <span className="text-slate-200 font-medium block mb-1">Problem</span>
                    <span className="text-slate-400">AWS accounts grow organically and become ungovernable — sprawling IAM, no cost visibility, no guardrails.</span>
                  </div>
                  <div>
                    <span className="text-slate-200 font-medium block mb-1">Deliverables</span>
                    <span className="text-slate-400">Well-Architected reviews, account structure design, FinOps dashboards, scaling playbooks, security baselines.</span>
                  </div>
                  <div>
                    <span className="text-slate-200 font-medium block mb-1">Tools</span>
                    <span className="text-slate-400">AWS Organizations, Control Tower, CloudFormation, AWS Cost Explorer, GuardDuty.</span>
                  </div>
                  <div className="pt-4 mt-4 border-l-2 border-cyan-400 pl-4 bg-gradient-to-r from-cyan-500/10 to-transparent p-2 rounded-r-md">
                    <span className="text-cyan-400 font-medium block mb-1">Outcome</span>
                    <span className="text-white">Cost-efficient, secure, well-governed AWS infrastructure.</span>
                  </div>
                </div>
              </motion.div>

              {/* DevOps */}
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={FADE_UP}
                className="group bg-white/[0.03] backdrop-blur-md border border-white/[0.08] p-8 rounded-xl hover:border-cyan-400/40 hover:shadow-[0_0_40px_rgba(6,182,212,0.08)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 ring-1 ring-cyan-500/30 rounded-lg flex items-center justify-center mb-6">
                  <SiTerraform className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-cyan-200 transition-all">DevOps</h3>
                <div className="space-y-4 text-sm relative z-10">
                  <div>
                    <span className="text-slate-200 font-medium block mb-1">Problem</span>
                    <span className="text-slate-400">Manual infrastructure provisioning and no observability slow down teams and hide incidents until they become outages.</span>
                  </div>
                  <div>
                    <span className="text-slate-200 font-medium block mb-1">Deliverables</span>
                    <span className="text-slate-400">Infrastructure as Code (Terraform modules, Bicep), Kubernetes cluster setup, monitoring/alerting stack, SRE runbooks.</span>
                  </div>
                  <div>
                    <span className="text-slate-200 font-medium block mb-1">Tools</span>
                    <span className="text-slate-400">Terraform, Bicep, Kubernetes, Prometheus, Grafana, PagerDuty, Datadog.</span>
                  </div>
                  <div className="pt-4 mt-4 border-l-2 border-cyan-400 pl-4 bg-gradient-to-r from-cyan-500/10 to-transparent p-2 rounded-r-md">
                    <span className="text-cyan-400 font-medium block mb-1">Outcome</span>
                    <span className="text-white">Faster deployments, fewer incidents, shorter MTTR.</span>
                  </div>
                </div>
              </motion.div>

              {/* CI/CD */}
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={FADE_UP}
                className="group bg-white/[0.03] backdrop-blur-md border border-white/[0.08] p-8 rounded-xl hover:border-cyan-400/40 hover:shadow-[0_0_40px_rgba(6,182,212,0.08)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 ring-1 ring-cyan-500/30 rounded-lg flex items-center justify-center mb-6">
                  <SiGithubactions className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-cyan-200 transition-all">CI/CD</h3>
                <div className="space-y-4 text-sm relative z-10">
                  <div>
                    <span className="text-slate-200 font-medium block mb-1">Problem</span>
                    <span className="text-slate-400">Slow, manual release processes block engineering velocity and introduce risk at every deploy.</span>
                  </div>
                  <div>
                    <span className="text-slate-200 font-medium block mb-1">Deliverables</span>
                    <span className="text-slate-400">Pipeline design and implementation, environment promotion workflows, release automation, zero-downtime deployment strategies.</span>
                  </div>
                  <div>
                    <span className="text-slate-200 font-medium block mb-1">Tools</span>
                    <span className="text-slate-400">GitHub Actions, Azure DevOps, GitLab CI, ArgoCD, Helm.</span>
                  </div>
                  <div className="pt-4 mt-4 border-l-2 border-cyan-400 pl-4 bg-gradient-to-r from-cyan-500/10 to-transparent p-2 rounded-r-md">
                    <span className="text-cyan-400 font-medium block mb-1">Outcome</span>
                    <span className="text-white">Ship faster with confidence — automated, repeatable, auditable releases.</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 8. Stats band */}
        <section className="bg-gradient-to-r from-cyan-600/20 via-blue-600/20 to-violet-600/20 py-20 border-y border-white/10 backdrop-blur-sm">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-white/10 text-center">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} className="px-4">
                <div className="text-5xl md:text-6xl font-bold bg-gradient-to-br from-cyan-300 to-blue-400 bg-clip-text text-transparent mb-2">
                  <Counter from={0} to={40} suffix="%" />
                </div>
                <div className="text-slate-300 text-sm font-medium">Average cloud cost reduction in first 6 months</div>
              </motion.div>
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} transition={{ delay: 0.1 }} className="px-4">
                <div className="text-5xl md:text-6xl font-bold bg-gradient-to-br from-cyan-300 to-blue-400 bg-clip-text text-transparent mb-2">
                  99.9%
                </div>
                <div className="text-slate-300 text-sm font-medium">Uptime targets across managed infrastructure</div>
              </motion.div>
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} transition={{ delay: 0.2 }} className="px-4">
                <div className="text-5xl md:text-6xl font-bold bg-gradient-to-br from-cyan-300 to-blue-400 bg-clip-text text-transparent mb-2">
                  <Counter from={0} to={3} suffix="&times;" />
                </div>
                <div className="text-slate-300 text-sm font-medium">Faster deployment cycles after CI/CD implementation</div>
              </motion.div>
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} transition={{ delay: 0.3 }} className="px-4">
                <div className="text-5xl md:text-6xl font-bold bg-gradient-to-br from-cyan-300 to-blue-400 bg-clip-text text-transparent mb-2">
                  <Counter from={0} to={50} suffix="+" />
                </div>
                <div className="text-slate-300 text-sm font-medium">Cloud environments designed and operated</div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 5. Approach */}
        <section id="approach" className="py-24 md:py-32 relative">
          <div className="container mx-auto px-6 max-w-7xl">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={FADE_UP}
              className="max-w-2xl mb-20"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">Our Approach</h2>
              <p className="text-slate-400 text-lg">Predictable, structured, and entirely documented. We do not work in silos.</p>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-12 md:gap-8 relative">
              {/* Connector line */}
              <div className="hidden md:block absolute top-8 left-16 right-16 h-0.5 bg-gradient-to-r from-cyan-500/50 to-purple-500/50 z-0"></div>
              {/* Mobile connector line */}
              <div className="block md:hidden absolute top-8 bottom-8 left-8 w-0.5 bg-gradient-to-b from-cyan-500/50 to-purple-500/50 z-0"></div>
              
              {[
                {
                  step: "01",
                  title: "Assess",
                  desc: "We audit your existing infrastructure, identify risks, inefficiencies, and gaps against your RTO/RPO and compliance requirements."
                },
                {
                  step: "02",
                  title: "Design",
                  desc: "We produce a concrete architecture document, not a slide deck. Diagrams, decision records, cost estimates, and a sequenced implementation plan."
                },
                {
                  step: "03",
                  title: "Implement",
                  desc: "We write the code: Terraform modules, Helm charts, pipelines, observability configs. Everything is reviewed, version-controlled, and documented."
                },
                {
                  step: "04",
                  title: "Operate / Optimize",
                  desc: "We hand off with runbooks, on-call guides, and cost dashboards. Ongoing retainer available for continuous improvement."
                }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.1 }}
                  className="relative z-10 group flex md:block items-start gap-6 md:gap-0"
                >
                  <div className="w-16 h-16 rounded-full bg-background relative flex items-center justify-center font-bold mb-6 shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-500 p-[2px]">
                      <div className="w-full h-full bg-background rounded-full group-hover:bg-background/80 transition-colors"></div>
                    </div>
                    <span className="relative z-10 bg-gradient-to-br from-cyan-300 to-purple-400 bg-clip-text text-transparent text-xl">{item.step}</span>
                    <div className="absolute inset-0 rounded-full shadow-[0_0_20px_rgba(6,182,212,0)] group-hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-shadow duration-300"></div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Why Nisara */}
        <section id="why-nisara" className="py-24 md:py-32 bg-white/[0.01]">
          <div className="container mx-auto px-6 max-w-7xl">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={FADE_UP}
              className="max-w-2xl mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">Why Nisara</h2>
              <p className="text-slate-400 text-lg">We are engineers first. We value working systems over presentations.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-white/[0.03] backdrop-blur-md border border-white/[0.08] p-8 rounded-xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-500"></div>
                <Users className="w-8 h-8 text-cyan-400 mb-6" />
                <h3 className="text-lg font-bold text-white mb-3">Senior-only engineers</h3>
                <p className="text-slate-400 text-sm leading-relaxed">No juniors are staffed on your project. Every engineer has 6+ years of production cloud experience.</p>
              </motion.div>

              <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-white/[0.03] backdrop-blur-md border border-white/[0.08] p-8 rounded-xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
                <BadgeCheck className="w-8 h-8 text-blue-400 mb-6" />
                <h3 className="text-lg font-bold text-white mb-3">Dual-certified</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Azure and AWS certified. We know both ecosystems and can give you an honest recommendation.</p>
              </motion.div>

              <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-white/[0.03] backdrop-blur-md border border-white/[0.08] p-8 rounded-xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-violet-500"></div>
                <ShieldCheck className="w-8 h-8 text-indigo-400 mb-6" />
                <h3 className="text-lg font-bold text-white mb-3">Security-first</h3>
                <p className="text-slate-400 text-sm leading-relaxed">We design security controls into the architecture from day one — IAM, network segmentation, secrets management, audit logging.</p>
              </motion.div>

              <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.3 }} className="bg-white/[0.03] backdrop-blur-md border border-white/[0.08] p-8 rounded-xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 to-purple-500"></div>
                <Receipt className="w-8 h-8 text-violet-400 mb-6" />
                <h3 className="text-lg font-bold text-white mb-3">Transparent pricing</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Fixed-scope engagements with clear deliverables. No open-ended time-and-materials billing.</p>
              </motion.div>

              <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.4 }} className="bg-white/[0.03] backdrop-blur-md border border-white/[0.08] p-8 rounded-xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-fuchsia-500"></div>
                <Target className="w-8 h-8 text-purple-400 mb-6" />
                <h3 className="text-lg font-bold text-white mb-3">Outcome-focused</h3>
                <p className="text-slate-400 text-sm leading-relaxed">We measure success by your RTO, cost reduction, and deployment frequency — not hours billed.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 7. Industries */}
        <section id="industries" className="py-24 md:py-32 border-t border-white/[0.06]">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid md:grid-cols-12 gap-12">
              <div className="md:col-span-4">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">Industries</h2>
                <p className="text-slate-400">Architectures tailored to specific regulatory and scaling requirements.</p>
              </div>
              <div className="md:col-span-8 flex flex-col gap-4">
                <div className="p-6 bg-white/[0.02] backdrop-blur-sm rounded-lg border border-white/[0.08] border-l-4 border-l-cyan-400 hover:-translate-y-1 transition-transform duration-300 hover:bg-white/[0.04]">
                  <h3 className="text-white font-bold mb-2">SaaS scale-ups</h3>
                  <p className="text-sm text-slate-400">Multi-tenant isolation, automated tenant onboarding, global load balancing, and high-availability databases.</p>
                </div>
                <div className="p-6 bg-white/[0.02] backdrop-blur-sm rounded-lg border border-white/[0.08] border-l-4 border-l-blue-500 hover:-translate-y-1 transition-transform duration-300 hover:bg-white/[0.04]">
                  <h3 className="text-white font-bold mb-2">Fintech</h3>
                  <p className="text-sm text-slate-400">PCI-DSS-ready environments, secrets management, audit trails, high-availability deployments.</p>
                </div>
                <div className="p-6 bg-white/[0.02] backdrop-blur-sm rounded-lg border border-white/[0.08] border-l-4 border-l-violet-500 hover:-translate-y-1 transition-transform duration-300 hover:bg-white/[0.04]">
                  <h3 className="text-white font-bold mb-2">E-commerce</h3>
                  <p className="text-sm text-slate-400">Peak-traffic scaling, zero-downtime releases, CDN and caching architecture.</p>
                </div>
                <div className="p-6 bg-white/[0.02] backdrop-blur-sm rounded-lg border border-white/[0.08] border-l-4 border-l-emerald-500 hover:-translate-y-1 transition-transform duration-300 hover:bg-white/[0.04]">
                  <h3 className="text-white font-bold mb-2">Healthcare</h3>
                  <p className="text-sm text-slate-400">HIPAA-aligned infrastructure, data residency controls, encryption at rest and in transit.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9 & 10. CTA & Contact */}
        <section id="contact" className="relative py-24 md:py-32 overflow-hidden border-t border-white/[0.06]">
          {/* Radial Glow Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[rgba(6,182,212,0.1)] blur-[120px] pointer-events-none"></div>

          <div className="container mx-auto px-6 max-w-7xl relative z-10">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">Let's talk about your infrastructure.</h2>
                <p className="text-xl text-slate-400 mb-10">Tell us where you are. We'll tell you what we'd do.</p>
                
                <div className="space-y-8 text-slate-400">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <span className="block text-white font-medium mb-1">Email</span>
                      <a href="mailto:info@nisaraconsulting.com" className="hover:text-cyan-400 transition-colors">info@nisaraconsulting.com</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <span className="block text-white font-medium mb-1">Location</span>
                      <p>Hyderabad, Telangana, India</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/[0.03] backdrop-blur-xl p-8 rounded-xl border border-white/[0.08] shadow-2xl relative">
                {/* Accent border top */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-t-xl opacity-50"></div>
                
                <form className="space-y-6 pt-2" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-slate-300">Name</label>
                      <input id="name" type="text" className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all placeholder:text-slate-600" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-slate-300">Work Email</label>
                      <input id="email" type="email" className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all placeholder:text-slate-600" placeholder="john@company.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="company" className="text-sm font-medium text-slate-300">Company</label>
                    <input id="company" type="text" className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all placeholder:text-slate-600" placeholder="Company Ltd" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-slate-300">Message</label>
                    <textarea id="message" rows={4} className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 resize-none transition-all placeholder:text-slate-600" placeholder="How can we help?"></textarea>
                  </div>
                  
                  <button type="submit" className="w-full py-4 text-base font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-md transition-all animate-glow-pulse mt-4">
                    Book a free consultation
                  </button>
                  <p className="text-center text-xs text-slate-500 mt-4">No sales pitch. Just an honest technical conversation.</p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. Footer */}
      <footer className="bg-background relative pt-16 pb-12">
        {/* Top gradient border */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
        
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 lg:col-span-2">
              <Link href="/" className="text-xl font-bold tracking-tight flex items-center gap-2 mb-4">
                <span className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"></span>
                <span className="bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">Nisara</span>
              </Link>
              <p className="text-sm text-slate-500 max-w-xs leading-relaxed">
                Cloud & DevOps Consulting. Building reliable, secure, cost-efficient infrastructure.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><button onClick={() => scrollTo('approach')} className="hover:text-white transition-colors">Approach</button></li>
                <li><button onClick={() => scrollTo('why-nisara')} className="hover:text-white transition-colors">Why Nisara</button></li>
                <li><button onClick={() => scrollTo('industries')} className="hover:text-white transition-colors">Industries</button></li>
                <li><button onClick={() => scrollTo('contact')} className="hover:text-white transition-colors">Contact</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4">Services</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><span className="hover:text-white transition-colors cursor-default">Azure Cloud</span></li>
                <li><span className="hover:text-white transition-colors cursor-default">AWS Cloud</span></li>
                <li><span className="hover:text-white transition-colors cursor-default">DevOps</span></li>
                <li><span className="hover:text-white transition-colors cursor-default">CI/CD</span></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4">Contact</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><a href="mailto:info@nisaraconsulting.com" className="hover:text-white transition-colors">info@nisaraconsulting.com</a></li>
                <li>Hyderabad, Telangana, India</li>
                <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">© 2026 Nisara. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}