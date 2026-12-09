import { Stethoscope, CalendarCheck, BedDouble, Receipt, Pill, FlaskConical, FolderHeart, Hospital, HeartPulse, Building, Microscope, Users } from "lucide-react";
import useSeo from "../hooks/useSeo";
import { PHOTOS } from "../data/images";
import PageHero from "../components/blocks/PageHero";
import FeatureGrid from "../components/blocks/FeatureGrid";
import FAQList from "../components/blocks/FAQList";
import CTABand from "../components/blocks/CTABand";
import RelatedLinks from "../components/blocks/RelatedLinks";
import { BookOpen, ShieldCheck, HardDriveUpload } from "lucide-react";
import { contactFor } from "../data/site";
import SectionHeading from "../components/ui/SectionHeading";
import { motion } from "framer-motion";

// VERIFY: check these modules against the hospital product you resell.
const MODULES = [
  { label: "01", title: "Patient Registration & Appointments", image: PHOTOS.hospitalReception, copy: "Faster front-desk work and shorter waiting times.", icon: CalendarCheck },
  { label: "02", title: "OPD / IPD Management", image: PHOTOS.hospitalWard, copy: "Manage outpatient and inpatient workflows.", icon: BedDouble },
  { label: "03", title: "Billing & Accounts", image: PHOTOS.cardPayment, copy: "Accurate billing and clear financial records.", icon: Receipt },
  { label: "04", title: "Pharmacy & Inventory", image: PHOTOS.pharmacy, copy: "Keep medicines and consumables under control.", icon: Pill },
  { label: "05", title: "Laboratory & Diagnostics", image: PHOTOS.labMicroscope, copy: "Track tests and reports.", icon: FlaskConical },
  { label: "06", title: "Patient Records", image: PHOTOS.xray, copy: "Organised, accessible history for every patient.", icon: FolderHeart },
];

const WHO = [
  [HeartPulse, "Clinics"],
  [Building, "Nursing homes"],
  [Hospital, "Hospitals"],
  [Microscope, "Diagnostic centres"],
  [Users, "Polyclinics"],
];

const FAQS = [
  { q: "Is the software suitable for a small clinic?", a: "Yes. Modules can be matched to the size and needs of your facility." },
  { q: "Can you train our staff?", a: "Yes. Training and go-live support are part of the engagement." },
];

const HospitalSoftware = () => {
  useSeo(
    "Hospital Management Software in Uttarakhand | DBCPL",
    "Registration, OPD/IPD, billing, pharmacy, lab and patient records on one system. Implemented and supported for clinics and hospitals."
  );

  return (
    <>
      <PageHero
        bg={PHOTOS.glassTowers}
        lottie="heartbeat"
        eyebrow="Healthcare Solutions"
        title="Run Your Hospital or Clinic With"
        highlight="Less Paperwork."
        subtitle="From patient registration to billing, pharmacy and records, bring daily hospital operations onto one system. We implement it, train your staff and support you afterwards."
        ctaTo={contactFor("Hospital Software")}
        cta="Request a Demo"
        tone="honey"
        image={{ id: PHOTOS.doctorPatient, alt: "Doctor talking with a patient" }}
        panel={{ icon: Stethoscope, title: "One system for daily operations", items: ["Registration & appointments", "OPD / IPD", "Billing & pharmacy", "Lab reports & patient records"] }}
      />
      <FeatureGrid badge="Modules" title="Every Department," highlight="Connected." items={MODULES} tone="honey" />

      <section className="py-24 bg-cream">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeading tone="sage" badge="Who It Is For" title="Built for Healthcare" highlight="Facilities of Every Size." />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {WHO.map(([Icon, label], i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex flex-col items-center gap-3 p-6 rounded-3xl bg-foam border border-sand text-center hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <span className="w-12 h-12 rounded-2xl bg-sage/12 text-sage flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </span>
                <span className="text-sm font-bold text-mocha">{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FAQList faqs={FAQS} bg="bg-latte/40" />
      <RelatedLinks
        badge="Patient Data Protection"
        title="Keep Patient Data"
        highlight="Safe and Compliant."
        items={[
          { name: "DPDP Act Guide", tagline: "What the new data protection law means for hospitals", path: "/dpdp-act-guide", icon: BookOpen, tone: "berry" },
          { name: "Cybersecurity", tagline: "Protect devices, networks and records", path: "/solutions/cybersecurity", icon: ShieldCheck, tone: "teal" },
          { name: "Cloud Backup", tagline: "Automatic, versioned backup of your data", path: "/solutions/cloud-backup", icon: HardDriveUpload, tone: "sage" },
        ]}
      />
      <CTABand title="See it in action." button="Book a Demo" to={contactFor("Hospital Software")} />
    </>
  );
};

export default HospitalSoftware;
