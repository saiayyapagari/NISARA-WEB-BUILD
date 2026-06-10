import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0A0E1A]/90 backdrop-blur-md border-b border-border py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="w-2 h-2 rounded-sm bg-gradient-to-br from-blue-500 to-cyan-400" />
            <span className="text-xl font-bold font-sans text-white tracking-tight">Nisara</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <Link href="/">
            <span className="hover:text-white transition-colors cursor-pointer">Home</span>
          </Link>
          <Link href="/about">
            <span className="hover:text-white transition-colors cursor-pointer">About</span>
          </Link>
          
          {/* Services Dropdown */}
          <div 
            className="relative h-10 flex items-center"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <span className="hover:text-white transition-colors cursor-pointer flex items-center gap-1">
              Services
            </span>
            
            {dropdownOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-64 z-50">
                <div className="bg-[#0d1224] border border-border rounded-xl p-4 shadow-xl flex flex-col gap-2">
                  <Link href="/services/azure">
                    <span className="block px-3 py-2 hover:bg-white/5 rounded-lg text-slate-300 hover:text-white transition-colors cursor-pointer">Azure Cloud</span>
                  </Link>
                  <Link href="/services/aws">
                    <span className="block px-3 py-2 hover:bg-white/5 rounded-lg text-slate-300 hover:text-white transition-colors cursor-pointer">AWS Cloud</span>
                  </Link>
                  <Link href="/services/devops">
                    <span className="block px-3 py-2 hover:bg-white/5 rounded-lg text-slate-300 hover:text-white transition-colors cursor-pointer">DevOps Engineering</span>
                  </Link>
                  <Link href="/services/cicd">
                    <span className="block px-3 py-2 hover:bg-white/5 rounded-lg text-slate-300 hover:text-white transition-colors cursor-pointer">CI/CD & Automation</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link href="/case-studies">
            <span className="hover:text-white transition-colors cursor-pointer">Case Studies</span>
          </Link>
          <Link href="/contact">
            <span className="hover:text-white transition-colors cursor-pointer">Contact</span>
          </Link>
        </nav>

        <div className="hidden md:block">
          <Link href="/contact">
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-sm font-semibold px-4 py-2 rounded-md transition-all shadow-[0_0_20px_rgba(59,130,246,0.35)] hover:shadow-[0_0_30px_rgba(59,130,246,0.55)] cursor-pointer inline-block">
              Book a Call
            </span>
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#0A0E1A] border-b border-border shadow-xl">
          <div className="flex flex-col p-6 space-y-4 text-sm font-medium text-slate-300">
            <Link href="/"><span className="block py-2 border-b border-border/50">Home</span></Link>
            <Link href="/about"><span className="block py-2 border-b border-border/50">About</span></Link>
            <div className="py-2 border-b border-border/50">
              <span className="block mb-2 text-white">Services</span>
              <div className="flex flex-col pl-4 space-y-2 border-l-2 border-border ml-2">
                <Link href="/services/azure"><span className="block py-1">Azure Cloud</span></Link>
                <Link href="/services/aws"><span className="block py-1">AWS Cloud</span></Link>
                <Link href="/services/devops"><span className="block py-1">DevOps Engineering</span></Link>
                <Link href="/services/cicd"><span className="block py-1">CI/CD & Automation</span></Link>
              </div>
            </div>
            <Link href="/case-studies"><span className="block py-2 border-b border-border/50">Case Studies</span></Link>
            <Link href="/contact"><span className="block py-2">Contact</span></Link>
            <Link href="/contact">
              <span className="bg-blue-600 text-white text-center py-3 rounded-md mt-4 block">
                Book a Call
              </span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}