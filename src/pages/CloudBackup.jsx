import { CalendarClock, History, ShieldAlert, Building, Database, HardDriveUpload, ShieldCheck, RefreshCcw, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import useSeo from "../hooks/useSeo";
import { PHOTOS } from "../data/images";
import { SITE_URL } from "../data/site";
import JsonLd from "../components/seo/JsonLd";
import PageHero from "../components/blocks/PageHero";
import FeatureGrid from "../components/blocks/FeatureGrid";
import DataTable from "../components/blocks/DataTable";
import RelatedLinks from "../components/blocks/RelatedLinks";
import ContactForm from "../components/blocks/ContactForm";
import SectionHeading from "../components/ui/SectionHeading";

const TITLE = "Automatic Cloud Backup for Tally & Business Data | NoSky";
const DESC = "Protect Tally and business files from crashes and ransomware with automatic, versioned cloud backup. Plans from 25 GB. Set up by DBCPL.";

const FEATURES = [
  { title: "Automatic Scheduled Backups", copy: "Backups run on schedule, without anyone remembering to plug in a pen drive.", icon: CalendarClock },
  { title: "Multiple Versions", copy: "Go back to yesterday's or last week's data.", icon: History },
  { title: "Ransomware Protection", copy: "Protection against ransomware, so one attack does not cost you your data.", icon: ShieldAlert },
  { title: "Secure Off-Site Storage", copy: "Your data is stored safely away from your office.", icon: Building },
  { title: "Tally, Files, Databases & Servers", copy: "Works for Tally, documents, databases and servers.", icon: Database },
  { title: "Plans From 25 GB to 25 TB", copy: "Start small and grow as your data grows.", icon: HardDriveUpload },
];

const RELATED = [
  { name: "Cybersecurity", tagline: "Protect devices, networks and data", path: "/solutions/cybersecurity", icon: ShieldCheck, tone: "berry" },
  { name: "Tally TSS Renewal", tagline: "TSS includes TallyDrive backup", path: "/tally/tss-renewal", icon: RefreshCcw, tone: "caramel" },
  { name: "DPDP Act Guide", tagline: "Backups and the new data protection law", path: "/dpdp-act-guide", icon: BookOpen, tone: "teal" },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "NoSky Cloud Backup",
  description: DESC,
  url: `${SITE_URL}/solutions/cloud-backup`,
  category: "Cloud backup software",
};

const BackupFlow = () => (
  <div className="lg:col-span-5 relative" aria-hidden="true">
    <div className="absolute -inset-6 bg-linear-to-br from-sage/25 via-caramel/10 to-honey/25 blur-3xl rounded-full animate-blob" />
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="relative rounded-[30px] bg-mocha p-7 shadow-2xl overflow-hidden"
    >
      <div className="flex items-center justify-between">
        {[["Tally", Database], ["Files", HardDriveUpload], ["Servers", Building]].map(([l, Icon], i) => (
          <motion.div
            key={l}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.15 }}
            className="flex flex-col items-center gap-2"
          >
            <span className="w-14 h-14 rounded-2xl bg-white/10 border border-white/15 text-honey flex items-center justify-center">
              <Icon className="w-6 h-6" />
            </span>
            <span className="text-[11px] font-bold text-sand/80">{l}</span>
          </motion.div>
        ))}
      </div>
      <div className="relative h-28 my-2">
        {[16, 50, 84].map((x, i) => (
          <span key={x} className="absolute top-0 bottom-0 w-px bg-white/10" style={{ left: `${x}%` }}>
            <motion.span
              className="absolute -left-1 w-2 h-2 rounded-full bg-honey shadow-[0_0_12px_#4fb3ff]"
              animate={{ top: ["0%", "100%"], opacity: [0, 1, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.5, ease: "easeIn" }}
            />
          </span>
        ))}
      </div>
      <div className="rounded-2xl bg-linear-to-br from-caramel to-honey p-5 text-white flex items-center gap-4">
        <ShieldCheck className="w-9 h-9 shrink-0" />
        <div>
          <p className="font-display font-semibold">Secure cloud storage</p>
          <p className="text-xs text-white/85">Versioned daily backups, off-site</p>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        {["Today", "Yesterday", "Last week"].map((v, i) => (
          <motion.span
            key={v}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2 + i * 0.15 }}
            className="flex-1 text-center text-[11px] font-bold text-sand/85 bg-white/[0.06] border border-white/10 rounded-lg py-2"
          >
            {v}
          </motion.span>
        ))}
      </div>
    </motion.div>
  </div>
);

const CloudBackup = () => {
  useSeo(TITLE, DESC);
  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        bg={PHOTOS.officeFloor}
        tone="sage"
        eyebrow="Cloud Backup (NoSky)"
        title="Automatic Cloud Backup for Your"
        highlight="Tally and Business Data"
        subtitle="A crashed hard disk, a virus or a stolen laptop should not cost you a year of accounts. NoSky Cloud Backup copies your Tally data and important files to secure cloud storage automatically, every day, without anyone remembering to plug in a pen drive."
        cta="Get a Backup Check"
        ctaHref="#backup-check"
        secondary={{ label: "Compare With TallyDrive", href: "#compare" }}
      >
        <BackupFlow />
      </PageHero>
      <FeatureGrid badge="Features" title="Backup That Runs" highlight="Without Reminders." items={FEATURES} tone="sage" />
      <section id="compare" className="relative py-24 bg-cream scroll-mt-24">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeading tone="sage" badge="Compare" title="TallyDrive or" highlight="NoSky?" subtitle="TallyDrive comes with an active TSS. NoSky protects everything else as well." />
          <DataTable
            caption="TallyDrive compared with NoSky Cloud Backup"
            columns={["", "TallyDrive", "NoSky Cloud Backup"]}
            rows={[
              ["Comes with", "TallyPrime 7.0+ with active TSS", "Separate subscription"],
              ["Backs up", "Tally company data", "Tally data plus other files, folders, databases and servers"],
              ["Best for", "Small Tally data", "Larger data, many systems, full business backup"],
            ]}
            highlight={2}
          />
        </div>
      </section>
      <RelatedLinks badge="Related" title="Protect Your" highlight="Business Data." items={RELATED} bg="bg-latte/40" />
      <ContactForm
        id="backup-check"
        defaultInterest="Cloud Backup"
        badge="Free backup check"
        title="Get a Backup Check."
        intro="We will look at how your data is backed up today and recommend the right plan."
        submitLabel="Request Backup Check"
      />
    </>
  );
};

export default CloudBackup;
