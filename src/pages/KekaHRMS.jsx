import { Link } from "react-router-dom";
import { UsersRound, IdCard, CalendarCheck, Wallet, UserPlus, TrendingUp, Smartphone, ClipboardList, Settings2, Database, FlaskConical, GraduationCap } from "lucide-react";
import useSeo from "../hooks/useSeo";
import { PHOTOS } from "../data/images";
import PageHero from "../components/blocks/PageHero";
import FeatureGrid from "../components/blocks/FeatureGrid";
import Steps from "../components/blocks/Steps";
import FAQList from "../components/blocks/FAQList";
import CTABand from "../components/blocks/CTABand";
import RelatedLinks from "../components/blocks/RelatedLinks";
import { Newspaper, Presentation, Handshake } from "lucide-react";
import { contactFor } from "../data/site";

const FEATURES = [
  { label: "01 / People", title: "Employee Records", image: PHOTOS.fileDrawers, copy: "One reliable database for employee information and documents.", icon: IdCard },
  { label: "02 / Attendance", title: "Attendance & Leave", image: PHOTOS.checklist, copy: "Track attendance and manage leave according to your company policy.", icon: CalendarCheck },
  { label: "03 / Payroll", title: "Payroll Processing", image: PHOTOS.coins, copy: "Process salaries accurately and on time with structured payroll workflows.", icon: Wallet },
  // VERIFY: confirm the hiring/onboarding and performance modules are in the Keka plan you sell.
  { label: "04 / Onboarding", title: "Hiring & Onboarding", image: PHOTOS.colleaguesPhone, copy: "Bring new joiners on board with a consistent, paperless process.", icon: UserPlus },
  { label: "05 / Performance", title: "Performance", image: PHOTOS.meetingTable, copy: "Support reviews and goal tracking across your team.", icon: TrendingUp },
  { label: "06 / Self-service", title: "Employee Self-Service", image: PHOTOS.laptopPhone, copy: "Let employees view payslips and apply for leave themselves.", icon: Smartphone },
];

const STEPS = [
  { icon: ClipboardList, title: "Understand", desc: "Your HR policies, shifts and salary structure." },
  { icon: Settings2, title: "Configure", desc: "Configure Keka to match." },
  { icon: Database, title: "Migrate", desc: "Migrate employee data." },
  { icon: FlaskConical, title: "Test", desc: "Test payroll before go-live." },
  { icon: GraduationCap, title: "Train & Support", desc: "Train HR and employees, then support you after launch." },
];

const FAQS = [
  { q: "Can Keka match our leave and attendance policies?", a: "Yes. We configure the system around your company's policies." },
  { q: "Can you migrate existing employee data?", a: "Yes. We help organise and import your current records." },
  {
    q: "Do you also help with HR policies themselves?",
    a: (
      <>
        Yes. See our{" "}
        <Link to="/hr-services" className="font-semibold text-caramel underline underline-offset-4">
          HR Services page
        </Link>{" "}
        for HR consulting.
      </>
    ),
  },
];

const KekaHRMS = () => {
  useSeo(
    "Keka HRMS Partner | HR & Payroll Software, Uttarakhand",
    "Payroll, attendance, leave and compliance on one platform. Keka HRMS set up around your policies by DBCPL. Book a free demo."
  );

  return (
    <>
      <PageHero
        bg={PHOTOS.officeOpen}
        lottie="gears"
        eyebrow="Keka HRMS"
        title="HR and Payroll,"
        highlight="Without the Spreadsheets."
        subtitle="Keka brings attendance, leave, payroll and employee records into one platform. We implement it, configure it to your policies and make sure your team is comfortable using it."
        ctaTo={contactFor("Keka HRMS")}
        cta="Get HRMS Consultation"
        tone="sage"
        image={{ id: PHOTOS.teamDesks, alt: "Employees working at their desks" }}
        panel={{ icon: UsersRound, title: "Everything HR", items: ["Attendance & leave", "Payroll on time", "Employee records & documents", "Payslips on self-service"] }}
      />
      <FeatureGrid badge="Features" title="Everything HR," highlight="in One Place." items={FEATURES} tone="sage" />
      <Steps badge="Our Implementation Approach" title="Set Up Around" highlight="Your Policies." steps={STEPS} />
      <FAQList faqs={FAQS} bg="bg-latte/40" />
      <RelatedLinks
        badge="Learn More"
        title="Resources for"
        highlight="HR Teams."
        items={[
          { name: "7 Signs You Have Outgrown Excel Payroll", tagline: "A quick self-check for growing companies", path: "/blog/signs-outgrown-excel-payroll", icon: Newspaper, tone: "sage" },
          { name: "Keka Webinar", tagline: "Payroll, attendance and compliance on autopilot", path: "/webinars", icon: Presentation, tone: "teal" },
          { name: "HR Services & Manpower", tagline: "HR consulting, recruitment and staffing", path: "/hr-services", icon: Handshake, tone: "caramel" },
        ]}
      />
      <CTABand title="Ready to simplify HR?" button="Talk to an HR Technology Consultant" to={contactFor("Keka HRMS")} />
    </>
  );
};

export default KekaHRMS;
