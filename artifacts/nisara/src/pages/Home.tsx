import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  SiKubernetes, 
  SiTerraform, 
  SiDocker, 
  SiGithubactions, 
  SiGitlab 
} from "react-icons/si";
import { FaAws, FaMicrosoft } from "react-icons/fa";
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
          scrolled ? "bg-background/80 backdrop-blur-md border-b border-border/50 py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary"></span>
            Nisara
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <button onClick={() => scrollTo('services')} className="hover:text-white transition-colors">Services</button>
            <button onClick={() => scrollTo('approach')} className="hover:text-white transition-colors">Approach</button>
            <button onClick={() => scrollTo('why-nisara')} className="hover:text-white transition-colors">Why Nisara</button>
            <button onClick={() => scrollTo('industries')} className="hover:text-white transition-colors">Industries</button>
          </nav>

          <button onClick={() => scrollTo('contact')} className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-primary hover:bg-primary/90 rounded-md transition-colors">
            Get in touch
          </button>
        </div>
      </header>

      <main>
        {/* 2. Hero */}
        <section className="relative pt-40 pb-20 md:pt-52 md:pb-32 overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--muted-foreground)) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
          
          <div className="container mx-auto px-6 max-w-7xl relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={STAGGER}
              className="max-w-2xl"
            >
              <motion.h1 variants={FADE_UP} className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1] mb-6">
                Infrastructure that runs. Engineers who've built it before.
              </motion.h1>
              <motion.p variants={FADE_UP} className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed max-w-xl">
                Reliable, secure, and cost-efficient cloud architecture on Azure and AWS — delivered by senior platform engineers, without the overhead of an in-house team.
              </motion.p>
              
              <motion.div variants={FADE_UP} className="flex flex-wrap items-center gap-4">
                <button onClick={() => scrollTo('contact')} className="px-8 py-4 text-base font-medium text-white bg-primary hover:bg-primary/90 rounded-md transition-colors">
                  Book a free consultation
                </button>
                <button onClick={() => scrollTo('services')} className="px-8 py-4 text-base font-medium text-white bg-transparent border border-border hover:bg-muted/50 rounded-md transition-colors">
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
              {/* Abstract code/topology SVG */}
              <svg viewBox="0 0 400 400" className="w-full h-auto text-muted-foreground/30 stroke-current">
                <path d="M50 200 L150 100 L250 100 L350 200" fill="none" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M50 200 L150 300 L250 300 L350 200" fill="none" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M150 100 L150 300" fill="none" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M250 100 L250 300" fill="none" strokeWidth="2" strokeDasharray="4 4" />
                
                <rect x="30" y="180" width="40" height="40" rx="8" className="fill-card stroke-border" strokeWidth="2" />
                <rect x="130" y="80" width="40" height="40" rx="8" className="fill-card stroke-border" strokeWidth="2" />
                <rect x="130" y="280" width="40" height="40" rx="8" className="fill-card stroke-border" strokeWidth="2" />
                <rect x="230" y="80" width="40" height="40" rx="8" className="fill-card stroke-border" strokeWidth="2" />
                <rect x="230" y="280" width="40" height="40" rx="8" className="fill-card stroke-border" strokeWidth="2" />
                <rect x="330" y="180" width="40" height="40" rx="8" className="fill-card stroke-primary" strokeWidth="2" />
                
                <circle cx="250" cy="100" r="4" className="fill-primary" />
                <circle cx="350" cy="200" r="4" className="fill-primary" />
              </svg>
            </motion.div>
          </div>
        </section>

        {/* 3. Trust strip */}
        <section className="border-y border-border/50 bg-muted/20 py-10 overflow-hidden">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="flex items-center gap-3"><FaMicrosoft className="w-8 h-8" /><span className="font-semibold text-lg tracking-tight">Azure</span></div>
              <div className="flex items-center gap-3"><FaAws className="w-8 h-8" /><span className="font-semibold text-lg tracking-tight">AWS</span></div>
              <div className="flex items-center gap-3"><SiKubernetes className="w-8 h-8" /><span className="font-semibold text-lg tracking-tight">Kubernetes</span></div>
              <div className="flex items-center gap-3"><SiTerraform className="w-8 h-8" /><span className="font-semibold text-lg tracking-tight">Terraform</span></div>
              <div className="flex items-center gap-3"><SiDocker className="w-8 h-8" /><span className="font-semibold text-lg tracking-tight">Docker</span></div>
              <div className="flex items-center gap-3"><SiGithubactions className="w-8 h-8" /><span className="font-semibold text-lg tracking-tight">GitHub</span></div>
              <div className="flex items-center gap-3"><SiGitlab className="w-8 h-8" /><span className="font-semibold text-lg tracking-tight">GitLab</span></div>
            </div>
          </div>
        </section>

        {/* 4. Services */}
        <section id="services" className="py-24 md:py-32">
          <div className="container mx-auto px-6 max-w-7xl">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={FADE_UP}
              className="max-w-2xl mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">Core Services</h2>
              <p className="text-muted-foreground text-lg">We focus on what we know best. No vanity metrics, no consulting fluff. Just solid engineering that scales.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              {/* Azure */}
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={FADE_UP}
                className="bg-card border border-border p-8 rounded-xl hover:border-primary/50 transition-colors"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <FaMicrosoft className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Azure Cloud</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <span className="text-white font-medium block mb-1">Problem</span>
                    <span className="text-muted-foreground">Cloud migrations and landing zones done wrong create security gaps, runaway costs, and rework.</span>
                  </div>
                  <div>
                    <span className="text-white font-medium block mb-1">Deliverables</span>
                    <span className="text-muted-foreground">Landing zone design, subscription governance, Azure Policy baselines, cost dashboards, migration playbooks.</span>
                  </div>
                  <div>
                    <span className="text-white font-medium block mb-1">Tools</span>
                    <span className="text-muted-foreground">Azure Resource Manager, Bicep, Azure Policy, Cost Management, Defender for Cloud.</span>
                  </div>
                  <div className="pt-4 mt-4 border-t border-border">
                    <span className="text-primary font-medium block mb-1">Outcome</span>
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
                className="bg-card border border-border p-8 rounded-xl hover:border-primary/50 transition-colors"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <FaAws className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">AWS Cloud</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <span className="text-white font-medium block mb-1">Problem</span>
                    <span className="text-muted-foreground">AWS accounts grow organically and become ungovernable — sprawling IAM, no cost visibility, no guardrails.</span>
                  </div>
                  <div>
                    <span className="text-white font-medium block mb-1">Deliverables</span>
                    <span className="text-muted-foreground">Well-Architected reviews, account structure design, FinOps dashboards, scaling playbooks, security baselines.</span>
                  </div>
                  <div>
                    <span className="text-white font-medium block mb-1">Tools</span>
                    <span className="text-muted-foreground">AWS Organizations, Control Tower, CloudFormation, AWS Cost Explorer, GuardDuty.</span>
                  </div>
                  <div className="pt-4 mt-4 border-t border-border">
                    <span className="text-primary font-medium block mb-1">Outcome</span>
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
                className="bg-card border border-border p-8 rounded-xl hover:border-primary/50 transition-colors"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <SiTerraform className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">DevOps</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <span className="text-white font-medium block mb-1">Problem</span>
                    <span className="text-muted-foreground">Manual infrastructure provisioning and no observability slow down teams and hide incidents until they become outages.</span>
                  </div>
                  <div>
                    <span className="text-white font-medium block mb-1">Deliverables</span>
                    <span className="text-muted-foreground">Infrastructure as Code (Terraform modules, Bicep), Kubernetes cluster setup, monitoring/alerting stack, SRE runbooks.</span>
                  </div>
                  <div>
                    <span className="text-white font-medium block mb-1">Tools</span>
                    <span className="text-muted-foreground">Terraform, Bicep, Kubernetes, Prometheus, Grafana, PagerDuty, Datadog.</span>
                  </div>
                  <div className="pt-4 mt-4 border-t border-border">
                    <span className="text-primary font-medium block mb-1">Outcome</span>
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
                className="bg-card border border-border p-8 rounded-xl hover:border-primary/50 transition-colors"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <SiGithubactions className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">CI/CD</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <span className="text-white font-medium block mb-1">Problem</span>
                    <span className="text-muted-foreground">Slow, manual release processes block engineering velocity and introduce risk at every deploy.</span>
                  </div>
                  <div>
                    <span className="text-white font-medium block mb-1">Deliverables</span>
                    <span className="text-muted-foreground">Pipeline design and implementation, environment promotion workflows, release automation, zero-downtime deployment strategies.</span>
                  </div>
                  <div>
                    <span className="text-white font-medium block mb-1">Tools</span>
                    <span className="text-muted-foreground">GitHub Actions, Azure DevOps, GitLab CI, ArgoCD, Helm.</span>
                  </div>
                  <div className="pt-4 mt-4 border-t border-border">
                    <span className="text-primary font-medium block mb-1">Outcome</span>
                    <span className="text-white">Ship faster with confidence — automated, repeatable, auditable releases.</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 8. Stats band */}
        <section className="bg-primary py-16">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-primary-foreground/20 text-center">
              <div className="px-4">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">40%</div>
                <div className="text-primary-foreground/80 text-sm font-medium">Average cloud cost reduction in first 6 months</div>
              </div>
              <div className="px-4">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">99.9%</div>
                <div className="text-primary-foreground/80 text-sm font-medium">Uptime targets across managed infrastructure</div>
              </div>
              <div className="px-4">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">3&times;</div>
                <div className="text-primary-foreground/80 text-sm font-medium">Faster deployment cycles after CI/CD implementation</div>
              </div>
              <div className="px-4">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">50+</div>
                <div className="text-primary-foreground/80 text-sm font-medium">Cloud environments designed and operated</div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Approach */}
        <section id="approach" className="py-24 md:py-32 bg-muted/10">
          <div className="container mx-auto px-6 max-w-7xl">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={FADE_UP}
              className="max-w-2xl mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">Our Approach</h2>
              <p className="text-muted-foreground text-lg">Predictable, structured, and entirely documented. We do not work in silos.</p>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-8 relative">
              <div className="hidden md:block absolute top-6 left-12 right-12 h-px bg-border z-0"></div>
              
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
                  className="relative z-10"
                >
                  <div className="w-12 h-12 rounded-full bg-card border-2 border-primary text-primary flex items-center justify-center font-bold mb-6">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Why Nisara */}
        <section id="why-nisara" className="py-24 md:py-32">
          <div className="container mx-auto px-6 max-w-7xl">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={FADE_UP}
              className="max-w-2xl mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">Why Nisara</h2>
              <p className="text-muted-foreground text-lg">We are engineers first. We value working systems over presentations.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <h3 className="text-lg font-bold text-white mb-2">Senior-only engineers</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">No juniors are staffed on your project. Every engineer has 6+ years of production cloud experience.</p>
              </motion.div>
              <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }}>
                <h3 className="text-lg font-bold text-white mb-2">Dual-certified</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">Azure and AWS certified. We know both ecosystems and can give you an honest recommendation.</p>
              </motion.div>
              <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.2 }}>
                <h3 className="text-lg font-bold text-white mb-2">Security-first</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">We design security controls into the architecture from day one — IAM, network segmentation, secrets management, audit logging.</p>
              </motion.div>
              <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.3 }}>
                <h3 className="text-lg font-bold text-white mb-2">Transparent pricing</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">Fixed-scope engagements with clear deliverables. No open-ended time-and-materials billing.</p>
              </motion.div>
              <motion.div variants={FADE_UP} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.4 }}>
                <h3 className="text-lg font-bold text-white mb-2">Outcome-focused</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">We measure success by your RTO, cost reduction, and deployment frequency — not hours billed.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 7. Industries */}
        <section id="industries" className="py-24 md:py-32 border-t border-border/50">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid md:grid-cols-12 gap-12">
              <div className="md:col-span-4">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">Industries</h2>
                <p className="text-muted-foreground">Architectures tailored to specific regulatory and scaling requirements.</p>
              </div>
              <div className="md:col-span-8 grid sm:grid-cols-2 gap-8">
                <div className="p-6 bg-card rounded-lg border border-border">
                  <h3 className="text-white font-bold mb-2">SaaS scale-ups</h3>
                  <p className="text-sm text-muted-foreground">Multi-tenant architecture, auto-scaling, cost allocation by customer.</p>
                </div>
                <div className="p-6 bg-card rounded-lg border border-border">
                  <h3 className="text-white font-bold mb-2">Fintech</h3>
                  <p className="text-sm text-muted-foreground">PCI-DSS-ready environments, secrets management, audit trails, high-availability deployments.</p>
                </div>
                <div className="p-6 bg-card rounded-lg border border-border">
                  <h3 className="text-white font-bold mb-2">E-commerce</h3>
                  <p className="text-sm text-muted-foreground">Peak-traffic scaling, zero-downtime releases, CDN and caching architecture.</p>
                </div>
                <div className="p-6 bg-card rounded-lg border border-border">
                  <h3 className="text-white font-bold mb-2">Healthcare</h3>
                  <p className="text-sm text-muted-foreground">HIPAA-aligned infrastructure, data residency controls, encryption at rest and in transit.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9 & 10. CTA & Contact */}
        <section id="contact" className="py-24 md:py-32 bg-card border-t border-border">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Let's talk about your infrastructure.</h2>
                <p className="text-xl text-muted-foreground mb-10">Tell us where you are. We'll tell you what we'd do.</p>
                
                <div className="space-y-6 text-muted-foreground">
                  <div>
                    <span className="block text-white font-medium mb-1">Email</span>
                    <a href="mailto:info@nisaraconsulting.com" className="hover:text-primary transition-colors">info@nisaraconsulting.com</a>
                  </div>
                  <div>
                    <span className="block text-white font-medium mb-1">Location</span>
                    <p>Hyderabad, Telangana, India</p>
                  </div>
                </div>
              </div>

              <div className="bg-background p-8 rounded-xl border border-border">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-white">Name</label>
                      <input id="name" type="text" className="w-full bg-card border border-border rounded-md px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-primary/50" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-white">Work Email</label>
                      <input id="email" type="email" className="w-full bg-card border border-border rounded-md px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-primary/50" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="company" className="text-sm font-medium text-white">Company</label>
                    <input id="company" type="text" className="w-full bg-card border border-border rounded-md px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-white">Message</label>
                    <textarea id="message" rows={4} className="w-full bg-card border border-border rounded-md px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"></textarea>
                  </div>
                  
                  <button type="submit" className="w-full py-4 text-base font-medium text-white bg-primary hover:bg-primary/90 rounded-md transition-colors">
                    Book a free consultation
                  </button>
                  <p className="text-center text-xs text-muted-foreground mt-4">No sales pitch. Just an honest technical conversation.</p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. Footer */}
      <footer className="bg-background border-t border-border py-12 md:py-16">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 lg:col-span-2">
              <Link href="/" className="text-xl font-bold tracking-tight text-white flex items-center gap-2 mb-4">
                <span className="w-3 h-3 rounded-full bg-primary"></span>
                Nisara
              </Link>
              <p className="text-sm text-muted-foreground max-w-xs">
                Cloud & DevOps Consulting. Building reliable, secure, cost-efficient infrastructure.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><button onClick={() => scrollTo('approach')} className="hover:text-primary transition-colors">Approach</button></li>
                <li><button onClick={() => scrollTo('why-nisara')} className="hover:text-primary transition-colors">Why Nisara</button></li>
                <li><button onClick={() => scrollTo('industries')} className="hover:text-primary transition-colors">Industries</button></li>
                <li><button onClick={() => scrollTo('contact')} className="hover:text-primary transition-colors">Contact</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4">Services</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><span className="hover:text-primary transition-colors cursor-default">Azure Cloud</span></li>
                <li><span className="hover:text-primary transition-colors cursor-default">AWS Cloud</span></li>
                <li><span className="hover:text-primary transition-colors cursor-default">DevOps</span></li>
                <li><span className="hover:text-primary transition-colors cursor-default">CI/CD</span></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4">Contact</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="mailto:info@nisaraconsulting.com" className="hover:text-primary transition-colors">info@nisaraconsulting.com</a></li>
                <li>Hyderabad, Telangana, India</li>
                <li><a href="#" className="hover:text-primary transition-colors">LinkedIn</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">© 2026 Nisara. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}