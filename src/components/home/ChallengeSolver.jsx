import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Sparkles, X } from "lucide-react";
import { PHOTOS } from "../../data/images";
import { SOLUTIONS, HR_SERVICE, TONES } from "../../data/site";
import Photo from "../ui/Photo";
import SectionHeading from "../ui/SectionHeading";
import SectionBackdrop from "../ui/SectionBackdrop";

const ease = [0.16, 1, 0.3, 1];
const CYCLE_MS = 6500;
const byPath = Object.fromEntries([...SOLUTIONS, HR_SERVICE].map((s) => [s.path, s]));

const CHALLENGES = [
  {
    problem: "Time-consuming GST compliance and manual stock reconciliation.",
    path: "/solutions/tallyprime",
    photo: [PHOTOS.receiptsCalculator, "Invoices and a calculator on a desk"],
    fixes: ["GST-compliant invoicing and returns", "Real-time stock across locations", "On-demand MIS reports"],
  },
  {
    problem: "Sales enquiries scattered across phones, email and notebooks.",
    path: "/solutions/vtiger-crm",
    photo: [PHOTOS.salesWhiteboard, "Sales team planning at a whiteboard"],
    fixes: ["Centralised lead management", "Automated follow-up reminders", "Complete pipeline visibility"],
  },
  {
    problem: "Attendance, leave and payroll managed in spreadsheets.",
    path: "/solutions/keka-hrms",
    photo: [PHOTOS.hrScreen, "HR software open on a screen"],
    fixes: ["Automated attendance and leave", "Integrated payroll processing", "Centralised employee records"],
  },
  {
    problem: "Business data exposed to malware, ransomware and data loss.",
    path: "/solutions/cybersecurity",
    photo: [PHOTOS.hackerLaptop, "Laptop showing code in a dark room"],
    fixes: ["Endpoint protection for every system", "Secure handling of business data", "Security awareness for staff"],
  },
  {
    problem: "Disconnected patient records, billing and pharmacy systems.",
    path: "/solutions/hospital-management-software",
    photo: [PHOTOS.hospitalReception, "Hospital reception desk"],
    fixes: ["Unified patient records", "Integrated billing and pharmacy", "Reduced front-desk paperwork"],
  },
  {
    problem: "Delays in recruiting and retaining qualified staff.",
    path: "/hr-services",
    photo: [PHOTOS.interview, "Candidate in a job interview"],
    fixes: ["HR policy and consulting", "End-to-end recruitment support", "Reliable manpower supply"],
  },
];

const ChallengeSolver = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-20% 0px" });
  const reduce = useReducedMotion();
  const autoplay = inView && !paused && !reduce;
  const listRef = useRef(null);

  // On mobile the list scrolls sideways: keep the active problem in view (only the row moves, never the page).
  useEffect(() => {
    const list = listRef.current;
    const btn = list?.children[active];
    if (!btn || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: btn.offsetLeft - 24, behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  const c = CHALLENGES[active];
  const s = byPath[c.path];
  const t = TONES[s.tone];
  const next = () => setActive((i) => (i + 1) % CHALLENGES.length);

  return (
    <section ref={ref} id="challenges" className="relative py-24 bg-cream overflow-hidden">
      <SectionBackdrop id={PHOTOS.officeBright} overlay="light" />
      <div className="absolute -top-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-honey/15 blur-3xl animate-blob" />
      <div className="absolute -bottom-40 -left-32 w-[26rem] h-[26rem] rounded-full bg-teal/10 blur-3xl animate-blob" />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          tone="berry"
          badge="Business Challenges"
          title="Common Business Challenges,"
          highlight="Proven Solutions."
          subtitle="Select a challenge to see the solution we implement for organisations facing it."
        />

        <div
          className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-12 items-start"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Problem list: horizontal swipe on mobile, vertical on desktop */}
          <div
            ref={listRef}
            role="tablist"
            aria-label="Common business problems"
            className="relative flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-px-6 -mx-6 px-6 lg:mx-0 lg:px-0 pb-2 lg:pb-0 [scrollbar-width:none]"
          >
            {CHALLENGES.map((item, i) => {
              const sol = byPath[item.path];
              const on = i === active;
              return (
                <motion.button
                  key={item.path}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.07, ease }}
                  className={`relative snap-start shrink-0 w-[270px] lg:w-full text-left rounded-2xl p-4 pl-5 border transition-colors duration-300 overflow-hidden ${
                    on ? "border-transparent text-cream" : "border-sand bg-foam hover:border-caramel/40 text-mocha"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="challenge-active"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      className="absolute inset-0 bg-mocha"
                    />
                  )}
                  <span className="relative flex items-start gap-3.5">
                    <span
                      className={`w-9 h-9 rounded-xl shrink-0 flex items-center justify-center transition-colors ${
                        on ? `bg-linear-to-br ${TONES[sol.tone].grad} text-white` : TONES[sol.tone].icon
                      }`}
                    >
                      <sol.icon className="w-4.5 h-4.5" />
                    </span>
                    <span className="min-w-0">
                      <span className={`block text-[10px] font-extrabold uppercase tracking-[0.14em] ${on ? "text-honey" : "text-bean/70"}`}>
                        {String(i + 1).padStart(2, "0")} · {sol.name}
                      </span>
                      <span className="block text-sm font-semibold leading-snug mt-1">{item.problem}</span>
                    </span>
                  </span>
                  {on && (
                    <span className="absolute left-0 bottom-0 h-[3px] w-full bg-cream/10">
                      <span
                        key={`${active}-${autoplay}`}
                        onAnimationEnd={next}
                        className={`block h-full origin-left bg-linear-to-r ${TONES[sol.tone].grad}`}
                        style={{
                          animation: `hero-progress ${CYCLE_MS}ms linear forwards`,
                          animationPlayState: autoplay ? "running" : "paused",
                        }}
                      />
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Answer card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease }}
            className="relative lg:sticky lg:top-32"
          >
            <div className={`absolute -inset-3 rounded-[40px] bg-linear-to-br ${t.grad} opacity-20 blur-2xl transition-all duration-700`} />
            <div className="relative bg-foam rounded-[32px] border border-sand shadow-[0_30px_70px_rgba(11,37,69,0.12)] overflow-hidden">
              <div className="relative aspect-[16/9] sm:aspect-[2/1]">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={c.path}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease }}
                    className="absolute inset-0"
                  >
                    <Photo id={c.photo[0]} alt={c.photo[1]} className="absolute inset-0" sizes="(min-width: 1024px) 55vw, 100vw" />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-linear-to-t from-mocha/90 via-mocha/40 to-mocha/5" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={c.path}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, ease }}
                    className="absolute inset-x-0 bottom-0 p-5 sm:p-7"
                  >
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-cream/90 bg-berry/80 backdrop-blur px-2.5 py-1 rounded-full">
                      <X className="w-3 h-3" /> The challenge
                    </span>
                    <p className="font-display text-xl sm:text-2xl text-cream font-semibold leading-snug mt-2.5 max-w-lg">
                      {c.problem}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={c.path}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 sm:p-8"
                >
                  <div className="flex items-center gap-3">
                    <motion.span
                      initial={{ scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.1 }}
                      className={`w-12 h-12 rounded-2xl bg-linear-to-br ${t.grad} text-white flex items-center justify-center shadow-lg`}
                    >
                      <s.icon className="w-6 h-6" />
                    </motion.span>
                    <div>
                      <span className={`inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-[0.14em] ${t.text}`}>
                        <Sparkles className="w-3 h-3" /> Our solution
                      </span>
                      <h3 className="font-display text-2xl font-semibold text-mocha leading-tight">{s.name}</h3>
                    </div>
                  </div>

                  <ul className="grid sm:grid-cols-3 gap-3 mt-6">
                    {c.fixes.map((f, i) => (
                      <motion.li
                        key={f}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: 0.15 + i * 0.09, ease }}
                        className="flex items-start gap-2.5 rounded-2xl bg-latte/50 border border-sand/70 p-3.5"
                      >
                        <span className={`mt-0.5 w-5 h-5 rounded-full shrink-0 flex items-center justify-center ${t.icon}`}>
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </span>
                        <span className="text-sm text-roast font-medium leading-snug">{f}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-4 mt-7 pt-6 border-t border-sand">
                    <p className="text-sm text-bean max-w-sm">{s.desc}</p>
                    <Link
                      to={s.path}
                      className="group inline-flex items-center gap-2 bg-mocha hover:bg-roast text-cream text-sm font-semibold px-5 py-3 rounded-xl shadow-md transition-colors"
                    >
                      Explore the solution
                      <ArrowRight className="w-4 h-4 text-honey group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ChallengeSolver;
