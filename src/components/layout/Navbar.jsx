import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, ArrowRight, Menu, X, ChevronDown } from "lucide-react";
import Logo from "./Logo";
import { NAV, SOLUTIONS, MORE_SERVICES, RESOURCES, CONTACT, TONES } from "../../data/site";

const linkBase = "relative px-3.5 py-2 text-[13.5px] font-medium rounded-xl transition-all duration-200 flex items-center gap-1.5";
const linkIdle = "text-bean hover:text-mocha hover:bg-[#EDF4FD]";
const linkActive = "text-mocha bg-[#E3EEFB] font-semibold";

const MenuLink = ({ s, onNavigate, compact }) => (
  <Link
    to={s.path}
    onClick={onNavigate}
    className={`group flex items-center gap-3.5 rounded-xl hover:bg-latte/70 transition-colors ${compact ? "p-2.5" : "p-3"}`}
  >
    <span className={`rounded-xl flex items-center justify-center shrink-0 ${TONES[s.tone].icon} ${compact ? "w-9 h-9" : "w-10 h-10"}`}>
      <s.icon className={compact ? "w-4.5 h-4.5" : "w-5 h-5"} />
    </span>
    <span className="min-w-0">
      <span className="block text-sm font-bold text-mocha">{s.label || s.name}</span>
      <span className="block text-xs text-bean">{s.tagline}</span>
    </span>
    <ArrowRight className="w-4 h-4 ml-auto shrink-0 text-caramel opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition" />
  </Link>
);

const MenuFooter = ({ to, label, onNavigate }) => (
  <Link
    to={to}
    onClick={onNavigate}
    className="mt-1 flex items-center justify-between px-3 py-2.5 rounded-xl bg-latte/60 text-xs font-bold text-roast hover:bg-latte transition-colors"
  >
    {label} <ArrowRight className="w-3.5 h-3.5 text-caramel" />
  </Link>
);

const SolutionsMenu = ({ onNavigate }) => (
  <div className="w-[700px] bg-foam border border-sand rounded-2xl p-2.5 shadow-[0_24px_60px_rgba(11,37,69,0.14)]">
    <div className="grid grid-cols-[1.15fr_1fr] gap-2">
      <div>
        <p className="px-3 pt-2 pb-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-bean/70">Solutions</p>
        {SOLUTIONS.map((s) => <MenuLink key={s.path} s={s} onNavigate={onNavigate} />)}
      </div>
      <div className="rounded-xl bg-latte/40 p-1.5">
        <p className="px-3 pt-2 pb-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-bean/70">Tally & data services</p>
        {MORE_SERVICES.map((s) => <MenuLink key={s.path} s={s} onNavigate={onNavigate} compact />)}
      </div>
    </div>
    <MenuFooter to="/services" label="View all services" onNavigate={onNavigate} />
  </div>
);

const ResourcesMenu = ({ onNavigate }) => (
  <div className="w-[380px] bg-foam border border-sand rounded-2xl p-2.5 shadow-[0_24px_60px_rgba(11,37,69,0.14)]">
    {RESOURCES.map((s) => <MenuLink key={s.path} s={s} onNavigate={onNavigate} compact />)}
  </div>
);

const MENUS = { solutions: SolutionsMenu, resources: ResourcesMenu };
const MOBILE_LINKS = { solutions: [...SOLUTIONS, ...MORE_SERVICES], resources: RESOURCES };
const RESOURCE_PATHS = RESOURCES.map((r) => r.path);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(null);
  const closeTimer = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the route changes
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMenuOpen(null);
    setMobileOpen(false);
  }

  const openMenu = (name) => {
    clearTimeout(closeTimer.current);
    setMenuOpen(name);
  };
  const closeMenu = () => {
    closeTimer.current = setTimeout(() => setMenuOpen(null), 120);
  };

  const isActive = (menu) =>
    menu === "solutions"
      ? pathname.startsWith("/solutions") || pathname.startsWith("/tally") || pathname === "/services"
      : RESOURCE_PATHS.some((p) => pathname.startsWith(p));

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top bar */}
      <div
        className={`bg-mocha text-sand/80 text-[12px] overflow-hidden transition-all duration-300 ${scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
          }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-2 flex items-center justify-center sm:justify-between gap-4">
          <p className="truncate">
            <span className="text-honey font-semibold">Authorised Partner</span> for Tally, Vtiger CRM, Keka HRMS and more
          </p>
          <Link to="/contact" className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-cream hover:text-honey transition shrink-0">
            Contact us <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <div className="px-4 sm:px-8 py-3">
        <div
          className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 py-3 px-5 sm:px-6 ${scrolled
            ? "bg-[#FFFFFF]/95 backdrop-blur-md border border-[#D6E4F5] shadow-[0_10px_30px_rgba(11,37,69,0.06)]"
            : "bg-[#FFFFFF]/85 backdrop-blur-sm border border-[#DCE8F7] shadow-[0_4px_20px_rgba(11,37,69,0.03)]"
            }`}
        >
          <div className="flex items-center justify-between gap-4">
            <Logo />

            {/* Desktop navigation */}
            <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main">
              {NAV.map((item) =>
                item.menu ? (
                  <div key={item.label} className="relative" onMouseEnter={() => openMenu(item.menu)} onMouseLeave={closeMenu}>
                    <button
                      type="button"
                      onClick={() => setMenuOpen((o) => (o === item.menu ? null : item.menu))}
                      aria-expanded={menuOpen === item.menu}
                      aria-haspopup="true"
                      className={`${linkBase} ${isActive(item.menu) ? linkActive : linkIdle}`}
                    >
                      {item.label}
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${menuOpen === item.menu ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                      {menuOpen === item.menu && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.18 }}
                          className={`absolute top-full pt-3 ${item.menu === "solutions" ? "left-0 -translate-x-1/3" : "left-1/2 -translate-x-1/2"}`}
                        >
                          {(() => {
                            const Menu = MENUS[item.menu];
                            return <Menu onNavigate={() => setMenuOpen(null)} />;
                          })()}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkIdle}`}
                  >
                    {item.label}
                  </NavLink>
                )
              )}
            </nav>

            <div className="hidden md:flex items-center gap-2 shrink-0">
              <a
                href={CONTACT.phoneHref}
                className="hidden xl:flex items-center gap-2 text-xs font-semibold text-[#2E4A6E] hover:text-mocha px-3 py-2.5 rounded-xl hover:bg-[#EEF5FD] transition-all"
              >
                <Phone className="w-3.5 h-3.5 text-caramel" />
                {CONTACT.phone}
              </a>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 bg-mocha hover:bg-[#133A6B] active:scale-[0.98] text-[#FFFFFF] font-semibold text-xs px-5 py-2.5 rounded-xl shadow-md shadow-mocha/15 transition-all"
              >
                Get Consultation
                <ArrowRight className="w-3.5 h-3.5 text-[#9CCBFF] group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="lg:hidden p-2 rounded-xl text-mocha hover:bg-[#E3EEFB] transition-colors"
              aria-label="Toggle navigation"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <div
          className={`lg:hidden max-w-7xl mx-auto transition-all duration-300 ease-in-out overflow-hidden ${mobileOpen ? "max-h-[80vh] opacity-100 mt-2" : "max-h-0 opacity-0 pointer-events-none"
            }`}
        >
          <div className="bg-[#FFFFFF] border border-[#D6E4F5] rounded-2xl p-4 shadow-xl flex flex-col gap-1 max-h-[75vh] overflow-y-auto">
            {NAV.map((item) =>
              item.menu ? (
                <div key={item.label}>
                  <button
                    onClick={() => setMobileMenu((o) => (o === item.menu ? null : item.menu))}
                    aria-expanded={mobileMenu === item.menu}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium ${isActive(item.menu) ? "bg-[#E3EEFB] text-mocha font-semibold" : "text-bean hover:bg-[#EDF4FD]"
                      }`}
                  >
                    {item.label}
                    <ChevronDown className={`w-4 h-4 transition-transform ${mobileMenu === item.menu ? "rotate-180" : ""}`} />
                  </button>
                  {mobileMenu === item.menu && (
                    <div className="pl-3 py-1 space-y-0.5">
                      {MOBILE_LINKS[item.menu].map((s) => (
                        <Link key={s.path} to={s.path} className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#EDF4FD]">
                          <s.icon className={`w-4 h-4 shrink-0 ${TONES[s.tone].text}`} />
                          <span className="text-sm text-roast">
                            <span className="font-semibold">{s.name}</span>
                            <span className="text-bean">: {s.tagline}</span>
                          </span>
                        </Link>
                      ))}
                      {item.menu === "solutions" && (
                        <Link to="/services" className="block px-3 py-2.5 text-xs font-bold text-caramel">
                          View all services →
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-sm font-medium transition-colors ${isActive ? "bg-[#E3EEFB] text-mocha font-semibold" : "text-bean hover:bg-[#EDF4FD] hover:text-mocha"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
            <div className="pt-3 mt-2 border-t border-[#D6E4F5] flex flex-col gap-2.5">
              <a href={CONTACT.phoneHref} className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-mocha bg-[#E3EEFB] font-semibold text-sm">
                <Phone className="w-4 h-4 text-caramel" />
                {CONTACT.phone}
              </a>
              <Link
                to="/contact"
                className="w-full py-3 bg-mocha hover:bg-[#133A6B] text-[#FFFFFF] font-semibold rounded-xl text-sm flex items-center justify-center gap-2 shadow-md"
              >
                Get Consultation <ArrowRight className="w-4 h-4 text-[#9CCBFF]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
