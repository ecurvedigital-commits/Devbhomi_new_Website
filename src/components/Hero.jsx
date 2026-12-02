import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  PhoneCall,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Lock,
  Layers,
} from "lucide-react";

const slides = [
  {
    bgBuilding:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2560&q=100",
    badge: "Official TallyPrime 4.1 Deployment Partner",
    tagline: "Ultra-Fast ERP Cloud",
    title: "Empower Your Accounting With",
    highlight: "High-Speed Cloud ERP.",
    description:
      "Seamlessly synchronize multiple branches, experience zero-latency remote ledger entries, and run your business effortlessly on enterprise-grade high-speed servers.",
    tallyScreen:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=100",
    screenTag: "Gateway of Tally — Multi-Branch Balance Sheet",
    subBadge: "0.38s Ultra Sync",
  },
  {
    bgBuilding:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=2560&q=100",
    badge: "Enterprise Multi-Branch Hosting",
    tagline: "Remote Access 24/7",
    title: "Work From Anywhere on",
    highlight: "Any Device, Anytime.",
    description:
      "Access your centralized Tally company data safely from Windows, Mac, tablet, or mobile — backed by automated hourly cloud backups and guaranteed 99.98% uptime.",
    tallyScreen:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=100",
    screenTag: "Live Cloud Ledger & Cash Flow Monitor",
    subBadge: "99.98% Uptime SLA",
  },
  {
    bgBuilding:
      "https://images.unsplash.com/photo-1554435493-93422e8220c8?auto=format&fit=crop&w=2560&q=100",
    badge: "Compliance & Automation Hub",
    tagline: "1-Click GST Suite",
    title: "Instant e-Invoicing &",
    highlight: "Smart WhatsApp Alerts.",
    description:
      "Generate e-Way bills in a single click, automatically deliver invoices to clients via WhatsApp, and eliminate manual balance reconciliation forever.",
    tallyScreen:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1600&q=100",
    screenTag: "Automated e-Way Bill & WhatsApp Dispatch",
    subBadge: "1-Click GST Ready",
  },
  {
    bgBuilding:
      "https://images.unsplash.com/photo-1504788455792-032f4ea8ce5e?auto=format&fit=crop&w=2560&q=100",
    badge: "Military-Grade Cloud Vault",
    tagline: "Automated Backup",
    title: "Defend Your Financial Data with",
    highlight: "Multi-Tier Cloud Security.",
    description:
      "Zero risk of ransomware, automatic hourly encrypted cloud backups, and dedicated user-permission controls engineered to keep corporate ledgers fully secure.",
    tallyScreen:
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1600&q=100",
    screenTag: "AES-256 Cloud Backup & Access Audit Vault",
    subBadge: "Zero Ransomware",
  },
  {
    bgBuilding:
      "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=2560&q=100",
    badge: "Dedicated High Concurrency",
    tagline: "Multi-User Speed",
    title: "Scale Up From 2 to 200+ Users",
    highlight: "Without Slowing Down.",
    description:
      "Dedicated NVMe SSD cloud instances ensure instantaneous report generation, seamless simultaneous voucher entries, and uncompromised performance year-round.",
    tallyScreen:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1600&q=100",
    screenTag: "Dedicated NVMe Turbo Concurrency Core",
    subBadge: "10x Turbo Engine",
  },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative min-h-[94vh] lg:min-h-screen flex flex-col justify-between pt-32 lg:pt-36 pb-10 overflow-hidden bg-[#FAF7F2] text-[#2A180E]">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <AnimatePresence initial={false}>
          <motion.div
            key={`bg-building-${currentSlide}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img
              src={slides[currentSlide].bgBuilding}
              alt="Corporate Architecture"
              className="w-full h-full object-cover object-center"
              loading="eager"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2] via-[#FAF7F2]/80 lg:via-[#FAF7F2]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F2] via-transparent to-[#FAF7F2]/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full my-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={`badge-${currentSlide}`}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.35 }}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#FAF5EE]/95 border border-[#DFCBB9] shadow-xs"
              >
                <span className="w-2 h-2 rounded-full bg-[#B26E3C] animate-pulse" />
                <span className="text-xs font-bold tracking-wider text-[#4E3220] uppercase">
                  {slides[currentSlide].badge}
                </span>
              </motion.div>
            </AnimatePresence>

            <div className="min-h-[160px] sm:min-h-[180px] lg:min-h-[210px] flex items-center justify-center lg:justify-start">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`text-${currentSlide}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] text-[#2A180E]">
                    {slides[currentSlide].title} <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B26E3C] via-[#9E5D2F] to-[#733F1A]">
                      {slides[currentSlide].highlight}
                    </span>
                  </h1>

                  <p className="mt-5 text-base sm:text-lg text-[#5D4637] max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
                    {slides[currentSlide].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#demo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#2A180E] hover:bg-[#3E2415] text-[#FFF8F2] font-semibold text-sm px-8 py-4 rounded-xl shadow-lg shadow-[#2A180E]/15 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Book Free 1-on-1 Demo</span>
                <ArrowRight className="w-4 h-4 text-[#E6C29D]" />
              </a>

              <a
                href="tel:+919876543210"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#FAF7F2] border border-[#DBC8B7] text-[#2A180E] font-semibold text-sm px-7 py-4 rounded-xl shadow-xs transition-all duration-300"
              >
                <PhoneCall className="w-4 h-4 text-[#B26E3C]" />
                <span>Talk to Tally Expert</span>
              </a>
            </div>

            <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-[#6B5344] font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#B26E3C]" /> 100% Genuine
                License
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#B26E3C]" /> Bank-Grade
                Security
              </span>
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#B26E3C]" /> Zero Downtime
                Setup
              </span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 60, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-[520px] w-full">
              {/* Floating chips */}
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1, type: "spring", stiffness: 200 }}
                className="hidden sm:flex absolute -left-10 top-10 z-30 animate-float items-center gap-2.5 bg-[#FFFDF9] border border-[#E6D5C3] rounded-2xl px-3.5 py-2.5 shadow-xl"
              >
                <span className="w-8 h-8 rounded-xl bg-[#5E8C6A]/15 text-[#5E8C6A] flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[10px] font-bold text-[#6E5443] uppercase">e-Invoice</p>
                  <p className="text-xs font-extrabold text-[#2A180E]">IRN Generated</p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.35, type: "spring", stiffness: 200 }}
                className="hidden sm:flex absolute -right-6 bottom-16 z-30 animate-float-slow items-center gap-2.5 bg-[#FFFDF9] border border-[#E6D5C3] rounded-2xl px-3.5 py-2.5 shadow-xl"
              >
                <span className="w-8 h-8 rounded-xl bg-[#2F7F86]/15 text-[#2F7F86] flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[10px] font-bold text-[#6E5443] uppercase">Cloud Backup</p>
                  <p className="text-xs font-extrabold text-[#2A180E]">Synced 2 min ago</p>
                </div>
              </motion.div>
              <div className="absolute -inset-10 -z-10 bg-gradient-to-br from-[#E0A84F]/25 via-[#B26E3C]/10 to-[#2F7F86]/20 blur-3xl rounded-full animate-blob" />
              <div className="relative bg-[#1E140E] p-2.5 sm:p-3 rounded-t-[22px] sm:rounded-t-[26px] border border-[#DFCBB9] shadow-2xl">
                <div className="absolute top-1.5 left-1/2 -translate-x-1/2 flex items-center justify-center z-20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3F2B1F] border border-[#2B180E]" />
                </div>

                <div className="relative aspect-[16/10] bg-[#120B07] rounded-lg sm:rounded-xl overflow-hidden border border-[#2D1B11]">
                  <div className="h-6 sm:h-7 bg-[#2A180E] border-b border-[#3D2517] px-3 flex items-center justify-between text-[10px] text-[#D4C3B3] select-none z-10 relative">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#E5B591]" />
                        <span className="w-2 h-2 rounded-full bg-[#D4C3B3]" />
                        <span className="w-2 h-2 rounded-full bg-[#8E7665]" />
                      </div>
                      <span className="font-bold text-white tracking-tight ml-1">
                        TallyPrime Gold 4.1
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[9.5px]">
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Cloud Node #04
                      </span>
                      <Lock className="w-2.5 h-2.5 text-[#B26E3C]" />
                    </div>
                  </div>

                  <div className="relative w-full h-[calc(100%-24px)] sm:h-[calc(100%-28px)] overflow-hidden bg-[#180E08]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`mac-slide-${currentSlide}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="w-full h-full relative"
                      >
                        <img
                          src={slides[currentSlide].tallyScreen}
                          alt="Tally ERP Screen"
                          className="w-full h-full object-cover object-top"
                          loading="eager"
                        />

                        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                          <div className="bg-[#FAF7F2] border border-[#DFCBB9] p-2 sm:p-2.5 rounded-lg flex items-center justify-between shadow-lg">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded bg-[#2A180E] flex items-center justify-center text-[#E6C29D]">
                                <Layers className="w-3.5 h-3.5" />
                              </div>
                              <span className="text-[10px] sm:text-[11px] font-extrabold text-[#2A180E] truncate max-w-[190px] sm:max-w-[220px]">
                                {slides[currentSlide].screenTag}
                              </span>
                            </div>

                            <span className="text-[9.5px] font-bold text-[#B26E3C] bg-[#EFE5DB] px-2 py-0.5 rounded">
                              {slides[currentSlide].subBadge}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              <div className="relative bg-[#D6C4B4] h-3 sm:h-3.5 rounded-b-lg border-t border-[#B8A392] shadow-md flex items-center justify-center">
                <div className="w-16 sm:w-20 h-1 bg-[#8C7665] rounded-b-sm" />
              </div>

              <div className="h-1 bg-[#A89483] rounded-b-2xl mx-3 sm:mx-6 shadow-xl" />
              <div className="w-4/5 mx-auto h-3.5 bg-[#422B1D]/25 blur-md rounded-full mt-1.5" />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full mt-10">
        <div className="pt-6 border-t border-[#DFCBB9]/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            {slides.map((slide, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className="group flex flex-col gap-1.5 flex-1 sm:w-36 md:w-44 text-left cursor-pointer"
              >
                <div className="h-1.5 w-full bg-[#E5D7CA] rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-[#B26E3C] transition-all duration-300 rounded-full ${
                      currentSlide === idx ? "w-full" : "w-0"
                    }`}
                  />
                </div>
                <span
                  className={`text-[10.5px] sm:text-[11px] font-semibold truncate transition-colors ${
                    currentSlide === idx
                      ? "text-[#2A180E] font-bold"
                      : "text-[#8E7464] group-hover:text-[#4E3220]"
                  }`}
                >
                  {slide.tagline}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              onClick={prevSlide}
              aria-label="Previous Slide"
              className="w-9 h-9 rounded-xl bg-white border border-[#DFCBB9] flex items-center justify-center text-[#4E3220] hover:text-[#2A180E] hover:bg-[#EFE4DA] transition-colors shadow-xs"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next Slide"
              className="w-9 h-9 rounded-xl bg-white border border-[#DFCBB9] flex items-center justify-center text-[#4E3220] hover:text-[#2A180E] hover:bg-[#EFE4DA] transition-colors shadow-xs"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
