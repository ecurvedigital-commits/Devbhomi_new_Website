import { Factory, Truck, Store, HeartPulse, GraduationCap, Hotel, Building2, Briefcase } from "lucide-react";
import useSeo from "../hooks/useSeo";
import { PHOTOS } from "../data/images";
import PageHero from "../components/blocks/PageHero";
import FeatureGrid from "../components/blocks/FeatureGrid";
import CTABand from "../components/blocks/CTABand";

const INDUSTRIES = [
  { title: "Manufacturing", image: PHOTOS.factoryWorker, copy: "Connect accounting, inventory and costing, and manage teams and payroll with ease.", icon: Factory },
  { title: "Trading & Distribution", image: PHOTOS.warehouse, copy: "Gain control over purchase, sales, stock and customer follow-ups.", icon: Truck },
  { title: "Retail", image: PHOTOS.retailStore, copy: "Streamline billing, stock and customer management.", icon: Store },
  { title: "Healthcare", image: PHOTOS.hospitalWard, copy: "Hospital management software plus accounting and HR for clinics and hospitals.", icon: HeartPulse },
  { title: "Education", image: PHOTOS.classroomBooks, copy: "Organise administration, accounts, enquiries and staff records.", icon: GraduationCap },
  { title: "Hospitality", image: PHOTOS.hotelPool, copy: "Support accounting, inventory and staff management.", icon: Hotel },
  { title: "Real Estate", image: PHOTOS.houseKeys, copy: "Track leads, deals and project accounting in one place.", icon: Building2 },
  { title: "Professional Services", image: PHOTOS.paperworkLaptop, copy: "Manage billing, clients, projects and your team.", icon: Briefcase },
];

const Industries = () => {
  useSeo(
    "Software Solutions by Industry | DevBhoomi Consulting",
    "Accounting, HR, CRM and security set up for manufacturing, trading, retail, healthcare, education, hospitality and more."
  );

  return (
    <>
      <PageHero
        bg={PHOTOS.glassTowers}
        lottie="analytics"
        eyebrow="Industries"
        title="Technology That Understands"
        highlight="Your Industry"
        subtitle="Every business runs differently. Our solutions, from accounting and CRM to HR and security, are configured around your industry's processes."
        cta="Talk to an Expert"
        image={{ id: PHOTOS.warehouseAisle, alt: "Warehouse aisle stocked with goods" }}
      />
      <FeatureGrid badge="Industries We Serve" title="Configured Around" highlight="How You Work." items={INDUSTRIES} tone="caramel" cols={4} />
      <div className="h-16 bg-cream" />
      <CTABand title="Industry Not Listed?" text="Describe how your business operates and our consultants will recommend a suitable solution." button="Talk To An Expert" />
    </>
  );
};

export default Industries;
