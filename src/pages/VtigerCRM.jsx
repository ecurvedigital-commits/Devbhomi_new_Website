import { Contact, UserPlus, SquareKanban, BellRing, FileText, Headset, ChartColumn, Store, Truck, Briefcase, GraduationCap, Building2, MessageCircle } from "lucide-react";
import useSeo from "../hooks/useSeo";
import { PHOTOS } from "../data/images";
import PageHero from "../components/blocks/PageHero";
import FeatureGrid from "../components/blocks/FeatureGrid";
import SplitList from "../components/blocks/SplitList";
import FAQList from "../components/blocks/FAQList";
import CTABand from "../components/blocks/CTABand";
import { contactFor } from "../data/site";

const FEATURES = [
  { label: "01 / Leads", title: "Lead & Contact Management", image: PHOTOS.salesWhiteboard, copy: "Capture enquiries from every source and keep full customer history in one record.", icon: UserPlus },
  { label: "02 / Pipeline", title: "Sales Pipeline", image: PHOTOS.dashboardScreen, copy: "See every deal and its stage at a glance, and know what needs attention today.", icon: SquareKanban },
  { label: "03 / Follow-ups", title: "Tasks & Reminders", image: PHOTOS.todoNotes, copy: "Automatic reminders so follow-ups happen on time, every time.", icon: BellRing },
  // VERIFY: quotes & invoices depend on the Vtiger edition being sold.
  { label: "04 / Quotes", title: "Quotes & Invoices", image: PHOTOS.signingDocs, copy: "Create quotations and track them without switching tools.", icon: FileText },
  { label: "05 / Support", title: "Customer Support", image: PHOTOS.deskMonitors, copy: "Track tickets and service requests so every customer receives a timely response.", icon: Headset },
  { label: "06 / Reports", title: "Reports & Dashboards", image: PHOTOS.analyticsLaptop, copy: "Understand sales performance, team activity and conversion at a glance.", icon: ChartColumn },
];

const WHAT_WE_DO = [
  "Requirement discovery and CRM planning",
  "Setup, configuration and workflow automation",
  "Import of your existing leads and customer data",
  "Customisation to your sales process",
  "Team training and go-live support",
  "Ongoing assistance",
];

const WHO = [
  [Store, "Sales-driven SMEs"],
  [Truck, "Distributors"],
  [Briefcase, "Service companies"],
  [GraduationCap, "Education institutes"],
  [Building2, "Real estate"],
  [MessageCircle, "Anyone managing enquiries on WhatsApp, Excel and memory"],
];

const FAQS = [
  { q: "We currently use Excel. Can you move our data into the CRM?", a: "Yes. We help import and organise your existing leads and customer data." },
  { q: "Can the CRM be customised for our process?", a: "Yes. Fields, stages and workflows can be configured around how you sell." },
  { q: "Will our team be trained?", a: "Yes. We train your users and stay available after go-live." },
];

const WhoFor = () => (
  <div className="mt-8">
    <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-bean/80 mb-3">Who it is for</p>
    <div className="flex flex-wrap gap-2">
      {WHO.map(([Icon, label]) => (
        <span key={label} className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-foam border border-sand text-[13px] font-semibold text-roast">
          <Icon className="w-4 h-4 text-teal" /> {label}
        </span>
      ))}
    </div>
  </div>
);

const VtigerCRM = () => {
  useSeo(
    "Vtiger CRM Partner in Dehradun | Sales & Lead Management",
    "Capture every lead, automate follow-ups and see your pipeline. Vtiger CRM set up, customised and supported by DBCPL."
  );

  return (
    <>
      <PageHero
        bg={PHOTOS.conferenceRoom}
        lottie="analytics"
        eyebrow="Vtiger CRM"
        title="Never Lose a"
        highlight="Lead Again."
        subtitle="Vtiger CRM gives your sales and support teams one place to track enquiries, follow-ups, quotes and customers. We set it up around the way your team actually sells."
        ctaTo={contactFor("Vtiger CRM")}
        cta="Get CRM Consultation"
        tone="teal"
        image={{ id: PHOTOS.teamStickyNotes, alt: "Sales team planning their pipeline together" }}
        panel={{ icon: Contact, title: "Sales in one place", items: ["Every enquiry captured", "Follow-ups on time", "Deals visible at a glance", "Customer history in one record"] }}
      />
      <FeatureGrid badge="Features" title="A CRM Your Team" highlight="Will Actually Use." items={FEATURES} tone="teal" />
        <SplitList
          badge="What We Do"
          title="More Than"
          highlight="Installation."
          intro="We plan, configure and customise Vtiger around your sales process, then train your team and stay with you after go-live."
          items={WHAT_WE_DO}
          tone="teal"
          image={{ id: PHOTOS.salesMeeting, alt: "Sales team reviewing deals in a meeting" }}
          aside={<WhoFor />}
        />
      <FAQList faqs={FAQS} bg="bg-latte/40" />
      <div className="h-16 bg-cream" />
      <CTABand title="Ready to organise your sales?" button="Talk to a CRM Consultant" to={contactFor("Vtiger CRM")} />
    </>
  );
};

export default VtigerCRM;
