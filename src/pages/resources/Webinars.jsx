import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CalendarDays, Clock, MonitorPlay, Mic2, CheckCircle2, Users, Send, PlayCircle, FileText, Presentation } from "lucide-react";
import useSeo from "../../hooks/useSeo";
import { PHOTOS } from "../../data/images";
import { CONTACT, COMPANY, SITE_URL } from "../../data/site";
import { UPCOMING_EVENTS, PAST_EVENTS } from "../../data/events";
import JsonLd from "../../components/seo/JsonLd";
import PageHero from "../../components/blocks/PageHero";
import ConsentBoxes from "../../components/blocks/ConsentBoxes";
import { inputCls, labelCls, consentLines } from "../../components/blocks/formStyles";
import SectionHeading from "../../components/ui/SectionHeading";
import LottieAnim from "../../components/ui/LottieAnim";
import Reveal from "../../components/ui/Reveal";

const TITLE = "Free Webinars on HR, Tally & Cybersecurity | DevBhoomi Consulting";
const DESC = "Join DBCPL's free webinars and events on payroll automation, TallyPrime, CRM and DPDP compliance. Register now or watch past sessions.";

const eventSchema = (e) => ({
  "@context": "https://schema.org",
  "@type": "Event",
  name: e.title,
  startDate: e.startDate,
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: { "@type": "VirtualLocation", url: `${SITE_URL}/webinars` },
  description: e.learn.join("; "),
  organizer: { "@type": "Organization", name: COMPANY, url: SITE_URL },
  isAccessibleForFree: true,
});

const EventCard = ({ e, onRegister }) => (
  <motion.article
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    className="group relative grid lg:grid-cols-5 rounded-[30px] overflow-hidden border border-sand bg-foam shadow-[0_30px_80px_rgba(11,37,69,0.12)]"
  >
    <div className="lg:col-span-2 relative bg-mocha text-cream p-8 overflow-hidden">
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-teal/40 rounded-full blur-3xl animate-blob" />
      <div className="absolute -bottom-24 -right-16 w-64 h-64 bg-caramel/40 rounded-full blur-3xl animate-blob [animation-delay:-6s]" />
      <span className="relative inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.14em] bg-white/10 border border-white/15 rounded-full px-3 py-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] animate-pulse" /> Upcoming · {e.product}
      </span>
      <div className="relative mt-8 space-y-4 text-sm">
        <p className="flex items-start gap-3"><CalendarDays className="w-4.5 h-4.5 text-honey shrink-0 mt-0.5" />{e.startDate ? new Date(e.startDate).toLocaleString("en-IN", { dateStyle: "full", timeStyle: "short", timeZone: "Asia/Kolkata" }) : e.dateLabel}</p>
        {e.duration && <p className="flex items-center gap-3"><Clock className="w-4.5 h-4.5 text-honey shrink-0" />{e.duration}</p>}
        {e.platform && <p className="flex items-center gap-3"><MonitorPlay className="w-4.5 h-4.5 text-honey shrink-0" />{e.platform}</p>}
        <p className="flex items-start gap-3"><Mic2 className="w-4.5 h-4.5 text-honey shrink-0 mt-0.5" />{e.hosts}</p>
      </div>
      <div className="relative w-24 h-24 mt-8">
        <LottieAnim name="pulse" className="w-full h-full" />
      </div>
    </div>
    <div className="lg:col-span-3 p-8 sm:p-10">
      {e.provisional && <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-bean/70 mb-2">Working title · details to be confirmed</p>}
      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-mocha leading-tight">{e.title}</h3>
      <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-caramel mt-6">You will learn</p>
      <ul className="mt-3 space-y-2.5">
        {e.learn.map((l, i) => (
          <motion.li
            key={l}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="flex items-start gap-3 text-roast"
          >
            <CheckCircle2 className="w-5 h-5 text-sage shrink-0 mt-0.5" /> {l}
          </motion.li>
        ))}
      </ul>
      <p className="flex items-start gap-3 mt-6 p-4 rounded-2xl bg-latte/70 text-sm text-roast">
        <Users className="w-5 h-5 text-teal shrink-0" />
        <span><span className="font-bold text-mocha">Who should attend:</span> {e.audience}</span>
      </p>
      <button
        onClick={() => onRegister(e)}
        className="mt-7 inline-flex items-center gap-2 bg-mocha hover:bg-[#133A6B] text-white font-semibold text-sm px-7 py-4 rounded-xl shadow-lg transition hover:scale-[1.02]"
      >
        Register <Send className="w-4 h-4" />
      </button>
    </div>
  </motion.article>
);

const Field = ({ id, label, children }) => (
  <div>
    <label htmlFor={id} className={labelCls}>{label}</label>
    {children}
  </div>
);

const RegistrationForm = ({ event }) => {
  const navigate = useNavigate();
  const onSubmit = (ev) => {
    ev.preventDefault();
    const d = Object.fromEntries(new FormData(ev.currentTarget));
    const body = [
      `Webinar: ${event.title}`,
      `Name: ${d.name}`,
      `Work email: ${d.email}`,
      `Phone: ${d.phone}`,
      `Company: ${d.company}`,
      `Job title: ${d.job || "-"}`,
      `Number of employees: ${d.employees || "-"}`,
      `Current payroll software: ${d.payroll || "-"}`,
      "",
      ...consentLines(d),
    ].join("\n");
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Webinar registration: ${d.name}`)}&body=${encodeURIComponent(body)}`;
    navigate("/thank-you/webinar", { state: { viaEmail: true } });
  };

  return (
    <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-5">
      <Field id="wr-name" label="Name"><input id="wr-name" name="name" required autoComplete="name" className={inputCls} /></Field>
      <Field id="wr-email" label="Work email"><input id="wr-email" name="email" type="email" required autoComplete="email" className={inputCls} /></Field>
      <Field id="wr-phone" label="Phone"><input id="wr-phone" name="phone" type="tel" required autoComplete="tel" placeholder="+91" className={inputCls} /></Field>
      <Field id="wr-company" label="Company"><input id="wr-company" name="company" required autoComplete="organization" className={inputCls} /></Field>
      <Field id="wr-job" label="Job title"><input id="wr-job" name="job" autoComplete="organization-title" className={inputCls} /></Field>
      <Field id="wr-employees" label="Number of employees">
        <select id="wr-employees" name="employees" className={inputCls} defaultValue="">
          <option value="" disabled>Select</option>
          {["Under 50", "50 – 199", "200 – 499", "500 – 999", "1,000 – 3,000", "Over 3,000"].map((o) => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <div className="sm:col-span-2">
        <Field id="wr-payroll" label="Current payroll software"><input id="wr-payroll" name="payroll" placeholder="e.g. Excel, Tally, other software" className={inputCls} /></Field>
      </div>
      <div className="sm:col-span-2"><ConsentBoxes id="wr" /></div>
      <button type="submit" className="sm:col-span-2 py-4 bg-linear-to-r from-caramel to-honey text-white font-bold rounded-xl shadow-xl shadow-caramel/25 text-sm uppercase tracking-wide flex items-center justify-center gap-2">
        Register Free <Send className="w-4 h-4" />
      </button>
    </form>
  );
};

const Webinars = () => {
  useSeo(TITLE, DESC);
  const [selected, setSelected] = useState(UPCOMING_EVENTS[0]);
  const register = (e) => {
    setSelected(e);
    document.getElementById("register")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {UPCOMING_EVENTS.filter((e) => e.startDate).map((e) => <JsonLd key={e.id} data={eventSchema(e)} />)}
      <PageHero
        bg={PHOTOS.boardroomGlass}
        lottie="pulse"
        tone="teal"
        eyebrow="Webinars & Events"
        title="Webinars &"
        highlight="Events"
        subtitle="Practical sessions for business owners, HR heads and finance teams. No sales pitch, just what you need to know and how to apply it."
        cta="See Upcoming Events"
        ctaHref="#upcoming"
        secondary={{ label: "Past Sessions", href: "#past" }}
        image={{ id: PHOTOS.training, alt: "Audience attending a business training session" }}
      />

      <section id="upcoming" className="relative py-24 bg-cream scroll-mt-24">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading tone="teal" badge="Upcoming" title="Upcoming" highlight="Sessions." />
          <div className="space-y-8">
            {UPCOMING_EVENTS.map((e) => <EventCard key={e.id} e={e} onRegister={register} />)}
          </div>
        </div>
      </section>

      {selected && (
        <section id="register" className="relative py-24 bg-latte/50 scroll-mt-24">
          <div className="max-w-3xl mx-auto px-6">
            <SectionHeading tone="caramel" badge="Free Registration" title="Register for" highlight="the Webinar." subtitle={selected.title} />
            <Reveal>
              <div className="rounded-[30px] bg-foam border border-sand p-7 sm:p-10 shadow-[0_30px_80px_rgba(11,37,69,0.10)]">
                <RegistrationForm event={selected} />
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <section id="past" className="relative py-24 bg-cream scroll-mt-24">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading tone="berry" badge="Past Events" title="Recordings" highlight="& Slides." subtitle="Recordings and slides from earlier sessions, with a short summary of each." />
          {PAST_EVENTS.length ? (
            <div className="grid md:grid-cols-2 gap-5">
              {PAST_EVENTS.map((p) => (
                <article key={p.title} className="rounded-[24px] bg-foam border border-sand p-7">
                  <p className="text-xs font-bold text-caramel">{p.date}</p>
                  <h3 className="font-display text-xl font-semibold text-mocha mt-1">{p.title}</h3>
                  <p className="text-sm text-bean mt-2">{p.summary}</p>
                  <div className="flex gap-4 mt-4 text-sm font-semibold">
                    {p.recording && <a href={p.recording} className="inline-flex items-center gap-1.5 text-caramel"><PlayCircle className="w-4 h-4" /> Recording</a>}
                    {p.slides && <a href={p.slides} className="inline-flex items-center gap-1.5 text-caramel"><FileText className="w-4 h-4" /> Slides</a>}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="rounded-[26px] border-2 border-dashed border-sand bg-foam/60 p-10 text-center">
                <Presentation className="w-10 h-10 text-caramel mx-auto" />
                <p className="font-display text-xl font-semibold text-mocha mt-4">Recordings will appear here after each session.</p>
                <p className="text-sm text-bean mt-2">Register for an upcoming webinar to receive the recording and slides.</p>
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
};

export default Webinars;
