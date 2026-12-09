import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, MessageCircle, Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import { PHOTOS } from "../../data/images";
import { CONTACT, OPENING_HOURS } from "../../data/site";
import Photo from "../ui/Photo";
import LottieAnim from "../ui/LottieAnim";

const ease = [0.16, 1, 0.3, 1];

// The live "Open now" badge appears only when OPENING_HOURS is confirmed in site.js (VERIFY there).
const toMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
const fmt12 = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return `${((h + 11) % 12) + 1}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "AM" : "PM"}`; };
const DAY_SHORT = { Monday: "Mon", Tuesday: "Tue", Wednesday: "Wed", Thursday: "Thu", Friday: "Fri", Saturday: "Sat", Sunday: "Sun" };
const DAY_NEXT = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DAY_LONG = Object.fromEntries(Object.entries(DAY_SHORT).map(([l, s]) => [s, l]));

/** Whether the Dehradun office is open right now, worked out in India time. Null when hours are not confirmed. */
const officeStatus = () => {
  if (!OPENING_HOURS) return null;
  const OPEN_MIN = toMin(OPENING_HOURS.opens);
  const CLOSE_MIN = toMin(OPENING_HOURS.closes);
  const workdays = OPENING_HOURS.days.map((d) => DAY_SHORT[d]);
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false })
      .formatToParts(new Date())
      .map((p) => [p.type, p.value])
  );
  const mins = (+parts.hour % 24) * 60 + +parts.minute;
  const workday = workdays.includes(parts.weekday);
  if (workday && mins >= OPEN_MIN && mins < CLOSE_MIN) return { open: true, label: "Open now", note: "Our support team is available" };
  let opensWhen = "today";
  if (!(workday && mins < OPEN_MIN)) {
    const start = DAY_NEXT.indexOf(parts.weekday);
    const next = [1, 2, 3, 4, 5, 6, 7].map((k) => DAY_NEXT[(start + k) % 7]).find((d) => workdays.includes(d));
    opensWhen = next === DAY_NEXT[(start + 1) % 7] ? "tomorrow" : DAY_LONG[next];
  }
  return { open: false, label: "Closed now", note: `Opens ${opensWhen} at ${fmt12(OPENING_HOURS.opens)} IST` };
};

const CHANNELS = [
  { icon: Phone, label: "Call us", value: CONTACT.phone, href: CONTACT.phoneHref, cls: "from-caramel to-honey" },
  { icon: MessageCircle, label: "WhatsApp", value: "Send a message", href: CONTACT.whatsapp, external: true, cls: "from-sage to-teal" },
  { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}`, cls: "from-teal to-sage" },
  { icon: MapPin, label: "Visit", value: CONTACT.address, to: "/contact", cls: "from-berry to-caramel" },
];

const ChannelCard = ({ c, i }) => {
  const inner = (
    <>
      <span className={`relative w-12 h-12 shrink-0 rounded-2xl bg-linear-to-br ${c.cls} text-white flex items-center justify-center shadow-lg`}>
        <span className={`absolute inset-0 rounded-2xl bg-linear-to-br ${c.cls} opacity-0 group-hover:opacity-70 group-hover:animate-ping`} />
        <c.icon className="relative w-5 h-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[10px] font-extrabold uppercase tracking-[0.14em] text-honey">{c.label}</span>
        <span className="block text-sm sm:text-base font-semibold text-cream truncate mt-0.5">{c.value}</span>
      </span>
      <ArrowRight className="w-4 h-4 text-cream/40 group-hover:text-honey group-hover:translate-x-1 transition-all shrink-0" />
    </>
  );
  const cls =
    "group flex items-center gap-4 rounded-2xl border border-cream/15 bg-mocha/40 backdrop-blur-md p-4 hover:bg-mocha/60 hover:border-honey/40 hover:-translate-y-0.5 transition-all duration-300";

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: 0.15 + i * 0.1, ease }}
    >
      {c.to ? (
        <Link to={c.to} className={cls}>{inner}</Link>
      ) : (
        <a href={c.href} className={cls} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {inner}
        </a>
      )}
    </motion.div>
  );
};

const SupportBand = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1.05, 1.15]);

  const [status, setStatus] = useState(officeStatus);
  useEffect(() => {
    const id = setInterval(() => setStatus(officeStatus()), 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <section ref={ref} id="support" className="relative py-24 sm:py-28 overflow-hidden bg-mocha">
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute -inset-y-[18%] inset-x-0">
        <Photo id={PHOTOS.mountainsSunrise} alt="" className="absolute inset-0" sizes="100vw" />
      </motion.div>
      <div className="absolute inset-0 bg-linear-to-r from-mocha via-mocha/85 to-mocha/45" />
      <div className="absolute inset-0 bg-linear-to-t from-mocha/70 via-transparent to-mocha/40" />

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          {status && (
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`inline-flex items-center gap-2 text-xs font-bold px-3.5 py-1.5 rounded-full border backdrop-blur ${
              status.open ? "bg-sage/20 border-sage/40 text-[#bfe3c8]" : "bg-cream/10 border-cream/20 text-sand"
            }`}
          >
            {status.open ? (
              <LottieAnim name="pulse" className="w-6 h-6 -my-1 -ml-1.5" />
            ) : (
              <span className="w-2 h-2 rounded-full bg-sand/60" />
            )}
            {status.label} · {status.note}
          </motion.span>
          )}

          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-cream leading-[1.1] tracking-tight mt-6">
            {["Dedicated", "support,", "based", "in"].map((w, i) => (
              <motion.span
                key={w}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.07, ease }}
                className="inline-block mr-[0.25em]"
              >
                {w}
              </motion.span>
            ))}
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.45, ease }}
              className="inline-block text-shine text-shine-light"
            >
              Uttarakhand.
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-sand/80 text-base sm:text-lg leading-relaxed mt-5 max-w-lg"
          >
            Our consultants provide responsive assistance for accounting, payroll, CRM and security queries. You work with the same team that implemented your system, by phone, WhatsApp, email or in person.
          </motion.p>

          {CONTACT.hours && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center gap-3 mt-7 text-sm text-sand/75"
          >
            <span className="w-10 h-10 rounded-xl bg-cream/10 border border-cream/15 flex items-center justify-center text-honey">
              <Clock className="w-4.5 h-4.5" />
            </span>
            <span>
              <span className="block text-[10px] font-extrabold uppercase tracking-[0.14em] text-honey">Office hours</span>
              <span className="block font-semibold text-cream">{CONTACT.hours}</span>
            </span>
          </motion.div>
          )}
        </div>

        <div className="flex flex-col gap-3.5">
          {CHANNELS.map((c, i) => (
            <ChannelCard key={c.label} c={c} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SupportBand;
