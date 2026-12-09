import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BadgeCheck, MapPin, CheckCircle2, Sparkles } from "lucide-react";
import Photo from "./ui/Photo";
import SectionBackdrop from "./ui/SectionBackdrop";
import LottieAnim from "./ui/LottieAnim";
import { PHOTOS } from "../data/images";
import { SOLUTIONS, HR_SERVICE, TONES } from "../data/site";

const ease = [0.16, 1, 0.3, 1];
const SLIDE_MS = 5500;

const TONE_HEX = { caramel: "#1e6fd9", teal: "#0e7490", sage: "#0f9d8a", berry: "#4f46e5", honey: "#4fb3ff" };

const PHOTO_FOR = {
  "/solutions/tallyprime": [PHOTOS.receiptsCalculator, "Invoices, receipts and a calculator on an accountant's desk"],
  "/solutions/vtiger-crm": [PHOTOS.salesWhiteboard, "Sales team planning deals on a whiteboard"],
  "/solutions/keka-hrms": [PHOTOS.teamDesks, "Employees working at their desks"],
  "/solutions/cybersecurity": [PHOTOS.padlockKeyboard, "Padlock resting on a laptop keyboard"],
  "/solutions/hospital-management-software": [PHOTOS.doctorPatient, "Doctor talking with a patient"],
  "/hr-services": [PHOTOS.stackedHands, "Team members joining hands"],
};

const SLIDES = [...SOLUTIONS, HR_SERVICE].map((s) => ({ ...s, photo: PHOTO_FOR[s.path][0], alt: PHOTO_FOR[s.path][1] }));
const shortName = (s) => (s.name === "Hospital Management Software" ? "Hospital Software" : s.name === "HR Services & Manpower" ? "HR & Manpower" : s.name);

const TRUST = [
  ["Tally", "Certified Partner"],
  ["Vtiger CRM", "Implementation Partner"],
  ["Keka HRMS", "Implementation Partner"],
  ["Matisoft Labs", "Cybersecurity Partner"],
];

/* Headline that reveals word by word */
const RevealWords = ({ text, delay = 0, className = "" }) =>
  text.split(" ").map((w, i) => (
    <span key={`${w}-${i}`} className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em] mr-[0.22em]">
      <motion.span
        className={`inline-block ${className}`}
        initial={{ y: "110%", rotate: 4 }}
        animate={{ y: 0, rotate: 0 }}
        transition={{ duration: 0.8, delay: delay + i * 0.07, ease }}
      >
        {w}
      </motion.span>
    </span>
  ));

const Showcase = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const slide = SLIDES[index];
  const t = TONES[slide.tone];
  const next = () => setIndex((i) => (i + 1) % SLIDES.length);

  // Mouse-driven tilt and parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 18 });
  const sy = useSpring(my, { stiffness: 120, damping: 18 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const chipX = useTransform(sx, [-0.5, 0.5], [18, -18]);
  const chipY = useTransform(sy, [-0.5, 0.5], [14, -14]);
  const backX = useTransform(sx, [-0.5, 0.5], [-14, 14]);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
    setPaused(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.3, ease }}
      onMouseMove={onMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={onLeave}
      className="relative mx-auto w-full max-w-[460px] lg:max-w-none lg:pl-16"
      style={{ perspective: 1200 }}
    >
      {/* Colour glow that follows the active solution */}
      <motion.div
        animate={{ backgroundColor: TONE_HEX[slide.tone] }}
        transition={{ duration: 1.2 }}
        className="absolute -inset-10 rounded-full blur-3xl opacity-25 animate-blob"
      />

      {/* Tilted photo behind the main card, for depth */}
      <motion.div style={{ x: backX }} className="absolute -top-6 -right-4 sm:-right-8 w-[62%] hidden sm:block">
        <div className="rotate-6 rounded-[28px] overflow-hidden border-4 border-foam shadow-xl opacity-90">
          <Photo id={PHOTOS.teamBrick} alt="" className="aspect-[4/5]" sizes="280px" />
        </div>
      </motion.div>

      {/* Main card */}
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="relative">
        <div className="relative aspect-[4/5] sm:aspect-[5/5] lg:aspect-[4/5] rounded-[32px] overflow-hidden border-4 border-foam shadow-[0_40px_90px_rgba(11,37,69,0.35)] bg-mocha">
          {SLIDES.map((s, i) => (
            <motion.div
              key={s.path}
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: i === index ? 1 : 0, scale: i === index ? 1 : 1.14 }}
              transition={{ opacity: { duration: 0.9, ease: "easeInOut" }, scale: { duration: i === index ? SLIDE_MS / 1000 + 1 : 0.9, ease: "linear" } }}
            >
              <Photo id={s.photo} alt={s.alt} eager={i === 0} className="absolute inset-0" sizes="(min-width: 1024px) 40vw, 92vw" />
            </motion.div>
          ))}
          <div className="absolute inset-0 bg-linear-to-t from-mocha/95 via-mocha/45 to-mocha/10" />

          {/* Story-style progress bars */}
          <div className="absolute top-4 inset-x-4 flex gap-1.5 z-10">
            {SLIDES.map((s, i) => (
              <button
                key={s.path}
                onClick={() => setIndex(i)}
                aria-label={`Show ${s.name}`}
                className="flex-1 h-1.5 rounded-full bg-white/30 overflow-hidden cursor-pointer"
              >
                {i < index && <span className="block h-full w-full bg-white" />}
                {i === index &&
                  (reduce ? (
                    <span className="block h-full w-full bg-white" />
                  ) : (
                    <span
                      key={`p-${index}`}
                      onAnimationEnd={next}
                      className="block h-full w-full bg-white origin-left"
                      style={{ animation: `hero-progress ${SLIDE_MS}ms linear forwards`, animationPlayState: paused ? "paused" : "running" }}
                    />
                  ))}
              </button>
            ))}
          </div>

          {/* Caption */}
          <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.path}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease }}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-11 h-11 rounded-2xl bg-linear-to-br ${t.grad} text-white flex items-center justify-center shadow-lg`}>
                    <slide.icon className="w-5 h-5" />
                  </span>
                  <span className="text-[11px] font-extrabold tracking-[0.18em] text-honey uppercase">
                    {String(index + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-cream mt-3 leading-tight">{slide.name}</h3>
                <p className="text-sand/85 text-sm mt-1.5 max-w-sm leading-relaxed">{slide.desc}</p>
                <Link
                  to={slide.path}
                  className="group mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-cream bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full transition-colors"
                >
                  Learn more <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Floating chips */}
        <motion.div
          style={{ x: chipX, y: chipY }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 14 }}
          className="absolute -top-10 left-3 sm:-left-6 z-20"
        >
          <div className="flex items-center gap-2.5 bg-foam/95 backdrop-blur border border-sand rounded-2xl px-3.5 py-2.5 shadow-xl animate-float">
            <span className="w-8 h-8 rounded-xl bg-caramel/15 text-caramel flex items-center justify-center">
              <BadgeCheck className="w-4 h-4" />
            </span>
            <span>
              <span className="block text-[10px] font-bold text-bean uppercase tracking-wider">Authorised Partner</span>
              <span className="block text-xs font-extrabold text-mocha">Tally · Vtiger · Keka · Matisoft</span>
            </span>
          </div>
        </motion.div>

        <motion.div
          style={{ x: chipX, y: chipY }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.45, type: "spring", stiffness: 200, damping: 14 }}
          className="absolute top-1/3 -right-3 sm:-right-8 z-20 hidden sm:block"
        >
          <div className="flex items-center gap-2.5 bg-foam/95 backdrop-blur border border-sand rounded-2xl px-3.5 py-2.5 shadow-xl animate-float-slow">
            <span className="w-8 h-8 rounded-xl bg-sage/15 text-sage flex items-center justify-center">
              <MapPin className="w-4 h-4" />
            </span>
            <span>
              <span className="block text-[10px] font-bold text-bean uppercase tracking-wider">LOCAL TEAM</span>
              <span className="block text-xs font-extrabold text-mocha">Dehradun, Uttarakhand</span>
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* Solution rail: vertical on desktop, horizontal on mobile */}
      <div className="mt-6 lg:mt-0 lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/2 flex lg:flex-col justify-center gap-2 z-20">
        {SLIDES.map((s, i) => {
          const active = i === index;
          const st = TONES[s.tone];
          return (
            <motion.button
              key={s.path}
              onClick={() => setIndex(i)}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + i * 0.08, ease }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.94 }}
              aria-label={shortName(s)}
              title={shortName(s)}
              className={`group relative w-11 h-11 rounded-2xl flex items-center justify-center border transition-all duration-300 cursor-pointer ${
                active ? `bg-linear-to-br ${st.grad} text-white border-transparent shadow-lg scale-110` : "bg-foam/90 backdrop-blur text-roast border-sand hover:border-caramel/40"
              }`}
            >
              <s.icon className="w-5 h-5" />
              <span className="hidden lg:block pointer-events-none absolute left-full ml-3 whitespace-nowrap text-xs font-bold text-mocha bg-foam border border-sand rounded-lg px-2.5 py-1 shadow-md opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition">
                {shortName(s)}
              </span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};

const HomeHero = () => (
  <section className="relative pt-36 lg:pt-44 pb-14 bg-cream grain overflow-hidden">
    {/* Backdrop */}
    <SectionBackdrop id={PHOTOS.glassTowers} overlay="lightSide" eager strength={6} />
    <div className="absolute inset-0 bg-linear-to-t from-cream via-transparent to-white/40 pointer-events-none" />
    <div className="absolute -top-24 -right-32 w-[520px] h-[520px] bg-honey/20 rounded-full blur-3xl animate-blob" />
    <div className="absolute bottom-0 -left-40 w-[460px] h-[460px] bg-sage/15 rounded-full blur-3xl animate-blob [animation-delay:-9s]" />

    <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">
      <div className="lg:col-span-6 xl:col-span-7 text-center lg:text-left">
        <motion.span
          initial={{ opacity: 0, y: -10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#F3F8FE]/95 border border-[#C9DBF2] shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-caramel" />
          <span className="text-[11px] sm:text-xs font-bold tracking-wider text-roast uppercase">Authorised Technology &amp; HR Partner</span>
        </motion.span>

        <h1 className="font-display text-[40px] sm:text-5xl lg:text-[56px] xl:text-[64px] font-semibold tracking-tight leading-[1.08] text-mocha mt-6">
          <RevealWords text="One Partner for Your Software," delay={0.15} />
          <RevealWords text="Security and People." delay={0.55} className="text-shine" />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease }}
          className="mt-6 text-base sm:text-lg text-[#3E5675] leading-relaxed max-w-2xl mx-auto lg:mx-0"
        >
          DevBhoomi Consulting helps growing businesses run smarter. We implement the tools you need, from accounting and CRM to HR and cybersecurity, and
          support you after go-live. We also supply the people to run them.
        </motion.p>

        <motion.ul
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 1.05 } } }}
          className="mt-6 flex flex-wrap justify-center lg:justify-start gap-x-5 gap-y-2"
        >
          {["Implementation", "Data migration", "Training", "Support after go-live"].map((x) => (
            <motion.li
              key={x}
              variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
              className="flex items-center gap-1.5 text-[13px] font-semibold text-roast"
            >
              <CheckCircle2 className="w-4 h-4 text-sage" /> {x}
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2, ease }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
        >
          <Link
            to="/contact"
            className="group relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-mocha hover:bg-[#133A6B] text-[#F7FBFF] font-semibold text-sm px-8 py-4 rounded-xl shadow-lg shadow-mocha/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-linear-to-r from-transparent via-white/20 to-transparent" />
            <span className="relative">Get Free Consultation</span>
            <ArrowRight className="relative w-4 h-4 text-[#9CCBFF] group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="#solutions"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white/90 hover:bg-white border border-[#C5D8F0] hover:border-caramel/40 text-mocha font-semibold text-sm px-7 py-4 rounded-xl transition-all"
          >
            Explore Our Solutions
          </a>
        </motion.div>
      </div>

      <div className="lg:col-span-6 xl:col-span-5">
        <Showcase />
      </div>
    </div>

    <a href="#solutions" aria-label="Scroll to solutions" className="hidden lg:block absolute left-1/2 -translate-x-1/2 bottom-3 w-10 h-14 opacity-70 hover:opacity-100 transition-opacity">
      <LottieAnim name="scrollCue" className="w-full h-full" />
    </a>

    {/* Trust strip */}
    <div className="relative max-w-7xl mx-auto px-5 sm:px-8 mt-16">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-8 border-t border-[#C9DBF2]/80">
        {TRUST.map(([brand, role], i) => (
          <motion.div
            key={brand}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 + i * 0.08 }}
            whileHover={{ y: -3 }}
            className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-foam/80 backdrop-blur border border-sand hover:border-caramel/30 hover:shadow-md transition-shadow"
          >
            <BadgeCheck className="w-5 h-5 text-caramel shrink-0" />
            <p className="text-[13px] leading-tight text-bean">
              <span className="font-extrabold text-mocha">{brand}</span> {role}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HomeHero;
