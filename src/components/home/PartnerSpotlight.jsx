import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, BadgeCheck, KeyRound, GraduationCap, PhoneCall } from "lucide-react";
import { PHOTOS } from "../../data/images";
import { SOLUTIONS, TONES } from "../../data/site";
import Photo from "../ui/Photo";
import SectionHeading from "../ui/SectionHeading";

const ease = [0.16, 1, 0.3, 1];
const byPath = Object.fromEntries(SOLUTIONS.map((s) => [s.path, s]));

// Glow colour per tone, for the mouse-follow spotlight.
const GLOW = {
  caramel: "30,111,217",
  teal: "14,116,144",
  sage: "15,157,138",
  berry: "79,70,229",
  honey: "79,179,255",
};

const PARTNERS = [
  { brand: "Tally", path: "/solutions/tallyprime", covers: ["Licences & renewals", "TDL customisation", "AMC & support"] },
  { brand: "Vtiger", path: "/solutions/vtiger-crm", covers: ["CRM setup", "Data migration", "Sales-team training"] },
  { brand: "Keka", path: "/solutions/keka-hrms", covers: ["HRMS onboarding", "Payroll configuration", "HR-team training"] },
  { brand: "Matisoft Labs", path: "/solutions/cybersecurity", covers: ["Security assessment", "Solution setup", "Ongoing support"] },
];

const PROMISES = [
  { icon: KeyRound, title: "Genuine licences only", copy: "Bought through the official partner channel." },
  { icon: GraduationCap, title: "Set up by trained consultants", copy: "Configured around your business processes." },
  { icon: PhoneCall, title: "One local number to call", copy: "Direct access to our Dehradun support team." },
];

const PartnerCard = ({ p, i }) => {
  const s = byPath[p.path];
  const t = TONES[s.tone];
  const ref = useRef(null);

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: 12 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: i * 0.1, ease }}
      style={{ transformPerspective: 900 }}
    >
      <Link
        ref={ref}
        to={p.path}
        onMouseMove={onMove}
        style={{ "--glow": GLOW[s.tone], "--mx": "50%", "--my": "0%" }}
        className="group relative flex flex-col h-full rounded-[28px] p-px overflow-hidden bg-cream/10 hover:-translate-y-1.5 transition-transform duration-500"
      >
        {/* Border light that follows the cursor */}
        <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(260px_circle_at_var(--mx)_var(--my),rgba(var(--glow),0.9),transparent_65%)]" />

        <span className="relative flex flex-col h-full rounded-[27px] bg-[#0d2847] p-6 overflow-hidden">
          {/* Inner spotlight */}
          <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(320px_circle_at_var(--mx)_var(--my),rgba(var(--glow),0.18),transparent_70%)]" />

          <span className="relative flex items-start justify-between">
            <span className={`w-12 h-12 rounded-2xl bg-linear-to-br ${t.grad} text-white flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500`}>
              <s.icon className="w-6 h-6" />
            </span>
            <span className="w-9 h-9 rounded-full border border-cream/15 flex items-center justify-center text-cream/60 group-hover:bg-cream group-hover:text-mocha group-hover:rotate-45 transition-all duration-500">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </span>

          <span className="relative mt-6 inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-honey">
            <BadgeCheck className="w-3.5 h-3.5" /> Authorised Partner
          </span>
          <span className="relative font-display text-3xl font-semibold text-cream mt-1.5">{p.brand}</span>
          <span className="relative text-sm text-sand/70 mt-1">{s.tagline}</span>

          <span className="relative mt-6 pt-5 border-t border-cream/10 flex flex-col gap-2.5">
            {p.covers.map((c, j) => (
              <span
                key={c}
                className="flex items-center gap-2.5 text-sm text-sand/85 group-hover:translate-x-1 transition-transform duration-500"
                style={{ transitionDelay: `${j * 60}ms` }}
              >
                <span className={`w-1.5 h-1.5 rounded-full bg-linear-to-r ${t.grad}`} />
                {c}
              </span>
            ))}
          </span>
        </span>
      </Link>
    </motion.div>
  );
};

const PartnerSpotlight = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section ref={ref} id="partners" className="relative py-24 bg-mocha overflow-hidden">
      {/* Parallax photo backdrop */}
      <motion.div style={{ y: bgY }} className="absolute -inset-y-[15%] inset-x-0 opacity-25">
        <Photo id={PHOTOS.towersFog} alt="" className="absolute inset-0" sizes="100vw" />
      </motion.div>
      <div className="absolute inset-0 bg-linear-to-b from-mocha via-mocha/85 to-mocha" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[50rem] h-[30rem] rounded-full bg-caramel/20 blur-[120px] animate-blob" />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          dark
          tone="honey"
          badge="Authorised Partners"
          title="Trusted Software,"
          highlight="Properly Implemented."
          subtitle="We are an authorised partner for the products we recommend, so you get genuine licences and a team that knows them well."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PARTNERS.map((p, i) => (
            <PartnerCard key={p.brand} p={p} i={i} />
          ))}
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-4">
          {PROMISES.map((x, i) => (
            <motion.div
              key={x.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease }}
              className="group flex items-center gap-4 rounded-2xl border border-cream/10 bg-cream/[0.04] backdrop-blur-sm p-4 hover:bg-cream/[0.08] transition-colors"
            >
              <span className="relative w-11 h-11 shrink-0 rounded-xl bg-honey/15 text-honey flex items-center justify-center">
                <span className="absolute inset-0 rounded-xl border border-honey/40 animate-ping opacity-0 group-hover:opacity-60" />
                <x.icon className="w-5 h-5" />
              </span>
              <span>
                <span className="block text-sm font-bold text-cream">{x.title}</span>
                <span className="block text-xs text-sand/65 mt-0.5">{x.copy}</span>
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnerSpotlight;
