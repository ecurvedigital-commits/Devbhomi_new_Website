import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { CONTACT, TALLY_PARTNER_SINCE } from "../data/site";
import LottieAnim from "./ui/LottieAnim";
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

// Slide copy uses only statements from the Content Plan and the SEO content plan (TSS, Cloud Access, TDL pages).
const slides = [
  {
    bgBuilding:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2560&q=100",
    badge: "Tally Certified Partner in Dehradun",
    tagline: "Implementation",
    title: "Accounting, GST & Inventory,",
    highlight: "Implemented Your Way.",
    description:
      "Accounting, GST, inventory and reporting, implemented around how your business works: licence setup, configuration, data migration, staff training and support after go-live.",
    tallyScreen:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=100",
    screenAlt: "Business reports dashboard on a computer screen",
    screenTag: "Accounting, GST & inventory reports",
    subBadge: "Silver & Gold",
  },
  {
    bgBuilding:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=2560&q=100",
    badge: "TallyPrime Cloud Access",
    tagline: "Cloud Access",
    title: "Work From Anywhere on",
    highlight: "Any Device, Anytime.",
    description:
      "Work on your TallyPrime from the office, home or while travelling, on the same data, with your whole team. No server to buy and no data to carry on pen drives.",
    tallyScreen:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1600&q=100",
    screenAlt: "TallyPrime data opened on a laptop and a phone",
    screenTag: "Your Tally on any device, 24x7",
    subBadge: "From ₹600/user/month",
    link: "/tally/cloud-access",
  },
  {
    bgBuilding:
      "https://images.unsplash.com/photo-1554435493-93422e8220c8?auto=format&fit=crop&w=2560&q=100",
    badge: "Connected Services with Active TSS",
    tagline: "Connected GST",
    title: "e-Invoice, e-Way Bill &",
    highlight: "WhatsApp From Tally.",
    description:
      "With an active TSS, file GST returns and reconcile GSTR-2A/2B from inside TallyPrime, generate e-invoices and e-way bills in one click, and send invoices to customers on WhatsApp.",
    tallyScreen:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1600&q=100",
    screenAlt: "Invoices and a calculator on an accountant's desk",
    screenTag: "e-Invoice, e-way bill & WhatsApp",
    subBadge: "One-click e-Invoice",
    link: "/tally/tss-renewal",
  },
  {
    bgBuilding:
      "https://images.unsplash.com/photo-1504788455792-032f4ea8ce5e?auto=format&fit=crop&w=2560&q=100",
    badge: "Backup & Secure Access",
    tagline: "Data Protection",
    title: "Keep Your Accounts Data",
    highlight: "Safe and Backed Up.",
    description:
      "TallyDrive cloud backup comes with an active TSS, Cloud Access is controlled through Tally.NET and a secure PIN, and NoSky Cloud Backup protects larger data with automatic, versioned backups.",
    tallyScreen:
      "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=1600&q=100",
    screenAlt: "Padlock on a laptop keyboard",
    screenTag: "TallyDrive & NoSky cloud backup",
    subBadge: "Automatic backup",
    link: "/solutions/cloud-backup",
  },
  {
    bgBuilding:
      "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=2560&q=100",
    badge: "Tally Customisation (TDL)",
    tagline: "TDL Customisation",
    title: "Make TallyPrime Work",
    highlight: "Exactly Your Way.",
    description:
      "Need a report, voucher format or workflow Tally does not offer by default? We build custom TDL solutions around your process: formats, MIS reports, Excel import and integrations.",
    tallyScreen:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=100",
    screenAlt: "Server rack representing software integrations",
    screenTag: "Custom formats, reports & integrations",
    subBadge: "Custom TDL",
    link: "/tally/tdl-customisation",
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
    <section className="relative min-h-[94vh] lg:min-h-screen flex flex-col justify-between pt-40 lg:pt-44 pb-10 overflow-hidden bg-[#FFFFFF] text-[#0B2545]">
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
              alt=""
              className="w-full h-full object-cover object-center"
              loading="eager"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF]/80 lg:via-[#FFFFFF]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF] via-transparent to-[#FFFFFF]/30" />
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
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#F3F8FE]/95 border border-[#C9DBF2] shadow-xs"
              >
                <span className="w-2 h-2 rounded-full bg-[#1E6FD9] animate-pulse" />
                <span className="text-xs font-bold tracking-wider text-[#13315C] uppercase">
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
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] text-[#0B2545]">
                    {slides[currentSlide].title} <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1E6FD9] via-[#1858B0] to-[#0F3F80]">
                      {slides[currentSlide].highlight}
                    </span>
                  </h1>

                  <p className="mt-5 text-base sm:text-lg text-[#3E5675] max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
                    {slides[currentSlide].description}
                  </p>
                  {slides[currentSlide].link && (
                    <Link
                      to={slides[currentSlide].link}
                      className="inline-flex items-center gap-1.5 mt-3 text-sm font-bold text-[#1E6FD9] hover:underline underline-offset-4"
                    >
                      Learn more <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#demo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#0B2545] hover:bg-[#133A6B] text-[#F7FBFF] font-semibold text-sm px-8 py-4 rounded-xl shadow-lg shadow-[#0B2545]/15 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Book Free 1-on-1 Demo</span>
                <ArrowRight className="w-4 h-4 text-[#9CCBFF]" />
              </a>

              <a
                href={CONTACT.phoneHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#FFFFFF] border border-[#C5D8F0] text-[#0B2545] font-semibold text-sm px-7 py-4 rounded-xl shadow-xs transition-all duration-300"
              >
                <PhoneCall className="w-4 h-4 text-[#1E6FD9]" />
                <span>Talk to Tally Expert</span>
              </a>
            </div>

            <p className="text-sm font-semibold text-roast">
              Certified TallyPrime partner, implementing Tally for businesses{TALLY_PARTNER_SINCE ? ` since ${TALLY_PARTNER_SINCE}` : ""}.
            </p>

            <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-[#4A6280] font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#1E6FD9]" /> Genuine Tally
                Licences
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#1E6FD9]" /> Tally Certified
                Partner
              </span>
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#1E6FD9]" /> Training &amp;
                Support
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
                className="hidden sm:flex absolute -left-10 top-10 z-30 animate-float items-center gap-2.5 bg-[#FFFFFF] border border-[#D3E3F6] rounded-2xl px-3.5 py-2.5 shadow-xl"
              >
                <span className="w-8 h-8 rounded-xl bg-[#0F9D8A]/15 text-[#0F9D8A] flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[10px] font-bold text-[#4A6280] uppercase">e-Invoice</p>
                  <p className="text-xs font-extrabold text-[#0B2545]">IRN Generated</p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.35, type: "spring", stiffness: 200 }}
                className="hidden sm:flex absolute -right-6 bottom-16 z-30 animate-float-slow items-center gap-2.5 bg-[#FFFFFF] border border-[#D3E3F6] rounded-2xl px-3.5 py-2.5 shadow-xl"
              >
                <span className="w-8 h-8 rounded-xl bg-[#0E7490]/15 text-[#0E7490] flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[10px] font-bold text-[#4A6280] uppercase">Cloud Backup</p>
                  <p className="text-xs font-extrabold text-[#0B2545]">TallyDrive with TSS</p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.6, rotate: 8 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 1.55, type: "spring", stiffness: 180, damping: 14 }}
                className="hidden sm:block absolute -right-8 -top-16 z-30 w-36 rounded-2xl bg-white/95 backdrop-blur border border-[#D3E3F6] shadow-xl p-2 animate-float"
              >
                <LottieAnim name="analytics" className="w-full aspect-[6/5]" label="Live business reports" />
                <p className="text-[10px] font-bold text-[#4A6280] uppercase text-center -mt-1 pb-1">Live MIS reports</p>
              </motion.div>
              <div className="absolute -inset-10 -z-10 bg-gradient-to-br from-[#4FB3FF]/25 via-[#1E6FD9]/10 to-[#0E7490]/20 blur-3xl rounded-full animate-blob" />
              <div className="relative bg-[#0A2140] p-2.5 sm:p-3 rounded-t-[22px] sm:rounded-t-[26px] border border-[#C9DBF2] shadow-2xl">
                <div className="absolute top-1.5 left-1/2 -translate-x-1/2 flex items-center justify-center z-20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#193659] border border-[#0B2545]" />
                </div>

                <div className="relative aspect-[16/10] bg-[#06152A] rounded-lg sm:rounded-xl overflow-hidden border border-[#0E2A4D]">
                  <div className="h-6 sm:h-7 bg-[#0B2545] border-b border-[#163257] px-3 flex items-center justify-between text-[10px] text-[#BFD3EC] select-none z-10 relative">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#8EC5FF]" />
                        <span className="w-2 h-2 rounded-full bg-[#BFD3EC]" />
                        <span className="w-2 h-2 rounded-full bg-[#6B83A3]" />
                      </div>
                      <span className="font-bold text-white tracking-tight ml-1">
                        TallyPrime
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[9.5px]">
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Connected
                      </span>
                      <Lock className="w-2.5 h-2.5 text-[#1E6FD9]" />
                    </div>
                  </div>

                  <div className="relative w-full h-[calc(100%-24px)] sm:h-[calc(100%-28px)] overflow-hidden bg-[#081B35]">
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
                          alt={slides[currentSlide].screenAlt}
                          className="w-full h-full object-cover object-top"
                          loading="eager"
                        />

                        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                          <div className="bg-[#FFFFFF] border border-[#C9DBF2] p-2 sm:p-2.5 rounded-lg flex items-center justify-between shadow-lg">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded bg-[#0B2545] flex items-center justify-center text-[#9CCBFF]">
                                <Layers className="w-3.5 h-3.5" />
                              </div>
                              <span className="text-[10px] sm:text-[11px] font-extrabold text-[#0B2545] truncate max-w-[190px] sm:max-w-[220px]">
                                {slides[currentSlide].screenTag}
                              </span>
                            </div>

                            <span className="text-[9.5px] font-bold text-[#1E6FD9] bg-[#E3EEFB] px-2 py-0.5 rounded">
                              {slides[currentSlide].subBadge}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              <div className="relative bg-[#C2D6EE] h-3 sm:h-3.5 rounded-b-lg border-t border-[#9BB2CF] shadow-md flex items-center justify-center">
                <div className="w-16 sm:w-20 h-1 bg-[#6B83A3] rounded-b-sm" />
              </div>

              <div className="h-1 bg-[#8AA3C2] rounded-b-2xl mx-3 sm:mx-6 shadow-xl" />
              <div className="w-4/5 mx-auto h-3.5 bg-[#1A3A63]/25 blur-md rounded-full mt-1.5" />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full mt-10">
        <div className="pt-6 border-t border-[#C9DBF2]/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto min-w-0">
            {slides.map((slide, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className="group min-w-0 flex flex-col gap-1.5 flex-1 sm:w-36 md:w-44 text-left cursor-pointer"
              >
                <div className="h-1.5 w-full bg-[#D4E3F5] rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-[#1E6FD9] transition-all duration-300 rounded-full ${
                      currentSlide === idx ? "w-full" : "w-0"
                    }`}
                  />
                </div>
                <span
                  className={`text-[10.5px] sm:text-[11px] font-semibold truncate transition-colors ${
                    currentSlide === idx
                      ? "text-[#0B2545] font-bold"
                      : "text-[#6B83A3] group-hover:text-[#13315C]"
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
              className="w-9 h-9 rounded-xl bg-white border border-[#C9DBF2] flex items-center justify-center text-[#13315C] hover:text-[#0B2545] hover:bg-[#DCE8F7] transition-colors shadow-xs"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next Slide"
              className="w-9 h-9 rounded-xl bg-white border border-[#C9DBF2] flex items-center justify-center text-[#13315C] hover:text-[#0B2545] hover:bg-[#DCE8F7] transition-colors shadow-xs"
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
