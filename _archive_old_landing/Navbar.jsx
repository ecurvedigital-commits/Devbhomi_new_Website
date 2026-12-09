import { useState, useEffect } from "react";
import { Phone, ArrowRight, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("solutions");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "solutions", label: "Solutions", href: "#solutions", badge: "Cloud" },
    { id: "features", label: "Features", href: "#features" },
    { id: "why-us", label: "Why Dev Bhomi", href: "#why-us" },
    { id: "pricing", label: "Pricing", href: "#pricing" },
    { id: "faq", label: "FAQ", href: "#faq" },
  ];

  // Highlight the nav item for the section currently in view
  useEffect(() => {
    const ids = ["solutions", "features", "why-us", "pricing", "faq"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActiveTab(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-3 sm:py-4 px-4 sm:px-8">
      {/* Main Navbar Card */}
      <div
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? "bg-[#FAF7F2]/95 backdrop-blur-md border border-[#E8DACB] shadow-[0_10px_30px_rgba(42,24,14,0.06)] py-3 px-5 sm:px-6"
            : "bg-[#FAF7F2]/80 backdrop-blur-sm border border-[#EFE4DA] shadow-[0_4px_20px_rgba(42,24,14,0.03)] py-3.5 px-6 sm:px-7"
        }`}
      >
        <div className="flex items-center justify-between gap-6">
          {/* Professional Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-xl bg-[#2A180E] flex items-center justify-center text-[#F5EBE1] shadow-md shadow-[#2A180E]/15 group-hover:bg-[#3D2315] transition-all duration-300">
              {/* Minimalist Geometric ERP Icon */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-5 h-5 text-[#E6C29D]"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16.5 9.4 7.55 4.24a1.78 1.78 0 0 0-2.5 1.55v12.42a1.78 1.78 0 0 0 2.5 1.55L16.5 14.6a1.78 1.78 0 0 0 0-3.2z" />
                <path d="M21 7v10" />
              </svg>
            </div>

            <div className="flex flex-col">
              <span className="text-[17px] font-extrabold tracking-tight text-[#2A180E] leading-tight">
                Dev Bhomi
              </span>
              <span className="text-[10px] tracking-wider uppercase font-semibold text-[#8B644A]">
                Enterprise Cloud
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveTab(item.id)}
                className={`relative px-4 py-2 text-[13.5px] font-medium rounded-xl transition-all duration-200 flex items-center gap-2 ${
                  activeTab === item.id
                    ? "text-[#2A180E] bg-[#EFE5DB] font-semibold"
                    : "text-[#6E5443] hover:text-[#2A180E] hover:bg-[#F4ECE3]"
                }`}
              >
                {item.label}
                {item.badge && (
                  <span className="px-2 py-0.5 text-[9.5px] font-bold tracking-wider uppercase bg-[#B26E3C]/15 text-[#915426] border border-[#B26E3C]/20 rounded-md">
                    {item.badge}
                  </span>
                )}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            {/* Phone Support Pill */}
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2.5 text-xs font-semibold text-[#573F30] hover:text-[#2A180E] px-3.5 py-2.5 rounded-xl border border-transparent hover:border-[#E8DACB] hover:bg-[#FAF4ED] transition-all duration-200"
            >
              <Phone className="w-3.5 h-3.5 text-[#B26E3C]" />
              <span>+91 98765 43210</span>
            </a>

            {/* Book Demo Button */}
            <a
              href="#demo"
              className="group inline-flex items-center gap-2 bg-[#2A180E] hover:bg-[#3E2415] active:scale-[0.98] text-[#FAF7F2] font-semibold text-xs px-5 py-2.5 rounded-xl shadow-md shadow-[#2A180E]/15 transition-all duration-200"
            >
              <span>Book Demo</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#E6C29D] group-hover:translate-x-0.5 transition-transform duration-200" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-[#2A180E] hover:bg-[#EFE5DB] transition-colors"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          mobileMenuOpen
            ? "max-h-[460px] opacity-100 mt-2"
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="bg-[#FAF7F2] border border-[#E8DACB] rounded-2xl p-4 shadow-xl flex flex-col gap-1">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                activeTab === item.id
                  ? "bg-[#EFE5DB] text-[#2A180E] font-semibold"
                  : "text-[#6E5443] hover:bg-[#F4ECE3] hover:text-[#2A180E]"
              }`}
            >
              <span>{item.label}</span>
              {item.badge && (
                <span className="px-2 py-0.5 text-[9px] font-bold uppercase bg-[#B26E3C]/15 text-[#915426] border border-[#B26E3C]/20 rounded-md">
                  {item.badge}
                </span>
              )}
            </a>
          ))}

          <div className="pt-3 mt-2 border-t border-[#E8DACB] flex flex-col gap-2.5">
            <a
              href="tel:+919876543210"
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-[#2A180E] bg-[#EFE5DB] font-semibold text-sm"
            >
              <Phone className="w-4 h-4 text-[#B26E3C]" />
              <span>+91 98765 43210</span>
            </a>

            <a
              href="#demo"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3 bg-[#2A180E] hover:bg-[#3E2415] text-[#FAF7F2] font-semibold rounded-xl text-sm flex items-center justify-center gap-2 shadow-md shadow-[#2A180E]/15"
            >
              <span>Book Instant Demo</span>
              <ArrowRight className="w-4 h-4 text-[#E6C29D]" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
