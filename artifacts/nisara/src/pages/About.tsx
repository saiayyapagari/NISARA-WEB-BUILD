import { Link } from "wouter";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="bg-[#0A0E1A] min-h-screen">
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-4xl">
          {/* Breadcrumb */}
          <div className="text-sm text-slate-500 mb-8 font-medium">
            <Link href="/"><span className="hover:text-slate-300 transition-colors cursor-pointer">Home</span></Link>
            <span className="mx-2">→</span>
            <span className="text-slate-300">About</span>
          </div>

          <motion.h1 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1]"
          >
            We're engineers who build the infrastructure we wish our clients had from day one.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-slate-400 mt-8 leading-relaxed"
          >
            Founded in 2026, Nisara Consulting is a team of 13 cloud and DevOps specialists based in Hyderabad, Telangana. We work with technology companies — startups to mid-market — who need senior cloud expertise without a full in-house platform team.
          </motion.p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="space-y-8 text-lg text-slate-300 leading-relaxed">
            <p>
              Nisara started with a simple observation: most cloud consulting projects fail not because of technical complexity, but because of bad process. Requirements drift, delivery slips, and the client ends up with infrastructure they don't fully understand. We built Nisara to work differently — smaller teams, tighter scope, complete documentation.
            </p>
            <p>
              Every engagement starts with a written assessment. We produce architecture decision records, not slide decks. We write the Terraform modules, run the Kubernetes clusters, and hand over runbooks your team can actually use. When we leave, you should be able to operate your infrastructure without us.
            </p>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-24 bg-[#0d1224] border-y border-border">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-white tracking-tight">Our Leadership</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#0A0E1A] p-8 rounded-2xl border border-border text-center">
              <div className="w-24 h-24 mx-auto bg-blue-900 text-blue-200 flex items-center justify-center text-2xl font-bold rounded-full mb-6">
                RS
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Rahul Sharma</h3>
              <p className="text-sm text-blue-400 font-medium mb-4">Co-Founder & Cloud Architect</p>
              <a href="#" className="text-slate-500 hover:text-slate-300 transition-colors text-sm">LinkedIn Profile</a>
            </div>

            <div className="bg-[#0A0E1A] p-8 rounded-2xl border border-border text-center">
              <div className="w-24 h-24 mx-auto bg-cyan-900 text-cyan-200 flex items-center justify-center text-2xl font-bold rounded-full mb-6">
                PN
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Priya Nair</h3>
              <p className="text-sm text-cyan-400 font-medium mb-4">Co-Founder & DevOps Lead</p>
              <a href="#" className="text-slate-500 hover:text-slate-300 transition-colors text-sm">LinkedIn Profile</a>
            </div>

            <div className="bg-[#0A0E1A] p-8 rounded-2xl border border-border text-center">
              <div className="w-24 h-24 mx-auto bg-indigo-900 text-indigo-200 flex items-center justify-center text-2xl font-bold rounded-full mb-6">
                AM
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Arjun Mehta</h3>
              <p className="text-sm text-indigo-400 font-medium mb-4">Co-Founder & Infrastructure Engineer</p>
              <a href="#" className="text-slate-500 hover:text-slate-300 transition-colors text-sm">LinkedIn Profile</a>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-white tracking-tight">How We Work</h2>
            <div className="h-0.5 w-12 bg-blue-500 mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border border-border rounded-xl bg-[#0d1224]">
              <h3 className="text-lg font-bold text-white mb-3">Engineering Excellence</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                We hold our work to production standards. No quick fixes that become technical debt.
              </p>
            </div>
            <div className="p-6 border border-border rounded-xl bg-[#0d1224]">
              <h3 className="text-lg font-bold text-white mb-3">Client Partnership</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                We work as an extension of your team — your Slack, your standups, your incident response.
              </p>
            </div>
            <div className="p-6 border border-border rounded-xl bg-[#0d1224]">
              <h3 className="text-lg font-bold text-white mb-3">Transparent Communication</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Weekly written updates. No surprises on scope, timeline, or cost.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-t border-border bg-[#060810] py-12">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="flex flex-wrap justify-between gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-white mb-1">13</div>
              <div className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Engineers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">4</div>
              <div className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Cloud Certifications</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">50+</div>
              <div className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Environments Delivered</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">2026</div>
              <div className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Founded</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}