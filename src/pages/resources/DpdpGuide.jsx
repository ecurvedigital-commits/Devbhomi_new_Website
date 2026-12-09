import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight, CalendarClock } from "lucide-react";
import useSeo from "../../hooks/useSeo";
import { PHOTOS } from "../../data/images";
import { articleSchema } from "../../data/schema";
import { DPDP_TIMELINE, DPDP_CONTROLS } from "../../data/dpdp";
import JsonLd from "../../components/seo/JsonLd";
import PageHero from "../../components/blocks/PageHero";
import ArticleLayout from "../../components/blocks/ArticleLayout";
import DataTable from "../../components/blocks/DataTable";
import Callout from "../../components/blocks/Callout";
import FAQList from "../../components/blocks/FAQList";
import ContactForm from "../../components/blocks/ContactForm";

const TITLE = "DPDP Act 2023 Explained for Businesses | Timeline, Duties, Penalties";
const DESC =
  "A plain-language guide to India's DPDP Act and Rules: who it applies to, what businesses must do, breach rules, penalties and the May 2027 deadline.";

const PENALTIES = [
  { failure: "Not taking reasonable security safeguards", crore: 250 },
  { failure: "Not reporting a breach", crore: 200 },
  { failure: "Breaking children's data rules", crore: 200 },
  { failure: "Other duties", crore: 50 },
];

const FAQS = [
  {
    q: "Does the DPDP Act apply to small businesses?",
    a: "Yes. It applies to anyone processing digital personal data, though some duties are heavier for large \"Significant Data Fiduciaries\".",
  },
  { q: "Is paper data covered?", a: "Only once it is digitised." },
  { q: "What is the deadline?", a: "Most duties apply from 13 May 2027." },
  { q: "Do I need a Data Protection Officer?", a: "Only Significant Data Fiduciaries must appoint one. Every business needs a contact for grievances." },
  { q: "Where do I start?", a: "With a data map and a security assessment." },
];

const Timeline = () => (
  <ol className="pl-0! relative">
    {DPDP_TIMELINE.map((t, i) => (
      <motion.li
        key={t.date}
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.15, duration: 0.6 }}
        className="pl-14! pb-8 last:pb-0 before:hidden!"
      >
        {i < DPDP_TIMELINE.length - 1 && <span className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-sand" aria-hidden="true" />}
        <span
          className={`absolute left-0 w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg ${
            i === DPDP_TIMELINE.length - 1 ? "bg-linear-to-br from-berry to-caramel ring-4 ring-berry/20" : "bg-mocha"
          }`}
          aria-hidden="true"
        >
          <CalendarClock className="w-4.5 h-4.5" />
        </span>
        <span className="block text-[12px] font-extrabold uppercase tracking-[0.12em] text-caramel">{t.date}</span>
        <span className="block text-mocha font-semibold mt-1">{t.what}</span>
      </motion.li>
    ))}
  </ol>
);

const PenaltyBars = () => (
  <div className="not-prose space-y-4 rounded-[22px] border border-sand bg-foam p-6 shadow-[0_18px_50px_rgba(11,37,69,0.08)]">
    <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-roast">Maximum penalty, ₹ crore</p>
    {PENALTIES.map((p, i) => (
      <div key={p.failure}>
        <div className="flex items-baseline justify-between gap-4 text-sm">
          <span className="font-semibold text-mocha">{p.failure}</span>
          <span className="font-display font-semibold text-berry whitespace-nowrap">₹{p.crore} crore</span>
        </div>
        <div className="mt-2 h-2.5 rounded-full bg-latte overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${(p.crore / 250) * 100}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="h-full rounded-full bg-linear-to-r from-caramel to-berry"
          />
        </div>
      </div>
    ))}
  </div>
);

const SECTIONS = [
  {
    id: "who",
    title: "Who does the DPDP Act apply to?",
    body: (
      <p>
        Any business or organisation that processes digital personal data in India: customer lists, employee records, patient files, student data, CCTV footage
        linked to people, and paper records that are later digitised.
      </p>
    ),
  },
  {
    id: "terms",
    title: "Key terms",
    body: (
      <DataTable
        caption="Key terms in the DPDP Act"
        columns={["Term", "Meaning"]}
        rows={[
          ["Data Principal", "The person whose data it is: your customer, employee or patient"],
          ["Data Fiduciary", "The business that decides why and how the data is used (you)"],
          ["Data Processor", "A vendor that processes data for you (payroll software, CRM, cloud provider, CA firm)"],
          ["Consent Manager", "A registered platform through which people give and withdraw consent"],
          ["Data Protection Board", "The body that hears complaints and imposes penalties"],
        ]}
      />
    ),
  },
  {
    id: "timeline",
    title: "DPDP timeline",
    body: (
      <>
        <Timeline />
        <Callout kind="warn">
          The government has discussed shortening the timeline for some large companies. We will update this table if the dates change.
        </Callout>
      </>
    ),
  },
  {
    id: "duties",
    title: "What your business must do",
    body: (
      <ul>
        <li><strong>Notice and consent:</strong> tell people clearly what data you collect and why, and get clear consent. Withdrawing consent must be as easy as giving it.</li>
        <li><strong>Purpose limitation:</strong> use data only for the purpose it was collected for.</li>
        <li><strong>Accuracy and rights:</strong> let people access, correct and erase their data, and give them a grievance contact.</li>
        <li><strong>Reasonable security safeguards:</strong> protect data from leaks, hacking and misuse, for example through encryption, access control, logging and backups.</li>
        <li><strong>Retention:</strong> delete data when it is no longer needed.</li>
        <li><strong>Children&apos;s data:</strong> get verifiable parental consent before processing data of anyone under 18.</li>
        <li><strong>Vendors:</strong> make sure your processors protect data too, through written contracts.</li>
      </ul>
    ),
  },
  {
    id: "breach",
    title: "What to do after a data breach",
    body: (
      <ol>
        <li>Inform the Data Protection Board and the affected people without delay.</li>
        <li>Send a detailed report to the Board within 72 hours.</li>
        <li>Keep logs, so you can show what happened. The Rules require logs to be kept for at least one year.</li>
      </ol>
    ),
  },
  {
    id: "penalties",
    title: "Penalties",
    body: (
      <>
        <PenaltyBars />
        <p>These are the legal maximums. The Board decides each penalty based on the nature and seriousness of the failure.</p>
      </>
    ),
  },
  {
    id: "cybersecurity",
    title: "How cybersecurity helps you comply",
    body: (
      <>
        <DataTable caption="DPDP requirements and the security controls that support them" columns={["DPDP requirement", "Security control"]} rows={DPDP_CONTROLS} />
        <p>
          See how we implement these controls with Matisoft Labs on our <Link to="/solutions/cybersecurity">Cybersecurity page</Link>, and how{" "}
          <Link to="/solutions/cloud-backup">automatic cloud backup</Link> protects data from loss.
        </p>
      </>
    ),
  },
  {
    id: "plan",
    title: "A 5-step plan to start today",
    body: (
      <ol>
        <li><strong>Map your data:</strong> what personal data you hold, where, and who uses it.</li>
        <li><strong>Update notices and consent forms</strong> on your website, billing counter and HR forms.</li>
        <li><strong>Get a security gap assessment:</strong> devices, USB drives, access, logs and backups.</li>
        <li><strong>Review vendor contracts.</strong></li>
        <li><strong>Write a breach response plan.</strong></li>
      </ol>
    ),
  },
];

const ReadinessCard = () => (
  <div className="rounded-[22px] bg-mocha text-cream p-6 relative overflow-hidden">
    <div className="absolute -top-16 -right-16 w-44 h-44 bg-berry/40 rounded-full blur-3xl animate-blob" />
    <ShieldCheck className="relative w-8 h-8 text-honey" />
    <p className="relative font-display text-lg font-semibold mt-3 leading-snug">Free 30-minute DPDP readiness check</p>
    <p className="relative text-sand/75 text-sm mt-2">With a DBCPL consultant.</p>
    <a href="#dpdp-check" className="relative mt-5 inline-flex items-center gap-2 bg-cream text-mocha font-bold text-sm px-5 py-3 rounded-xl hover:bg-white transition">
      Book My Check <ArrowRight className="w-4 h-4" />
    </a>
  </div>
);

const DpdpGuide = () => {
  useSeo(TITLE, DESC);
  return (
    <>
      <JsonLd data={articleSchema({ headline: "DPDP Act 2023: A Plain-Language Guide for Indian Businesses", description: DESC, path: "/dpdp-act-guide" })} />
      {/* VERIFY: embed the 10-minute DPDP video here and add VideoObject schema once the video is published. */}
      <PageHero
        bg={PHOTOS.officeCorridor}
        lottie="shield"
        tone="berry"
        eyebrow="DPDP Act Guide"
        title="DPDP Act 2023: A Plain-Language Guide for"
        highlight="Indian Businesses"
        subtitle="India's Digital Personal Data Protection Act, 2023 (DPDP Act) is the country's first full data privacy law. Its rules were notified in November 2025, and most duties apply from 13 May 2027. If your business keeps personal data of customers, employees, patients or students in digital form, this law applies to you, whatever your size."
        cta="Free Readiness Check"
        ctaHref="#dpdp-check"
        secondary={{ label: "Read the Guide", href: "#guide" }}
        image={{ id: PHOTOS.padlockKeyboard, alt: "Padlock on a laptop keyboard, representing personal data protection" }}
        panel={{ icon: ShieldCheck, title: "Most duties apply from 13 May 2027", items: ["Notice & consent", "Security safeguards", "Breach reporting", "Rights & penalties"] }}
      />
      <div id="guide" className="scroll-mt-24">
        <ArticleLayout
          sections={SECTIONS}
          aside={<ReadinessCard />}
          intro={
            <>
              <p>This guide explains what the Act means for your business in plain language.</p>
              <Callout kind="info">This guide is for awareness and is not legal advice.</Callout>
            </>
          }
        />
      </div>
      <ContactForm
        id="dpdp-check"
        defaultInterest="DPDP Readiness Check"
        badge="Free 30-minute check"
        title="Free 30-Minute DPDP Readiness Check."
        intro="Talk to a DBCPL consultant about the personal data you hold, the gaps in your security and where to start."
        submitLabel="Book My Readiness Check"
        thankYou="/thank-you/dpdp-check"
      />
      <FAQList faqs={FAQS} />
    </>
  );
};

export default DpdpGuide;
