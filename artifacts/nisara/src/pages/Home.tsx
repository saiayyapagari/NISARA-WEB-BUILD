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
    <div className="min-h-screen bg-[#080808] text-[#f5f5f0] selection:bg-[#c9a84c]/30 font-sans">
      {/* 1. Header / Nav */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-black/90 backdrop-blur-md border-b border-[rgba(201,168,76,0.2)] py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
          <Link href="/" className="text-3xl font-bold font-serif text-[#c9a84c] tracking-tight flex items-center gap-2">
            Nisara
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#f5f5f0]/80">
            <button onClick={() => scrollTo('services')} className="hover:text-[#c9a84c] transition-colors relative group">
              Services
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#c9a84c] transition-all group-hover:w-full"></span>
            </button>
            <button onClick={() => scrollTo('approach')} className="hover:text-[#c9a84c] transition-colors relative group">
              Approach
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#c9a84c] transition-all group-hover:w-full"></span>
            </button>
            <button onClick={() => scrollTo('why-nisara')} className="hover:text-[#c9a84c] transition-colors relative group">
              Why Nisara
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#c9a84c] transition-all group-hover:w-full"></span>
            </button>
            <button onClick={() => scrollTo('industries')} className="hover:text-[#c9a84c] transition-colors relative group">
              Industries
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#c9a84c] transition-all group-hover:w-full"></span>
            </button>
          </nav>

          <button onClick={() => scrollTo('contact')} className="hidden md:inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-black bg-[#c9a84c] hover:bg-[#e8c96a] rounded-md transition-colors shadow-lg">
            Get in touch
          </button>
        </div>
      </header>

      <main>
        {/* 2. Hero */}
        <section className="relative min-h-screen pt-40 pb-20 flex items-center overflow-hidden bg-[#080808]">
          {/* Animated Background */}
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-[rgba(201,168,76,0.08)] blur-[150px] pointer-events-none"></div>
          <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-[rgba(201,168,76,0.05)] blur-[150px] pointer-events-none"></div>
          
          <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(201,168,76,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
          
          <div className="container mx-auto px-6 max-w-7xl relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={STAGGER}
              className="max-w-2xl"
            >
              <motion.div variants={FADE_UP} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(201,168,76,0.4)] bg-[rgba(201,168,76,0.06)] text-[#c9a84c] mb-8 uppercase tracking-widest text-xs font-semibold">
                Cloud & DevOps Consulting
              </motion.div>

              <motion.h1 variants={FADE_UP} className="text-6xl md:text-7xl lg:text-8xl font-bold font-serif tracking-tight leading-[1.05] mb-6">
                <span className="text-[#f5f5f0]">Infrastructure that runs.</span><br/>
                <span className="bg-gradient-to-r from-[#c9a84c] via-[#e8c96a] to-[#c9a84c] bg-clip-text text-transparent">Engineers who've built it before.</span>
              </motion.h1>
              <motion.p variants={FADE_UP} className="text-lg md:text-xl text-[#9e9e8e] mb-10 leading-relaxed max-w-xl font-sans">
                Reliable, secure, and cost-efficient cloud architecture on Azure and AWS — delivered by senior platform engineers, without the overhead of an in-house team.
              </motion.p>
              
              <motion.div variants={FADE_UP} className="flex flex-wrap items-center gap-4">
                <button onClick={() => scrollTo('contact')} className="px-8 py-4 text-base font-semibold text-black bg-[#c9a84c] hover:bg-[#e8c96a] hover:shadow-[0_0_40px_rgba(201,168,76,0.3)] rounded-md transition-all">
                  Book a free consultation
                </button>
                <button onClick={() => scrollTo('services')} className="px-8 py-4 text-base font-medium border border-[rgba(201,168,76,0.3)] text-[#f5f5f0] hover:border-[#c9a84c] hover:text-[#c9a84c] bg-transparent backdrop-blur-sm rounded-md transition-colors">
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
              <svg viewBox="0 0 400 400" className="w-full h-auto text-[rgba(201,168,76,0.1)] stroke-current">
                <defs>
                  <filter id="glowGold">
                    <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>

                <path d="M50 200 L150 100 L250 100 L350 200" fill="none" stroke="#c9a84c" strokeWidth="2" strokeDasharray="4 4" strokeOpacity="0.4" />
                <path d="M50 200 L150 300 L250 300 L350 200" fill="none" stroke="#c9a84c" strokeWidth="2" strokeDasharray="4 4" strokeOpacity="0.4" />
                <path d="M150 100 L150 300" fill="none" stroke="#c9a84c" strokeWidth="2" strokeDasharray="4 4" strokeOpacity="0.4" />
                <path d="M250 100 L250 300" fill="none" stroke="#c9a84c" strokeWidth="2" strokeDasharray="4 4" strokeOpacity="0.4" />
                
                <rect x="30" y="180" width="40" height="40" rx="4" className="fill-white/5 stroke-[#c9a84c]/20 backdrop-blur-md" strokeWidth="1" />
                <rect x="130" y="80" width="40" height="40" rx="4" className="fill-white/5 stroke-[#c9a84c]/20 backdrop-blur-md" strokeWidth="1" />
                <rect x="130" y="280" width="40" height="40" rx="4" className="fill-white/5 stroke-[#c9a84c]/20 backdrop-blur-md" strokeWidth="1" />
                <rect x="230" y="80" width="40" height="40" rx="4" className="fill-white/5 stroke-[#c9a84c]/20 backdrop-blur-md" strokeWidth="1" />
                <rect x="230" y="280" width="40" height="40" rx="4" className="fill-white/5 stroke-[#c9a84c]/20 backdrop-blur-md" strokeWidth="1" />
                <rect x="330" y="180" width="40" height="40" rx="4" className="fill-[#c9a84c]/20 stroke-[#c9a84c]" strokeWidth="2" filter="url(#glowGold)" />
                
                <circle cx="250" cy="100" r="4" className="fill-[#c9a84c]" filter="url(#glowGold)" />
                <circle cx="350" cy="200" r="4" className="fill-[#c9a84c]" filter="url(#glowGold)" />
              </svg>
            </motion.div>
          </div>
        </section>

        {/* 3. Trust strip */}
        <section className="bg-[#0d0d0d] border-y border-[rgba(201,168,76,0.12)] py-8 overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0d0d0d] to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0d0d0d] to-transparent z-10"></div>
          
          <div className="container mx-auto px-6 max-w-7xl flex items-center">
            <span className="text-xs font-semibold tracking-widest text-[#c9a84c] uppercase mr-12 shrink-0 z-20">Technologies</span>
            
            <div className="flex-1 overflow-hidden">
              <div className="flex items-center gap-16 animate-marquee whitespace-nowrap">
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="flex items-center gap-16 shrink-0">
                    <div className="flex items-center gap-3 text-[#f5f5f0]/50 hover:text-[#c9a84c] hover:opacity-100 transition-all"><FaMicrosoft className="w-8 h-8" /><span className="font-semibold text-lg tracking-tight">Azure</span></div>
                    <div className="flex items-center gap-3 text-[#f5f5f0]/50 hover:text-[#c9a84c] hover:opacity-100 transition-all"><FaAws className="w-8 h-8" /><span className="font-semibold text-lg tracking-tight">AWS</span></div>
                    <div className="flex items-center gap-3 text-[#f5f5f0]/50 hover:text-[#c9a84c] hover:opacity-100 transition-all"><SiKubernetes className="w-8 h-8" /><span className="font-semibold text-lg tracking-tight">Kubernetes</span></div>
                    <div className="flex items-center gap-3 text-[#f5f5f0]/50 hover:text-[#c9a84c] hover:opacity-100 transition-all"><SiTerraform className="w-8 h-8" /><span className="font-semibold text-lg tracking-tight">Terraform</span></div>
                    <div className="flex items-center gap-3 text-[#f5f5f0]/50 hover:text-[#c9a84c] hover:opacity-100 transition-all"><SiDocker className="w-8 h-8" /><span className="font-semibold text-lg tracking-tight">Docker</span></div>
                    <div className="flex items-center gap-3 text-[#f5f5f0]/50 hover:text-[#c9a84c] hover:opacity-100 transition-all"><SiGithubactions className="w-8 h-8" /><span className="font-semibold text-lg tracking-tight">GitHub</span></div>
                    <div className="flex items-center gap-3 text-[#f5f5f0]/50 hover:text-[#c9a84c] hover:opacity-100 transition-all"><SiGitlab className="w-8 h-8" /><span className="font-semibold text-lg tracking-tight">GitLab</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Services */}
        <section id="services" className="py-24 md:py-32 relative bg-[#080808]">
          <div className="container mx-auto px-6 max-w-7xl">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={FADE_UP}
              className="max-w-2xl mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold font-serif text-[#f5f5f0] mb-6 tracking-tight">Core Services</h2>
              <p className="text-[#9e9e8e] text-lg font-sans">We focus on what we know best. No vanity metrics, no consulting fluff. Just solid engineering that scales.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              {/* Azure */}
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={FADE_UP}
                className="group bg-[#111111] border border-[rgba(201,168,76,0.1)] p-8 rounded-xl hover:border-[rgba(201,168,76,0.4)] transition-all duration-300 relative overflow-hidden"
                style={{ hover: { boxShadow: '0 -1px 0 rgba(201,168,76,0.4), 0 20px 60px rgba(0,0,0,0.4)' } } as any}
              >
                <div className="w-12 h-12 bg-[rgba(201,168,76,0.08)] ring-1 ring-[rgba(201,168,76,0.2)] rounded-lg flex items-center justify-center mb-6">
                  <FaMicrosoft className="w-6 h-6 text-[#c9a84c]" />
                </div>
                <h3 className="text-3xl font-serif font-bold text-[#f5f5f0] mb-4">Azure Cloud</h3>
                <div className="space-y-5 text-sm relative z-10 font-sans">
                  <div>
                    <span className="text-[#f5f5f0] font-medium block mb-1">Problem</span>
                    <span className="text-[#9e9e8e]">Cloud migrations and landing zones done wrong create security gaps, runaway costs, and rework.</span>
                  </div>
                  <div>
                    <span className="text-[#f5f5f0] font-medium block mb-1">Deliverables</span>
                    <span className="text-[#9e9e8e]">Landing zone design, subscription governance, Azure Policy baselines, cost dashboards, migration playbooks.</span>
                  </div>
                  <div>
                    <span className="text-[#f5f5f0] font-medium block mb-2">Tools</span>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-[rgba(201,168,76,0.06)] border border-[rgba(201,168,76,0.15)] text-[#c9a84c] px-2 py-1 rounded text-xs tracking-wider uppercase">ARM</span>
                      <span className="bg-[rgba(201,168,76,0.06)] border border-[rgba(201,168,76,0.15)] text-[#c9a84c] px-2 py-1 rounded text-xs tracking-wider uppercase">Bicep</span>
                      <span className="bg-[rgba(201,168,76,0.06)] border border-[rgba(201,168,76,0.15)] text-[#c9a84c] px-2 py-1 rounded text-xs tracking-wider uppercase">Azure Policy</span>
                    </div>
                  </div>
                  <div className="pt-4 mt-6 border-l-2 border-[#c9a84c] pl-4">
                    <span className="text-[#c9a84c] font-medium block mb-1">Outcome</span>
                    <span className="text-[#f5f5f0]">Predictable Azure spend, compliant architecture, faster time to production.</span>
                  </div>
                </div>
              </motion.div>

              {/* AWS */}
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={FADE_UP}
                className="group bg-[#111111] border border-[rgba(201,168,76,0.1)] p-8 rounded-xl hover:border-[rgba(201,168,76,0.4)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="w-12 h-12 bg-[rgba(201,168,76,0.08)] ring-1 ring-[rgba(201,168,76,0.2)] rounded-lg flex items-center justify-center mb-6">
                  <FaAws className="w-6 h-6 text-[#c9a84c]" />
                </div>
                <h3 className="text-3xl font-serif font-bold text-[#f5f5f0] mb-4">AWS Cloud</h3>
                <div className="space-y-5 text-sm relative z-10 font-sans">
                  <div>
                    <span className="text-[#f5f5f0] font-medium block mb-1">Problem</span>
                    <span className="text-[#9e9e8e]">AWS accounts grow organically and become ungovernable — sprawling IAM, no cost visibility, no guardrails.</span>
                  </div>
                  <div>
                    <span className="text-[#f5f5f0] font-medium block mb-1">Deliverables</span>
                    <span className="text-[#9e9e8e]">Well-Architected reviews, account structure design, FinOps dashboards, scaling playbooks, security baselines.</span>
                  </div>
                  <div>
                    <span className="text-[#f5f5f0] font-medium block mb-2">Tools</span>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-[rgba(201,168,76,0.06)] border border-[rgba(201,168,76,0.15)] text-[#c9a84c] px-2 py-1 rounded text-xs tracking-wider uppercase">AWS Org</span>
                      <span className="bg-[rgba(201,168,76,0.06)] border border-[rgba(201,168,76,0.15)] text-[#c9a84c] px-2 py-1 rounded text-xs tracking-wider uppercase">Control Tower</span>
                      <span className="bg-[rgba(201,168,76,0.06)] border border-[rgba(201,168,76,0.15)] text-[#c9a84c] px-2 py-1 rounded text-xs tracking-wider uppercase">GuardDuty</span>
                    </div>
                  </div>
                  <div className="pt-4 mt-6 border-l-2 border-[#c9a84c] pl-4">
                    <span className="text-[#c9a84c] font-medium block mb-1">Outcome</span>
                    <span className="text-[#f5f5f0]">Cost-efficient, secure, well-governed AWS infrastructure.</span>
                  </div>
                </div>
              </motion.div>

              {/* DevOps */}
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={FADE_UP}
                className="group bg-[#111111] border border-[rgba(201,168,76,0.1)] p-8 rounded-xl hover:border-[rgba(201,168,76,0.4)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="w-12 h-12 bg-[rgba(201,168,76,0.08)] ring-1 ring-[rgba(201,168,76,0.2)] rounded-lg flex items-center justify-center mb-6">
                  <SiTerraform className="w-6 h-6 text-[#c9a84c]" />
                </div>
                <h3 className="text-3xl font-serif font-bold text-[#f5f5f0] mb-4">DevOps</h3>
                <div className="space-y-5 text-sm relative z-10 font-sans">
                  <div>
                    <span className="text-[#f5f5f0] font-medium block mb-1">Problem</span>
                    <span className="text-[#9e9e8e]">Manual infrastructure provisioning and no observability slow down teams and hide incidents until they become outages.</span>
                  </div>
                  <div>
                    <span className="text-[#f5f5f0] font-medium block mb-1">Deliverables</span>
                    <span className="text-[#9e9e8e]">Infrastructure as Code, Kubernetes cluster setup, monitoring/alerting stack, SRE runbooks.</span>
                  </div>
                  <div>
                    <span className="text-[#f5f5f0] font-medium block mb-2">Tools</span>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-[rgba(201,168,76,0.06)] border border-[rgba(201,168,76,0.15)] text-[#c9a84c] px-2 py-1 rounded text-xs tracking-wider uppercase">Terraform</span>
                      <span className="bg-[rgba(201,168,76,0.06)] border border-[rgba(201,168,76,0.15)] text-[#c9a84c] px-2 py-1 rounded text-xs tracking-wider uppercase">Kubernetes</span>
                      <span className="bg-[rgba(201,168,76,0.06)] border border-[rgba(201,168,76,0.15)] text-[#c9a84c] px-2 py-1 rounded text-xs tracking-wider uppercase">Datadog</span>
                    </div>
                  </div>
                  <div className="pt-4 mt-6 border-l-2 border-[#c9a84c] pl-4">
                    <span className="text-[#c9a84c] font-medium block mb-1">Outcome</span>
                    <span className="text-[#f5f5f0]">Faster deployments, fewer incidents, shorter MTTR.</span>
                  </div>
                </div>
              </motion.div>

              {/* CI/CD */}
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={FADE_UP}
                className="group bg-[#111111] border border-[rgba(201,168,76,0.1)] p-8 rounded-xl hover:border-[rgba(201,168,76,0.4)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="w-12 h-12 bg-[rgba(201,168,76,0.08)] ring-1 ring-[rgba(201,168,76,0.2)] rounded-lg flex items-center justify-center mb-6">
                  <SiGithubactions className="w-6 h-6 text-[#c9a84c]" />
                </div>
                <h3 className="text-3xl font-serif font-bold text-[#f5f5f0] mb-4">CI/CD</h3>
                <div className="space-y-5 text-sm relative z-10 font-sans">
                  <div>
                    <span className="text-[#f5f5f0] font-medium block mb-1">Problem</span>
                    <span className="text-[#9e9e8e]">Slow, manual release processes block engineering velocity and introduce risk at every deploy.</span>
                  </div>
                  <div>
                    <span className="text-[#f5f5f0] font-medium block mb-1">Deliverables</span>
                    <span className="text-[#9e9e8e]">Pipeline design and implementation, environment promotion workflows, release automation.</span>
                  </div>
                  <div>
                    <span className="text-[#f5f5f0] font-medium block mb-2">Tools</span>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-[rgba(201,168,76,0.06)] border border-[rgba(201,168,76,0.15)] text-[#c9a84c] px-2 py-1 rounded text-xs tracking-wider uppercase">GitHub Actions</span>
                      <span className="bg-[rgba(201,168,76,0.06)] border border-[rgba(201,168,76,0.15)] text-[#c9a84c] px-2 py-1 rounded text-xs tracking-wider uppercase">GitLab CI</span>
                      <span className="bg-[rgba(201,168,76,0.06)] border border-[rgba(201,168,76,0.15)] text-[#c9a84c] px-2 py-1 rounded text-xs tracking-wider uppercase">ArgoCD</span>
                    </div>
                  </div>
                  <div className="pt-4 mt-6 border-l-2 border-[#c9a84c] pl-4">
                    <span className="text-[#c9a84c] font-medium block mb-1">Outcome</span>
                    <span className="text-[#f5f5f0]">Ship faster with confidence — automated, repeatable, auditable releases.</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 8. Stats band */}
        <section className="bg-[#f8f4ee] py-20 border-y border-[rgba(0,0,0,0.08)] relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-[#c9a84c] opacity-50"></div>
          <div className="absolute bottom-0 left-0 right-0 h-px bg-[#c9a84c] opacity-50"></div>
          
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-[rgba(0,0,0,0.08)] text-center">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} className="px-4">
                <div className="text-5xl md:text-6xl font-bold text-[#0f0f0f] font-serif mb-2">
                  <Counter from={0} to={40} suffix="%" />
                </div>
                <div className="text-[#4a4a3a] text-sm font-medium font-sans">Average cloud cost reduction in first 6 months</div>
              </motion.div>
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} transition={{ delay: 0.1 }} className="px-4">
                <div className="text-5xl md:text-6xl font-bold text-[#0f0f0f] font-serif mb-2">
                  99.9%
                </div>
                <div className="text-[#4a4a3a] text-sm font-medium font-sans">Uptime targets across managed infrastructure</div>
              </motion.div>
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} transition={{ delay: 0.2 }} className="px-4">
                <div className="text-5xl md:text-6xl font-bold text-[#0f0f0f] font-serif mb-2">
                  <Counter from={0} to={3} suffix="&times;" />
                </div>
                <div className="text-[#4a4a3a] text-sm font-medium font-sans">Faster deployment cycles after CI/CD implementation</div>
              </motion.div>
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={FADE_UP} transition={{ delay: 0.3 }} className="px-4">
                <div className="text-5xl md:text-6xl font-bold text-[#0f0f0f] font-serif mb-2">
                  <Counter from={0} to={50} suffix="+" />
                </div>
                <div className="text-[#4a4a3a] text-sm font-medium font-sans">Cloud environments designed and operated</div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 5. Approach */}
        <section id="approach" className="py-24 md:py-32 relative bg-[#0a0a0a]">
          <div className="container mx-auto px-6 max-w-7xl">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={FADE_UP}
              className="max-w-2xl mb-20"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f0] font-serif mb-6 tracking-tight">Our Approach</h2>
              <p className="text-[#9e9e8e] text-lg font-sans">Predictable, structured, and entirely documented. We do not work in silos.</p>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-12 md:gap-8 relative">
              {/* Connector line */}
              <div className="hidden md:block absolute top-8 left-16 right-16 h-px bg-gradient-to-r from-[#c9a84c] to-[rgba(201,168,76,0.1)] z-0"></div>
              {/* Mobile connector line */}
              <div className="block md:hidden absolute top-8 bottom-8 left-8 w-px bg-gradient-to-b from-[#c9a84c] to-[rgba(201,168,76,0.1)] z-0"></div>
              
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
                  <div className="w-16 h-16 rounded-full bg-black border-2 border-[#c9a84c] relative flex items-center justify-center mb-6 shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <span className="font-serif text-[#c9a84c] text-xl font-bold">{item.step}</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-[#f5f5f0] mb-3">{item.title}</h3>
                    <p className="text-[#9e9e8e] text-sm font-sans leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Why Nisara */}
        <section id="why-nisara" className="py-24 md:py-32 bg-[#0d0d0d]">
          <div className="container mx-auto px-6 max-w-7xl">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={FADE_UP}
              className="max-w-2xl mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f0] font-serif mb-6 tracking-tight">Why Nisara</h2>
              <p className="text-[#9e9e8e] text-lg font-sans">We are engineers first. We value working systems over presentations.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-[#111111] border border-[rgba(201,168,76,0.1)] p-8 rounded-xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent"></div>
                <div className="w-10 h-10 bg-[rgba(201,168,76,0.08)] rounded-md flex items-center justify-center mb-6">
                  <Users className="w-5 h-5 text-[#c9a84c]" />
                </div>
                <h3 className="text-xl font-serif font-bold text-[#f5f5f0] mb-3">Senior-only engineers</h3>
                <p className="text-[#9e9e8e] text-sm font-sans leading-relaxed">No juniors are staffed on your project. Every engineer has 6+ years of production cloud experience.</p>
              </motion.div>

              <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-[#111111] border border-[rgba(201,168,76,0.1)] p-8 rounded-xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent"></div>
                <div className="w-10 h-10 bg-[rgba(201,168,76,0.08)] rounded-md flex items-center justify-center mb-6">
                  <BadgeCheck className="w-5 h-5 text-[#c9a84c]" />
                </div>
                <h3 className="text-xl font-serif font-bold text-[#f5f5f0] mb-3">Dual-certified</h3>
                <p className="text-[#9e9e8e] text-sm font-sans leading-relaxed">Azure and AWS certified. We know both ecosystems and can give you an honest recommendation.</p>
              </motion.div>

              <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-[#111111] border border-[rgba(201,168,76,0.1)] p-8 rounded-xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent"></div>
                <div className="w-10 h-10 bg-[rgba(201,168,76,0.08)] rounded-md flex items-center justify-center mb-6">
                  <ShieldCheck className="w-5 h-5 text-[#c9a84c]" />
                </div>
                <h3 className="text-xl font-serif font-bold text-[#f5f5f0] mb-3">Security-first</h3>
                <p className="text-[#9e9e8e] text-sm font-sans leading-relaxed">We design security controls into the architecture from day one — IAM, network segmentation, secrets management, audit logging.</p>
              </motion.div>

              <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.3 }} className="bg-[#111111] border border-[rgba(201,168,76,0.1)] p-8 rounded-xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent"></div>
                <div className="w-10 h-10 bg-[rgba(201,168,76,0.08)] rounded-md flex items-center justify-center mb-6">
                  <Receipt className="w-5 h-5 text-[#c9a84c]" />
                </div>
                <h3 className="text-xl font-serif font-bold text-[#f5f5f0] mb-3">Transparent pricing</h3>
                <p className="text-[#9e9e8e] text-sm font-sans leading-relaxed">Fixed-scope engagements with clear deliverables. No open-ended time-and-materials billing.</p>
              </motion.div>

              <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.4 }} className="bg-[#111111] border border-[rgba(201,168,76,0.1)] p-8 rounded-xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent"></div>
                <div className="w-10 h-10 bg-[rgba(201,168,76,0.08)] rounded-md flex items-center justify-center mb-6">
                  <Target className="w-5 h-5 text-[#c9a84c]" />
                </div>
                <h3 className="text-xl font-serif font-bold text-[#f5f5f0] mb-3">Outcome-focused</h3>
                <p className="text-[#9e9e8e] text-sm font-sans leading-relaxed">We measure success by your RTO, cost reduction, and deployment frequency — not hours billed.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 7. Industries */}
        <section id="industries" className="py-24 md:py-32 bg-[#080808]">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid md:grid-cols-12 gap-12">
              <div className="md:col-span-4">
                <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f0] font-serif mb-6 tracking-tight">Industries</h2>
                <p className="text-[#9e9e8e] font-sans text-lg">Architectures tailored to specific regulatory and scaling requirements.</p>
              </div>
              <div className="md:col-span-8 flex flex-col gap-4">
                <div className="p-8 bg-[#111111] rounded-lg border border-[rgba(201,168,76,0.1)] border-l-2 border-l-[#c9a84c] hover:-translate-y-1 transition-transform duration-300">
                  <h3 className="text-[#f5f5f0] font-serif font-bold text-2xl mb-2">SaaS scale-ups</h3>
                  <p className="text-sm text-[#9e9e8e] font-sans">Multi-tenant isolation, automated tenant onboarding, global load balancing, and high-availability databases.</p>
                </div>
                <div className="p-8 bg-[#111111] rounded-lg border border-[rgba(201,168,76,0.1)] border-l-2 border-l-[#c9a84c] hover:-translate-y-1 transition-transform duration-300">
                  <h3 className="text-[#f5f5f0] font-serif font-bold text-2xl mb-2">Fintech</h3>
                  <p className="text-sm text-[#9e9e8e] font-sans">PCI-DSS-ready environments, secrets management, audit trails, high-availability deployments.</p>
                </div>
                <div className="p-8 bg-[#111111] rounded-lg border border-[rgba(201,168,76,0.1)] border-l-2 border-l-[#c9a84c] hover:-translate-y-1 transition-transform duration-300">
                  <h3 className="text-[#f5f5f0] font-serif font-bold text-2xl mb-2">E-commerce</h3>
                  <p className="text-sm text-[#9e9e8e] font-sans">Peak-traffic scaling, zero-downtime releases, CDN and caching architecture.</p>
                </div>
                <div className="p-8 bg-[#111111] rounded-lg border border-[rgba(201,168,76,0.1)] border-l-2 border-l-[#c9a84c] hover:-translate-y-1 transition-transform duration-300">
                  <h3 className="text-[#f5f5f0] font-serif font-bold text-2xl mb-2">Healthcare</h3>
                  <p className="text-sm text-[#9e9e8e] font-sans">HIPAA-aligned infrastructure, data residency controls, encryption at rest and in transit.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA section in Cream */}
        <section className="bg-[#f8f4ee] py-24 md:py-32">
          <div className="container mx-auto px-6 max-w-4xl text-center">
             <h2 className="text-5xl md:text-7xl font-bold font-serif text-[#0f0f0f] mb-6 tracking-tight">Ready to build?</h2>
             <p className="text-lg text-[#4a4a3a] font-sans mb-10">Stop wrestling with infrastructure and start shipping features.</p>
             <button onClick={() => scrollTo('contact')} className="px-10 py-5 text-lg font-semibold text-[#c9a84c] bg-[#0f0f0f] hover:bg-[#1a1a1a] rounded-md transition-all">
                Start the conversation
             </button>
          </div>
        </section>

        {/* Contact Form */}
        <section id="contact" className="relative py-24 md:py-32 overflow-hidden bg-[#080808]">
          <div className="container mx-auto px-6 max-w-7xl relative z-10">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-5xl md:text-6xl font-bold font-serif mb-6 tracking-tight text-[#f5f5f0]">Let's talk about your infrastructure.</h2>
                <p className="text-xl text-[#9e9e8e] font-sans mb-10">Tell us where you are. We'll tell you what we'd do.</p>
                
                <div className="space-y-8 text-[#9e9e8e] font-sans">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full border border-[rgba(201,168,76,0.2)] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-[#c9a84c]" />
                    </div>
                    <div>
                      <span className="block text-[#f5f5f0] font-serif font-bold text-xl mb-1">Email</span>
                      <a href="mailto:info@nisaraconsulting.com" className="hover:text-[#c9a84c] transition-colors">info@nisaraconsulting.com</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full border border-[rgba(201,168,76,0.2)] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#c9a84c]" />
                    </div>
                    <div>
                      <span className="block text-[#f5f5f0] font-serif font-bold text-xl mb-1">Location</span>
                      <p>Hyderabad, Telangana, India</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#111111] p-8 md:p-10 rounded-xl border border-[rgba(201,168,76,0.15)] relative">
                <form className="space-y-6 pt-2 font-sans" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-[#c9a84c] text-xs font-semibold uppercase tracking-widest">Name</label>
                      <input id="name" type="text" className="w-full bg-transparent border border-[rgba(201,168,76,0.2)] rounded-md px-4 py-3 text-[#f5f5f0] placeholder:text-[#9e9e8e] focus:outline-none focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c]/30 transition-all" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-[#c9a84c] text-xs font-semibold uppercase tracking-widest">Work Email</label>
                      <input id="email" type="email" className="w-full bg-transparent border border-[rgba(201,168,76,0.2)] rounded-md px-4 py-3 text-[#f5f5f0] placeholder:text-[#9e9e8e] focus:outline-none focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c]/30 transition-all" placeholder="john@company.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="company" className="text-[#c9a84c] text-xs font-semibold uppercase tracking-widest">Company</label>
                    <input id="company" type="text" className="w-full bg-transparent border border-[rgba(201,168,76,0.2)] rounded-md px-4 py-3 text-[#f5f5f0] placeholder:text-[#9e9e8e] focus:outline-none focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c]/30 transition-all" placeholder="Company Ltd" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-[#c9a84c] text-xs font-semibold uppercase tracking-widest">Message</label>
                    <textarea id="message" rows={4} className="w-full bg-transparent border border-[rgba(201,168,76,0.2)] rounded-md px-4 py-3 text-[#f5f5f0] placeholder:text-[#9e9e8e] focus:outline-none focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c]/30 resize-none transition-all" placeholder="How can we help?"></textarea>
                  </div>
                  
                  <button type="submit" className="w-full py-4 text-base font-bold text-black bg-[#c9a84c] hover:bg-[#e8c96a] shadow-[0_0_30px_rgba(201,168,76,0.2)] rounded-md transition-all mt-4">
                    Book a free consultation
                  </button>
                  <p className="text-center text-xs text-[#9e9e8e] mt-4 font-sans">No sales pitch. Just an honest technical conversation.</p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. Footer */}
      <footer className="bg-[#050505] relative pt-16 pb-12">
        {/* Top gradient border */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent"></div>
        
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12 relative">
            <div className="col-span-2 lg:col-span-2 pr-8">
              <Link href="/" className="text-2xl font-bold font-serif text-[#c9a84c] tracking-tight flex items-center gap-2 mb-4">
                Nisara
              </Link>
              <p className="text-sm text-[#9e9e8e] font-sans max-w-xs leading-relaxed">
                Cloud & DevOps Consulting. Building reliable, secure, cost-efficient infrastructure.
              </p>
            </div>
            
            <div className="hidden md:block absolute left-2/5 top-0 bottom-0 border-l border-dotted border-[rgba(201,168,76,0.2)]"></div>

            <div>
              <h4 className="font-bold font-serif text-[#f5f5f0] text-xl mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-[#9e9e8e] font-sans">
                <li><button onClick={() => scrollTo('approach')} className="hover:text-[#c9a84c] transition-colors">Approach</button></li>
                <li><button onClick={() => scrollTo('why-nisara')} className="hover:text-[#c9a84c] transition-colors">Why Nisara</button></li>
                <li><button onClick={() => scrollTo('industries')} className="hover:text-[#c9a84c] transition-colors">Industries</button></li>
                <li><button onClick={() => scrollTo('contact')} className="hover:text-[#c9a84c] transition-colors">Contact</button></li>
              </ul>
            </div>
            
            <div className="hidden md:block absolute left-3/5 top-0 bottom-0 border-l border-dotted border-[rgba(201,168,76,0.2)]"></div>

            <div>
              <h4 className="font-bold font-serif text-[#f5f5f0] text-xl mb-4">Services</h4>
              <ul className="space-y-3 text-sm text-[#9e9e8e] font-sans">
                <li><span className="hover:text-[#c9a84c] transition-colors cursor-default">Azure Cloud</span></li>
                <li><span className="hover:text-[#c9a84c] transition-colors cursor-default">AWS Cloud</span></li>
                <li><span className="hover:text-[#c9a84c] transition-colors cursor-default">DevOps</span></li>
                <li><span className="hover:text-[#c9a84c] transition-colors cursor-default">CI/CD</span></li>
              </ul>
            </div>
            
            <div className="hidden lg:block absolute left-4/5 top-0 bottom-0 border-l border-dotted border-[rgba(201,168,76,0.2)]"></div>

            <div>
              <h4 className="font-bold font-serif text-[#f5f5f0] text-xl mb-4">Contact</h4>
              <ul className="space-y-3 text-sm text-[#9e9e8e] font-sans">
                <li><a href="mailto:info@nisaraconsulting.com" className="hover:text-[#c9a84c] transition-colors">info@nisaraconsulting.com</a></li>
                <li>Hyderabad, Telangana, India</li>
                <li><a href="#" className="hover:text-[#c9a84c] transition-colors">LinkedIn</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-[rgba(201,168,76,0.15)] flex flex-col md:flex-row items-center justify-between gap-4 font-sans">
            <p className="text-sm text-[#9e9e8e]">© 2026 Nisara. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
