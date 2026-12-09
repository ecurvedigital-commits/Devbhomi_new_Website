import { RefreshCcw, ShieldCheck, BellRing, PhoneCall, DownloadCloud, FileCheck2, Receipt, Landmark, MessageCircle, Network, HardDrive, CheckCircle2, XCircle, Cloud, Code2, Calculator, Newspaper } from "lucide-react";
import { motion } from "framer-motion";
import useSeo from "../../hooks/useSeo";
import { PHOTOS } from "../../data/images";
import { waLink } from "../../data/site";
import { serviceSchema } from "../../data/schema";
import JsonLd from "../../components/seo/JsonLd";
import PageHero from "../../components/blocks/PageHero";
import SplitList from "../../components/blocks/SplitList";
import FeatureGrid from "../../components/blocks/FeatureGrid";
import DataTable from "../../components/blocks/DataTable";
import FAQList from "../../components/blocks/FAQList";
import RelatedLinks from "../../components/blocks/RelatedLinks";
import ContactForm from "../../components/blocks/ContactForm";
import SectionHeading from "../../components/ui/SectionHeading";
import Reveal from "../../components/ui/Reveal";
import RenewalCalculator from "../../components/tally/RenewalCalculator";

const TITLE = "Tally TSS Renewal in Dehradun | Renew Early, Get 1 Month Free";
const DESC = "Renew your TallyPrime TSS before expiry and get 1 extra month free. GST filing, e-invoice, banking and new releases. Renew with DBCPL, Dehradun.";

const INCLUDED = [
  { title: "Every new TallyPrime release and statutory update", icon: DownloadCloud },
  { title: "Connected GST", copy: "Upload and file returns, and reconcile GSTR-2A/2B, from inside TallyPrime." },
  { title: "e-Invoice and e-way bill generation in one click" },
  { title: "Connected banking", copy: "Automatic bank reconciliation and payments." },
  { title: "WhatsApp", copy: "Send invoices and reports to customers directly from Tally." },
  { title: "Remote access to reports and data sync between branches" },
  { title: "TallyDrive cloud backup of your company data" },
];

const KEEPS = ["TallyPrime continues to work", "Your company data stays safe"];
const STOPS = [
  { label: "GST filing", icon: FileCheck2 },
  { label: "e-Invoice & e-way bill", icon: Receipt },
  { label: "Connected banking", icon: Landmark },
  { label: "WhatsApp features", icon: MessageCircle },
  { label: "New releases for GST changes", icon: Network },
  { label: "The 1-month early-renewal benefit", icon: HardDrive },
];

const WHY = [
  { title: "Updated to the Latest Release", copy: "We update your TallyPrime to the latest release after renewal.", icon: DownloadCloud },
  { title: "Backups Checked", copy: "We check that your backups are running correctly.", icon: ShieldCheck },
  { title: "Reminders Before Every Expiry", copy: "We remind you before every expiry, so you never miss the free month.", icon: BellRing },
  { title: "One Local Number", copy: "One local number for any Tally problem during the year.", icon: PhoneCall },
];

const FAQS = [
  {
    q: "How do I know when my TSS expires?",
    a: "TallyPrime shows a reminder when renewal is due. You can also send us your serial number on WhatsApp and we will check it for you.",
  },
  {
    q: "What is the renewal price?",
    // VERIFY: insert the current Silver and Gold TSS prices from Tally's price list.
    a: "It depends on your edition (Silver or Gold). Contact us for the current renewal price from Tally's price list. GST is extra and prices are subject to change.",
  },
  {
    q: "Can I renew for 2 years?",
    // VERIFY: confirm multi-year availability and any discount with Tally.
    a: "Please ask us. We will confirm the current multi-year options with Tally before you renew.",
  },
  { q: "Will my data or settings change after renewal?", a: "No. Renewal only extends your services." },
  { q: "I renewed late. Can I still get the extra month?", a: "No. The extra month applies only when you renew before expiry." },
];

const RELATED = [
  { name: "TallyPrime", tagline: "Licences, implementation and support", path: "/solutions/tallyprime", icon: Calculator, tone: "caramel" },
  { name: "TallyPrime Cloud Access", tagline: "Use your Tally from any device", path: "/tally/cloud-access", icon: Cloud, tone: "teal" },
  { name: "Tally TDL Customisation", tagline: "Formats, reports and integrations", path: "/tally/tdl-customisation", icon: Code2, tone: "berry" },
  { name: "Silver vs Gold", tagline: "Which TallyPrime edition do you need?", path: "/blog/tallyprime-silver-vs-gold", icon: Newspaper, tone: "sage" },
];

const ExpirySection = () => (
  <section className="relative py-24 bg-latte/50 overflow-hidden">
    <div className="relative max-w-6xl mx-auto px-6">
      <SectionHeading tone="berry" badge="If TSS Expires" title="What Happens If Your" highlight="TSS Expires?" subtitle="TallyPrime keeps working and your data stays safe, but the connected services stop." />
      <div className="grid lg:grid-cols-5 gap-5">
        <Reveal className="lg:col-span-2">
          <div className="h-full rounded-[26px] border border-sage/30 bg-foam p-7">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-sage">Keeps working</p>
            <ul className="mt-5 space-y-3">
              {KEEPS.map((k) => (
                <li key={k} className="flex items-center gap-3 font-semibold text-mocha">
                  <CheckCircle2 className="w-5 h-5 text-sage shrink-0" /> {k}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-3">
          <div className="h-full rounded-[26px] bg-mocha text-cream p-7 relative overflow-hidden">
            <div className="absolute -bottom-16 -right-16 w-56 h-56 bg-berry/40 rounded-full blur-3xl animate-blob" />
            <p className="relative text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#fca5a5]">Stops after expiry</p>
            <ul className="relative mt-5 grid sm:grid-cols-2 gap-3">
              {STOPS.map((s, i) => (
                <motion.li
                  key={s.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.07 }}
                  className="flex items-center gap-3 text-sm font-semibold bg-white/[0.05] border border-white/10 rounded-xl px-4 py-3"
                >
                  <XCircle className="w-4.5 h-4.5 text-[#fca5a5] shrink-0" />
                  <span className="line-through decoration-[#fca5a5]/60">{s.label}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

const EarlyRenewal = () => (
  <section id="early-renewal" className="relative py-24 bg-cream overflow-hidden">
    <div className="absolute top-20 -left-40 w-[420px] h-[420px] bg-honey/15 rounded-full blur-3xl animate-blob" />
    <div className="relative max-w-7xl mx-auto px-6">
      <SectionHeading badge="Early-Renewal Benefit" title="The Early-Renewal Benefit," highlight="Explained." />
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          <DataTable
            caption="How the renewal date affects your new TSS period"
            columns={["You renew", "Your new TSS runs"]}
            rows={[
              ["Before your current expiry date", "1 year from your current expiry date, plus 1 extra month free"],
              ["After your TSS has expired", "1 year from the renewal date, with no extra month"],
            ]}
            highlight={-1}
          />
          <Reveal>
            <div className="rounded-2xl border border-caramel/25 bg-caramel/[0.06] p-5 text-sm text-roast leading-relaxed">
              <span className="font-bold text-mocha">Example:</span> if your TSS expires on 31 January and you renew on 20 January, your new TSS runs to 31 January next
              year, plus one more month.
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1} x={30} y={0}>
          <RenewalCalculator />
        </Reveal>
      </div>
    </div>
  </section>
);

const TssRenewal = () => {
  useSeo(TITLE, DESC);
  return (
    <>
      <JsonLd data={serviceSchema({ name: "TallyPrime TSS Renewal", description: DESC, path: "/tally/tss-renewal", serviceType: "Software subscription renewal" })} />
      <PageHero
        bg={PHOTOS.officeBright}
        lottie="analytics"
        eyebrow="Tally TSS Renewal"
        title="Renew Your TallyPrime TSS and Get"
        highlight="1 Extra Month Free"
        subtitle="Renew your Tally Software Services (TSS) before it expires and Tally gives you one extra month of TSS at no extra cost. Renew through DevBhoomi Consulting, your Tally Certified Partner in Dehradun, and we will handle the activation, update your TallyPrime and check your backups."
        cta="Renew My TSS"
        ctaHref="#enquiry"
        secondary={{ label: "Check My Expiry Date", href: waLink("Hello DevBhoomi Consulting, please check my TallyPrime TSS expiry date. My serial number is: "), whatsapp: true }}
        image={{ id: PHOTOS.receiptsCalculator, alt: "Accountant reviewing invoices with a calculator" }}
        panel={{ icon: RefreshCcw, title: "Renew before expiry", items: ["1 extra month free", "Activation handled", "TallyPrime updated", "Backups checked"] }}
      />
      <SplitList
        badge="What Is TSS?"
        title="TSS Keeps Your TallyPrime"
        highlight="Up to Date and Connected."
        intro="Tally Software Services (TSS) is TallyPrime's annual subscription. Your TallyPrime licence keeps working without it, but TSS is what keeps it up to date and connected: new releases, the latest GST and statutory changes, and online services that save hours every month."
        items={INCLUDED}
        image={{ id: PHOTOS.analyticsLaptop, alt: "TallyPrime reports and analytics on a laptop screen" }}
      />
      <ExpirySection />
      <EarlyRenewal />
      <FeatureGrid badge="Why DBCPL" title="Why Renew" highlight="With DBCPL?" items={WHY} cols={4} />
      <FAQList faqs={FAQS} />
      <RelatedLinks badge="Tally Services" title="More for Your" highlight="TallyPrime." items={RELATED} />
      <ContactForm defaultInterest="Tally TSS Renewal" title="Renew Your TSS." badge="TSS renewal" submitLabel="Request Renewal" intro="Share your details and serial number if you have it. Our Tally team will confirm your expiry date and the renewal price." />
    </>
  );
};

export default TssRenewal;
