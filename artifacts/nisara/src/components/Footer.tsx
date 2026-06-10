import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-[#060810] border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Top gradient line */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-500/40 to-transparent mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Company */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 rounded-sm bg-gradient-to-br from-blue-500 to-cyan-400" />
              <span className="text-xl font-bold font-sans text-white tracking-tight">Nisara</span>
            </div>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <Link href="/about"><span className="hover:text-blue-400 transition-colors cursor-pointer">About</span></Link>
              </li>
              <li>
                <Link href="/case-studies"><span className="hover:text-blue-400 transition-colors cursor-pointer">Case Studies</span></Link>
              </li>
              <li>
                <Link href="/contact"><span className="hover:text-blue-400 transition-colors cursor-pointer">Contact</span></Link>
              </li>
              <li className="pt-4 text-slate-300">info@nisaraconsulting.com</li>
              <li className="text-slate-500">Hyderabad, Telangana, India</li>
            </ul>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <Link href="/services/azure"><span className="hover:text-blue-400 transition-colors cursor-pointer">Azure Cloud</span></Link>
              </li>
              <li>
                <Link href="/services/aws"><span className="hover:text-blue-400 transition-colors cursor-pointer">AWS Cloud</span></Link>
              </li>
              <li>
                <Link href="/services/devops"><span className="hover:text-blue-400 transition-colors cursor-pointer">DevOps Engineering</span></Link>
              </li>
              <li>
                <Link href="/services/cicd"><span className="hover:text-blue-400 transition-colors cursor-pointer">CI/CD & Automation</span></Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Technologies */}
          <div>
            <h4 className="text-white font-semibold mb-6">Technologies</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>Terraform</li>
              <li>Kubernetes</li>
              <li>Docker</li>
              <li>GitHub Actions</li>
              <li>Azure DevOps</li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div>
            <h4 className="text-white font-semibold mb-6">Connect</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">LinkedIn</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">GitHub</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">Twitter/X</a>
              </li>
              <li>
                <a href="mailto:info@nisaraconsulting.com" className="hover:text-blue-400 transition-colors">Email</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 border-t border-border/50 text-center flex flex-col md:flex-row justify-center items-center gap-4 text-xs text-muted-foreground">
          <span>&copy; 2026 Nisara Consulting. All rights reserved.</span>
          <span className="hidden md:inline">|</span>
          <a href="#" className="hover:text-slate-300">Privacy Policy</a>
          <span className="hidden md:inline">|</span>
          <a href="#" className="hover:text-slate-300">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}