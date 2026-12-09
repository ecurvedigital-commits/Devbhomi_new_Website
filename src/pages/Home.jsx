import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, CheckCircle2, Layers, Wrench, Building, MapPin, Search, Lightbulb, Settings2, Headset,
} from "lucide-react";
import useSeo from "../hooks/useSeo";
import { PHOTOS } from "../data/images";
import Photo from "../components/ui/Photo";
import SectionBackdrop from "../components/ui/SectionBackdrop";
import LottieAnim from "../components/ui/LottieAnim";
import SectionHeading from "../components/ui/SectionHeading";
import TrustMarquee from "../components/TrustMarquee";
import HomeHero from "../components/HomeHero";
import ChallengeSolver from "../components/home/ChallengeSolver";
import PartnerSpotlight from "../components/home/PartnerSpotlight";
import SupportBand from "../components/home/SupportBand";
import Steps from "../components/blocks/Steps";
import FAQList from "../components/blocks/FAQList";
import CTABand from "../components/blocks/CTABand";
import { SOLUTIONS, HR_SERVICE, TONES } from "../data/site";

const ease = [0.16, 1, 0.3, 1];
const CARDS = [...SOLUTIONS, HR_SERVICE];

const CARD_PHOTOS = {
  "/solutions/tallyprime": [PHOTOS.receiptsCalculator, "Invoices and a calculator on a desk"],
  "/solutions/vtiger-crm": [PHOTOS.crmLaptop, "Customer records open on a laptop"],
  "/solutions/keka-hrms": [PHOTOS.teamTable, "Team of employees around a table"],
  "/solutions/cybersecurity": [PHOTOS.padlockKeyboard, "Padlock resting on a laptop keyboard"],
  "/solutions/hospital-management-software": [PHOTOS.doctorPhone, "Doctor using a phone"],
  "/hr-services": [PHOTOS.handshake, "Two people shaking hands"],
};

const CARD_POINTS = {
  "/solutions/tallyprime": ["GST & e-invoicing", "Inventory control", "MIS reports"],
  "/solutions/vtiger-crm": ["Lead tracking", "Follow-up reminders", "Sales pipeline"],
  "/solutions/keka-hrms": ["Attendance & leave", "Payroll", "Employee self-service"],
  "/solutions/cybersecurity": ["Endpoint protection", "Data security", "Staff awareness"],
  "/solutions/hospital-management-software": ["Patient registration", "Billing & pharmacy", "Lab reports & records"],
  "/hr-services": ["HR consulting", "Recruitment", "Manpower supply"],
};

const PANEL_MS = 6000;

/**
 * Expanding photo panels: six tall strips side by side (stacked on mobile).
 * The active strip widens to reveal its solution; it advances on its own,
 * follows the pointer on desktop and pauses while hovered.
 */
const SolutionPanels = () => {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-25% 0px" });
  const reduce = useReducedMotion();
  const autoplay = inView && !hovering && !reduce;
  const next = () => setActive((i) => (i + 1) % CARDS.length);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      className="flex flex-col lg:flex-row gap-3 lg:h-[560px]"
    >
      {CARDS.map((s, i) => {
        const t = TONES[s.tone];
        const on = i === active;
        const [photo, alt] = CARD_PHOTOS[s.path];
        return (
          <motion.div
            key={s.path}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, delay: i * 0.08, ease }}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
            style={{ "--g": on ? 6 : 1 }}
            className={`group relative overflow-hidden rounded-[28px] cursor-pointer shadow-[0_20px_50px_rgba(11,37,69,0.12)] transition-[flex-grow,height,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:h-full lg:basis-0 lg:[flex-grow:var(--g)] ${
              on ? "h-[460px] ring-2 ring-white/70" : "h-[84px] hover:shadow-[0_24px_60px_rgba(11,37,69,0.2)]"
            }`}
          >
            {/* Photo with a slow zoom while active */}
            <Photo
              id={photo}
              alt={alt}
              className="absolute inset-0"
              imgClassName={`!duration-[6000ms] ${on ? "!scale-110" : "!scale-100"}`}
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className={`absolute inset-0 transition-opacity duration-700 bg-linear-to-t from-[#0B2545]/95 via-[#0B2545]/55 to-[#0B2545]/15 ${on ? "opacity-100" : "opacity-0"}`} />
            <div className={`absolute inset-0 transition-opacity duration-700 bg-[#0B2545]/70 group-hover:bg-[#0B2545]/55 ${on ? "opacity-0" : "opacity-100"}`} />
            <div className={`absolute top-0 inset-x-0 h-1.5 bg-linear-to-r ${t.grad} transition-opacity duration-500 ${on ? "opacity-100" : "opacity-60"}`} />

            {/* Collapsed: vertical label on desktop */}
            <div className={`hidden lg:flex absolute inset-0 flex-col items-center justify-between py-6 transition-opacity duration-300 ${on ? "opacity-0 pointer-events-none" : "opacity-100 delay-200"}`}>
              <span className={`w-11 h-11 rounded-2xl bg-linear-to-br ${t.grad} text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                <s.icon className="w-5 h-5" />
              </span>
              <span className="[writing-mode:vertical-rl] rotate-180 font-display text-lg font-semibold text-white tracking-tight whitespace-nowrap">{s.name}</span>
              <span className="text-xs font-extrabold text-white/60">{String(i + 1).padStart(2, "0")}</span>
            </div>

            {/* Collapsed: horizontal row on mobile */}
            <div className={`lg:hidden absolute inset-0 flex items-center gap-3.5 px-5 transition-opacity duration-300 ${on ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
              <span className={`w-10 h-10 shrink-0 rounded-xl bg-linear-to-br ${t.grad} text-white flex items-center justify-center shadow-lg`}>
                <s.icon className="w-5 h-5" />
              </span>
              <span className="font-display text-base font-semibold text-white leading-tight">{s.name}</span>
              <span className="ml-auto text-xs font-extrabold text-white/60">{String(i + 1).padStart(2, "0")}</span>
            </div>

            {/* Expanded content (fixed width so text never reflows while the panel grows) */}
            <AnimatePresence>
              {on && (
                <motion.div
                  key="content"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.25, ease } }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  className="absolute left-0 bottom-0 w-full lg:w-[560px] max-w-full p-6 sm:p-8"
                >
                  <div className="flex items-center gap-3">
                    <motion.span
                      initial={{ scale: 0, rotate: -40 }}
                      animate={{ scale: 1, rotate: 0, transition: { type: "spring", stiffness: 260, damping: 16, delay: 0.3 } }}
                      className={`w-12 h-12 rounded-2xl bg-linear-to-br ${t.grad} text-white flex items-center justify-center shadow-xl`}
                    >
                      <s.icon className="w-6 h-6" />
                    </motion.span>
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#9CCBFF]">
                      {String(i + 1).padStart(2, "0")} / {String(CARDS.length).padStart(2, "0")} · {s.tagline}
                    </span>
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl font-semibold text-white mt-4 leading-tight">{s.name}</h3>
                  <p className="text-white/80 text-sm sm:text-base leading-relaxed mt-2.5 max-w-md">{s.desc}</p>
                  <ul className="flex flex-wrap gap-2 mt-5">
                    {CARD_POINTS[s.path].map((p, j) => (
                      <motion.li
                        key={p}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0, transition: { delay: 0.45 + j * 0.08 } }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-white/12 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#7DD3FC]" /> {p}
                      </motion.li>
                    ))}
                  </ul>
                  <Link
                    to={s.path}
                    onClick={(e) => e.stopPropagation()}
                    className="group/btn mt-6 inline-flex items-center gap-2 bg-white text-mocha text-sm font-bold pl-5 pr-2 py-2 rounded-full shadow-lg hover:bg-[#E8F1FC] transition-colors"
                  >
                    Learn more
                    <span className={`w-8 h-8 rounded-full bg-linear-to-br ${t.grad} text-white flex items-center justify-center group-hover/btn:rotate-45 transition-transform`}>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Auto-advance progress */}
            {on && (
              <span className="absolute left-0 bottom-0 h-1 w-full bg-white/15">
                <span
                  key={`${active}-${autoplay}`}
                  onAnimationEnd={next}
                  className={`block h-full origin-left bg-linear-to-r ${t.grad}`}
                  style={{ animation: `hero-progress ${PANEL_MS}ms linear forwards`, animationPlayState: autoplay ? "running" : "paused" }}
                />
              </span>
            )}
          </motion.div>
        );
      })}
    </div>
  );
};

const WHY = [
  { icon: Layers, title: "One partner, many solutions.", copy: "Accounts, sales, HR and security under one roof.", cls: "bg-caramel/12 text-caramel" },
  { icon: Wrench, title: "Implementation, not just installation.", copy: "We configure, migrate data, train your team and stay for support.", cls: "bg-teal/12 text-teal" },
  { icon: Building, title: "Built for SMEs and MSMEs.", copy: "Practical setups, clear pricing conversations and no unnecessary complexity.", cls: "bg-sage/12 text-sage" },
  { icon: MapPin, title: "Local team, local support.", copy: "Based in Dehradun, serving businesses across Uttarakhand and beyond.", cls: "bg-berry/12 text-berry" },
];

const STEPS = [
  { icon: Search, title: "Understand", desc: "We learn how your business runs today." },
  { icon: Lightbulb, title: "Recommend", desc: "We recommend the right product and configuration for your needs." },
  { icon: Settings2, title: "Implement", desc: "Configuration, data migration and testing." },
  { icon: Headset, title: "Support", desc: "Training for your team and help whenever you need it." },
];

const FAQS = [
  {
    q: "What does DevBhoomi Consulting do?",
    a: "We are a technology and HR consulting firm. We implement and support TallyPrime, Vtiger CRM, Keka HRMS, cybersecurity solutions and hospital management software, and we offer HR consulting and manpower services.",
  },
  { q: "Which businesses do you work with?", a: "Mainly SMEs and MSMEs across trading, manufacturing, retail, healthcare, education, services and more." },
  { q: "Can you help if we are unsure which software we need?", a: "Yes. Begin with a free consultation. We will study your processes and recommend the most suitable solution." },
  { q: "Do you provide support after implementation?", a: "Yes. We offer training, troubleshooting and ongoing support based on your requirements." },
  { q: "Where are you based?", a: "Dehradun, Uttarakhand. We work with clients in person and remotely." },
];

const Home = () => {
  useSeo(
    "Tally, Keka, Vtiger & Cybersecurity Partner in Dehradun | DBCPL",
    "One partner for TallyPrime, Keka HRMS, Vtiger CRM and Matisoft cybersecurity. Implementation, training and support by a local Dehradun team."
  );

  return (
    <>
      <HomeHero />

      {/* OUR SOLUTIONS */}
      <section id="solutions" className="relative py-24 bg-latte/50 overflow-hidden">
        <SectionBackdrop id={PHOTOS.officeGlass} overlay="light" />
        <div className="relative max-w-7xl mx-auto px-6">
          <SectionHeading
            badge="Our Solutions"
            title="Everything Your Business Needs,"
            highlight="From One Team."
            subtitle="Many small and mid-sized businesses manage separate vendors for accounting, sales, HR and security. We consolidate them under one accountable partner."
          />
          <SolutionPanels />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl bg-white/80 backdrop-blur border border-sand px-6 py-4"
          >
            <p className="text-sm text-bean text-center sm:text-left">
              <span className="font-bold text-mocha">Six solutions, one accountable partner.</span> Implementation, training and support included.
            </p>
            <Link to="/services" className="group inline-flex items-center gap-2 text-sm font-bold text-caramel">
              View all services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      <ChallengeSolver />

      {/* WHY DEVBHOOMI */}
      <section id="why-us" className="relative py-24 bg-cream overflow-hidden">
        <SectionBackdrop id={PHOTOS.boardroomGlass} overlay="light" />
        <div className="relative max-w-7xl mx-auto px-6">
          <SectionHeading tone="sage" badge="Why DevBhoomi" title="Technology That Fits Your Business," highlight="Not the Other Way Around." />
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease }}
              className="relative pb-8 pr-4 sm:pr-8"
            >
              <div className="absolute -inset-4 bg-linear-to-br from-sage/25 via-honey/15 to-caramel/20 blur-2xl rounded-[40px] animate-float-slow" />
              <Photo
                id={PHOTOS.highFive}
                alt="Business owner and consultant celebrating a successful go-live"
                className="relative aspect-[4/3] rounded-[32px] shadow-2xl border-4 border-foam"
                imgClassName="hover:scale-105"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring", stiffness: 180, damping: 15 }}
                className="absolute -top-6 -left-2 sm:-left-6 w-32 sm:w-40 rounded-3xl bg-white/95 backdrop-blur border border-sand shadow-xl p-2.5"
              >
                <LottieAnim name="network" className="w-full aspect-square" label="One partner connected to every solution" />
                <p className="text-[10px] font-bold uppercase tracking-wider text-bean text-center -mt-1">One partner, many solutions</p>
              </motion.div>
              <div className="absolute bottom-0 right-0 flex items-center gap-3 bg-foam border border-sand rounded-2xl px-4 py-3 shadow-xl animate-float">
                <span className="w-10 h-10 rounded-xl bg-sage/15 text-sage flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </span>
                <span>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-bean">Local team</span>
                  <span className="block text-sm font-extrabold text-mocha">Dehradun, Uttarakhand</span>
                </span>
              </div>
            </motion.div>
          <div className="grid sm:grid-cols-2 gap-4">
            {WHY.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group p-6 rounded-3xl bg-foam border border-sand hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${p.cls} group-hover:rotate-12 transition-transform`}>
                  <p.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-mocha mt-5 leading-snug">{p.title}</h3>
                <p className="text-bean text-sm mt-2 leading-relaxed">{p.copy}</p>
              </motion.div>
            ))}
          </div>
          </div>
        </div>
      </section>

      <PartnerSpotlight />

      {/* HOW WE WORK */}
      <Steps id="process" badge="How We Work" title="From First Call to Go-Live," highlight="in Four Steps." steps={STEPS} bg="bg-latte/40" />

      {/* INDUSTRIES */}
      <section className="pt-24 bg-cream">
        <SectionHeading tone="teal" badge="Industries" title="Built For" highlight="Different Businesses." />
      </section>
      <TrustMarquee heading="Retail · Manufacturing · Healthcare · Education · and more" photos />
      <div className="bg-cream text-center pt-8">
        <Link to="/industries" className="inline-flex items-center gap-1.5 text-sm font-bold text-teal hover:gap-2.5 transition-all">
          See how we help each industry <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <SupportBand />

      <FAQList faqs={FAQS} />

      <CTABand
        title="Make Your Business Smarter."
        text="Share your business challenges and receive an objective recommendation from our consultants."
        button="Talk To An Expert"
      />
    </>
  );
};

export default Home;
