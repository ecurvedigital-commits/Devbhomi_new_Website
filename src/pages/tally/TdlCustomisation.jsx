import { FileText, BarChart3, FileSpreadsheet, MessageCircle, ScanBarcode, PlugZap, ShieldAlert, MessagesSquare, FileSignature, FlaskConical, Rocket, BadgeCheck, MapPin, RefreshCcw, Cloud, Calculator, Code2 } from "lucide-react";
import { motion } from "framer-motion";
import useSeo from "../../hooks/useSeo";
import { PHOTOS } from "../../data/images";
import { serviceSchema } from "../../data/schema";
import JsonLd from "../../components/seo/JsonLd";
import PageHero from "../../components/blocks/PageHero";
import FeatureGrid from "../../components/blocks/FeatureGrid";
import Steps from "../../components/blocks/Steps";
import FAQList from "../../components/blocks/FAQList";
import RelatedLinks from "../../components/blocks/RelatedLinks";
import ContactForm from "../../components/blocks/ContactForm";

const TITLE = "Tally TDL Customisation & Add-ons | Custom Reports, Dehradun";
const DESC = "Custom invoice formats, reports, Excel import, WhatsApp reminders and integrations for TallyPrime. TDL development by DBCPL, Dehradun.";

const BUILD = [
  { title: "Custom Formats", copy: "Invoices, quotations, delivery challans and vouchers with your layout, logo and extra fields.", icon: FileText, image: PHOTOS.paperworkLaptop },
  { title: "Custom Reports & MIS", copy: "Party-wise, item-wise and branch-wise reports in the format your management wants.", icon: BarChart3, image: PHOTOS.dashboardScreen },
  { title: "Excel Import", copy: "Bring masters and vouchers from Excel into Tally in minutes instead of typing them.", icon: FileSpreadsheet, image: PHOTOS.analyticsLaptop },
  { title: "WhatsApp Automation", copy: "Send outstanding statements and payment reminders to parties automatically.", icon: MessageCircle, image: PHOTOS.laptopPhone },
  { title: "Barcode, Batch & Expiry", copy: "Barcode printing and batch-wise tracking for retail and pharma.", icon: ScanBarcode, image: PHOTOS.retailStore },
  { title: "Integrations", copy: "Connect Tally to online order apps, CRMs, e-commerce and other software, so orders become sales invoices automatically.", icon: PlugZap, image: PHOTOS.codeScreen },
  { title: "Validations & Controls", copy: "Stop wrong entries, enforce credit limits and approval rules.", icon: ShieldAlert, image: PHOTOS.checklist },
];

const STEPS = [
  { icon: MessagesSquare, title: "Understand", desc: "You explain the requirement; we study your current Tally setup." },
  { icon: FileSignature, title: "Quote in Writing", desc: "We share the scope, timeline and quote in writing." },
  { icon: FlaskConical, title: "Develop & Test", desc: "We develop and test on a copy of your data." },
  { icon: Rocket, title: "Install & Train", desc: "We install, train your team and support you." },
];

// VERIFY: "More than a decade of TDL work for SMEs" can be added once confirmed.
const WHY = [
  { title: "Tally Certified Partner", copy: "Add-ons are built the supported way, using TDL, the official way to extend TallyPrime.", icon: BadgeCheck },
  { title: "Tested on Your Data", copy: "Every customisation is tested on a copy of your data before it is installed.", icon: FlaskConical },
  { title: "Local Team in Dehradun", copy: "A local team for changes and support whenever your needs grow.", icon: MapPin },
];

const FAQS = [
  { q: "Will a TDL slow down my Tally?", a: "A well-written TDL has no noticeable effect. We test on your data before installing." },
  { q: "Will it work after a Tally upgrade?", a: "We check compatibility with new releases and update if needed." },
  { q: "Can you change an existing TDL made by someone else?", a: "Usually yes, if the source file is available." },
  { q: "How much does a TDL cost?", a: "It depends on the work. Simple formats are quick; integrations take longer. We quote after understanding the requirement." },
];

const RELATED = [
  { name: "Tally TSS Renewal", tagline: "Renew early and get 1 month free", path: "/tally/tss-renewal", icon: RefreshCcw, tone: "caramel" },
  { name: "TallyPrime Cloud Access", tagline: "Use your Tally from any device", path: "/tally/cloud-access", icon: Cloud, tone: "teal" },
  { name: "TallyPrime", tagline: "Licences, implementation and support", path: "/solutions/tallyprime", icon: Calculator, tone: "sage" },
];

const CODE = [
  ["[#Form: Sales Invoice]", "text-honey"],
  ["  Add : Part : DBCPL Custom Header", "text-sand"],
  ["  Add : Field : Transport Details", "text-sand"],
  [";; Credit-limit check before save", "text-sand/50"],
  ["[System: Formula]", "text-honey"],
  ["  DBCPL OverLimit : $ClosingBalance > $CreditLimit", "text-[#9fd1a9]"],
];

const CodeVisual = () => (
  <motion.div
    initial={{ opacity: 0, x: 50, rotate: 2 }}
    animate={{ opacity: 1, x: 0, rotate: 0 }}
    transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
    className="lg:col-span-5 relative"
    aria-hidden="true"
  >
    <div className="absolute -inset-6 bg-linear-to-br from-berry/25 via-caramel/10 to-honey/20 blur-3xl rounded-full animate-blob" />
    <div className="relative rounded-[26px] bg-[#071a33] border border-white/10 shadow-2xl overflow-hidden">
      <div className="flex items-center gap-2 px-5 py-3.5 border-b border-white/10">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-[11px] text-sand/60 font-mono">custom-invoice.tdl</span>
      </div>
      <div className="p-6 font-mono text-[12.5px] leading-7 min-h-[230px]">
        {CODE.map(([line, cls], i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + i * 0.35 }}
            className={`${cls} whitespace-pre overflow-hidden text-ellipsis`}
          >
            {line}
          </motion.p>
        ))}
        <span className="inline-block w-2 h-4 bg-honey animate-pulse align-middle mt-1" />
      </div>
      <div className="flex items-center gap-3 px-5 py-4 bg-white/[0.04] border-t border-white/10">
        <Code2 className="w-4 h-4 text-honey" />
        <span className="text-xs text-sand/80">Built in TDL, the official way to extend TallyPrime</span>
      </div>
    </div>
  </motion.div>
);

const TdlCustomisation = () => {
  useSeo(TITLE, DESC);
  return (
    <>
      <JsonLd data={serviceSchema({ name: "Tally TDL Customisation", description: DESC, path: "/tally/tdl-customisation", serviceType: "TallyPrime customisation (TDL development)" })} />
      <PageHero
        bg={PHOTOS.officeWindow}
        tone="berry"
        eyebrow="Tally Customisation (TDL)"
        title="Tally Customisation (TDL): Make TallyPrime Work"
        highlight="Exactly Your Way"
        subtitle="Standard TallyPrime covers most businesses. When yours needs something extra, such as a special invoice format, a report your owner asks for every day, or a link to your other software, we build it in TDL (Tally Definition Language), the official way to extend TallyPrime."
        cta="Discuss Your Requirement"
        ctaHref="#enquiry"
        secondary={{ label: "See Our Add-ons", href: "#add-ons" }}
      >
        <CodeVisual />
      </PageHero>
      <FeatureGrid id="add-ons" badge="What We Build" title="Add-ons That Fit" highlight="Your Business." items={BUILD} tone="berry" />
      <Steps badge="How It Works" title="From Requirement to" highlight="Go-Live." steps={STEPS} />
      <FeatureGrid badge="Why DBCPL for TDL" title="Customisation Done" highlight="the Supported Way." items={WHY} tone="berry" />
      <FAQList faqs={FAQS} />
      <RelatedLinks badge="Tally Services" title="More for Your" highlight="TallyPrime." items={RELATED} />
      <ContactForm defaultInterest="Tally TDL Customisation" title="Discuss Your Requirement." badge="TDL customisation" submitLabel="Send Requirement" intro="Describe the format, report or integration you need. We will study your setup and share the scope, timeline and quote in writing." />
    </>
  );
};

export default TdlCustomisation;
