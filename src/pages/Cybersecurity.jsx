import { ShieldCheck, TriangleAlert, Radar, MonitorSmartphone, Database, Eye, GraduationCap, BadgeCheck } from "lucide-react";
import useSeo from "../hooks/useSeo";
import { PHOTOS } from "../data/images";
import PageHero from "../components/blocks/PageHero";
import FeatureGrid from "../components/blocks/FeatureGrid";
import SplitList from "../components/blocks/SplitList";
import FAQList from "../components/blocks/FAQList";
import CTABand from "../components/blocks/CTABand";
import { contactFor } from "../data/site";
import { DPDP_CONTROLS } from "../data/dpdp";
import DataTable from "../components/blocks/DataTable";
import RelatedLinks from "../components/blocks/RelatedLinks";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import { Link } from "react-router-dom";
import { BookOpen, HardDriveUpload, ArrowRight, Usb } from "lucide-react";

const DpdpSection = () => (
  <section id="dpdp" className="relative py-24 bg-cream scroll-mt-24">
    <div className="max-w-6xl mx-auto px-6">
      <SectionHeading
        tone="berry"
        badge="DPDP Readiness"
        title="Prepare for the"
        highlight="DPDP Act."
        subtitle="Most duties of India's Digital Personal Data Protection Act apply from 13 May 2027, including reasonable security safeguards and breach reporting. Here is how security controls help you comply."
      />
      <DataTable caption="DPDP requirements and the security controls that support them" columns={["DPDP requirement", "Security control"]} rows={DPDP_CONTROLS} />
      <Reveal>
        <div className="mt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 rounded-[24px] bg-mocha text-cream p-7">
          <div className="flex items-start gap-4">
            <span className="w-12 h-12 shrink-0 rounded-2xl bg-linear-to-br from-berry to-caramel flex items-center justify-center"><Usb className="w-6 h-6" /></span>
            <div>
              <p className="font-display text-xl font-semibold">Free 30-minute DPDP readiness check</p>
              <p className="text-sand/75 text-sm mt-1">We review your devices, USB drives, access, logs and backups with you.</p>
            </div>
          </div>
          <Link to={contactFor("DPDP Readiness Check")} className="shrink-0 inline-flex items-center gap-2 bg-cream text-mocha font-bold text-sm px-6 py-3.5 rounded-xl hover:bg-white transition">
            Book My Check <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Reveal>
    </div>
  </section>
);

const RISKS = [
  "Customer and financial data exposed or stolen",
  "Ransomware stopping your operations",
  "Phishing emails reaching your staff",
  "Unprotected devices and networks",
  "Compliance and reputational damage",
];

// VERIFY: replace these generic items with the exact Matisoft Labs product list.
const OFFER = [
  { title: "Security Assessment", image: PHOTOS.lockCards, copy: "Understand where your business is exposed today.", icon: Radar },
  { title: "Endpoint & Network Protection", image: PHOTOS.networkCables, copy: "Protect devices and networks that your team uses every day.", icon: MonitorSmartphone },
  { title: "Data Protection", image: PHOTOS.serverRack, copy: "Safeguard business-critical and customer data.", icon: Database },
  { title: "Monitoring & Response", image: PHOTOS.monitorWall, copy: "Spot suspicious activity early.", icon: Eye },
  { title: "Awareness & Guidance", image: PHOTOS.training, copy: "Practical advice so your staff become your first line of defence.", icon: GraduationCap },
];

const FAQS = [
  {
    q: "Does a small business need cybersecurity?",
    a: "Attackers often target smaller businesses because they have fewer defences. Right-sized protection is affordable and worthwhile.",
  },
  { q: "Where do we start?", a: "With an assessment of the systems you use and the data your business cannot afford to lose." },
];

const WhyBox = () => (
  <div className="mt-8 p-6 rounded-3xl bg-mocha text-cream relative overflow-hidden">
    <div className="absolute -top-16 -right-16 w-48 h-48 bg-berry/30 rounded-full blur-3xl" />
    <div className="relative flex items-center gap-3">
      <BadgeCheck className="w-6 h-6 text-honey" />
      <p className="font-display text-xl font-semibold">Why DevBhoomi</p>
    </div>
    <p className="relative text-sand/80 text-sm mt-3 leading-relaxed">
      Authorised partner for Matisoft Labs. We implement, support and explain security in plain language, with no jargon.
    </p>
  </div>
);

const Cybersecurity = () => {
  useSeo(
    "Cybersecurity & DPDP Readiness | Matisoft Labs Partner",
    "Stop data leaks, control USB drives and prepare for the DPDP Act with Matisoft solutions. Free 30-minute readiness check."
  );

  return (
    <>
      <PageHero
        bg={PHOTOS.officeCorridor}
        lottie="shield"
        eyebrow="Cybersecurity"
        title="Cybersecurity Is Not Only for"
        highlight="Big Companies."
        subtitle="Small and mid-sized businesses are common targets for cyber attacks because they are often the least protected. With Matisoft Labs solutions, we help you close security gaps before they become incidents."
        ctaTo={contactFor("Cybersecurity")}
        cta="Talk to a Security Consultant"
        tone="berry"
        image={{ id: PHOTOS.padlockKeyboard, alt: "Padlock resting on a laptop keyboard" }}
        panel={{ icon: ShieldCheck, title: "Matisoft Labs Partner", items: ["Find the gaps", "Protect devices & networks", "Safeguard your data", "Train your staff"] }}
      />
        <SplitList
          badge="The Problem"
          title="What Is at Risk"
          highlight="Without Protection?"
          intro="A single incident can halt operations, expose customer data and damage the trust your business has built."
          items={RISKS}
          itemIcon={TriangleAlert}
          tone="berry"
          image={{ id: PHOTOS.hackerLaptop, alt: "Code on a laptop screen in a dark room" }}
          aside={<WhyBox />}
        />
      <FeatureGrid badge="What We Offer" title="Right-Sized Protection," highlight="Clearly Explained." items={OFFER} tone="berry" />
      <DpdpSection />
      <RelatedLinks
        badge="Related"
        title="Data Protection"
        highlight="Resources."
        items={[
          { name: "DPDP Act Guide", tagline: "Timeline, duties and penalties in plain language", path: "/dpdp-act-guide", icon: BookOpen, tone: "berry" },
          { name: "Cloud Backup (NoSky)", tagline: "Automatic, versioned protection against ransomware", path: "/solutions/cloud-backup", icon: HardDriveUpload, tone: "sage" },
        ]}
        bg="bg-latte/40"
      />
      <FAQList faqs={FAQS} />
      <CTABand title="Find out where you stand." text="Book a free 30-minute DPDP readiness check with a DBCPL consultant." button="Book a Free Readiness Check" to={contactFor("DPDP Readiness Check")} />
    </>
  );
};

export default Cybersecurity;
