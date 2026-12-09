import { Calculator, Contact, UsersRound, ShieldCheck, Stethoscope, Handshake, RefreshCcw, Cloud, Code2, HardDriveUpload, BookOpen, Newspaper, Presentation, Trophy, MapPinned } from "lucide-react";

export const COMPANY = "DevBhoomi Consulting Pvt Ltd";
export const SHORT_NAME = "DBCPL";

// VERIFY: the official domain is not given in the content plan. Set VITE_SITE_URL in .env.production
// once confirmed; until then canonical links and schema use the address the site is served from.
export const SITE_URL = (import.meta.env.VITE_SITE_URL || (typeof window !== "undefined" ? window.location.origin : "")).replace(/\/$/, "");

export const CONTACT = {
  phone: "+91 83958 86886",
  phoneHref: "tel:+918395886886",
  // VERIFY: assumes the office phone is also on WhatsApp.
  whatsapp:
    "https://wa.me/918395886886?text=Hello%20DevBhoomi%20Consulting%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.",
  // Old site showed "ad@dmin@dbcpl.com" (two @ signs). VERIFY this corrected address.
  email: "admin@dbcpl.com",
  // VERIFY: replace with the full street address and PIN once confirmed
  // (also update ADDRESS below and the index.html schema).
  address: "Dehradun, Uttarakhand, India",
  // VERIFY: office hours are not given in either PDF, so they are hidden everywhere.
  // To publish them, set e.g. hours: "Mon – Sat, 9:30 AM – 7 PM" and OPENING_HOURS below.
  hours: null,
};

// VERIFY: confirmed opening hours for the "Open now" badge and schema, e.g.
// { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:30", closes: "19:00" }.
// While null, the badge and openingHoursSpecification are not shown.
export const OPENING_HOURS = null;

// VERIFY: set to the real year (e.g. 2012) to show "…implementing Tally for businesses since 2012."
// Left as null so no unverified claim is published.
export const TALLY_PARTNER_SINCE = null;

// VERIFY: fill in streetAddress and postalCode when the full address is confirmed.
export const ADDRESS = { streetAddress: "", addressLocality: "Dehradun", addressRegion: "Uttarakhand", postalCode: "", addressCountry: "IN" };

// VERIFY: grievance officer and privacy email for the Privacy Policy (DPDP Act). Not given in either PDF.
// While empty, the policy names the role only and uses the general email above.
export const GRIEVANCE = { name: "", designation: "", email: "" };
export const PRIVACY_EMAIL = GRIEVANCE.email || CONTACT.email;

// Set to true once a form backend sends automatic WhatsApp/email confirmations (shown on thank-you pages).
export const AUTO_CONFIRMATION = false;

// VERIFY: e.g. "one working day". Left null so no unconfirmed promise is published.
export const RESPONSE_TIME = null;

// Shared colour tones (full class strings so Tailwind can detect them).
export const TONES = {
  caramel: { grad: "from-caramel to-honey", soft: "bg-caramel/10 text-caramel border-caramel/20", text: "text-caramel", icon: "bg-caramel/12 text-caramel" },
  teal: { grad: "from-teal to-sage", soft: "bg-teal/10 text-teal border-teal/20", text: "text-teal", icon: "bg-teal/12 text-teal" },
  sage: { grad: "from-sage to-teal", soft: "bg-sage/10 text-sage border-sage/25", text: "text-sage", icon: "bg-sage/12 text-sage" },
  berry: { grad: "from-berry to-caramel", soft: "bg-berry/10 text-berry border-berry/25", text: "text-berry", icon: "bg-berry/12 text-berry" },
  honey: { grad: "from-honey to-caramel", soft: "bg-honey/15 text-[#0a6fb8] border-honey/30", text: "text-[#0a6fb8]", icon: "bg-honey/20 text-[#0a6fb8]" },
};

// Solutions dropdown (section 0 of the content brief)
export const SOLUTIONS = [
  {
    name: "TallyPrime",
    tagline: "Accounting, GST & Inventory",
    path: "/solutions/tallyprime",
    icon: Calculator,
    tone: "caramel",
    desc: "Accounting, GST, inventory and reporting, implemented around how your business works.",
  },
  {
    name: "Vtiger CRM",
    tagline: "Sales & Customer Management",
    path: "/solutions/vtiger-crm",
    icon: Contact,
    tone: "teal",
    desc: "Track leads, follow-ups and deals in one place so no enquiry slips through.",
  },
  {
    name: "Keka HRMS",
    tagline: "HR & Payroll",
    path: "/solutions/keka-hrms",
    icon: UsersRound,
    tone: "sage",
    desc: "Attendance, leave, payroll and employee records, all in one HR system.",
  },
  {
    name: "Cybersecurity",
    label: "Cybersecurity (Matisoft Labs)",
    tagline: "Protect Your Business",
    path: "/solutions/cybersecurity",
    icon: ShieldCheck,
    tone: "berry",
    desc: "Protect your systems, data and people from modern cyber threats.",
  },
  {
    name: "Hospital Management Software",
    tagline: "Clinic & Hospital Operations",
    path: "/solutions/hospital-management-software",
    icon: Stethoscope,
    tone: "honey",
    desc: "Manage patients, billing, pharmacy and records from one platform.",
  },
];

export const HR_SERVICE = {
  name: "HR Services & Manpower",
  tagline: "Consulting, Recruitment & Staffing",
  path: "/hr-services",
  icon: Handshake,
  tone: "teal",
  desc: "HR consulting, recruitment support and manpower supply for your teams.",
};

// Tally add-on services and other products shown under "Solutions"
export const MORE_SERVICES = [
  { name: "Tally TSS Renewal", tagline: "Renew early, get 1 month free", path: "/tally/tss-renewal", icon: RefreshCcw, tone: "caramel" },
  { name: "TallyPrime Cloud Access", tagline: "Your Tally, on any device", path: "/tally/cloud-access", icon: Cloud, tone: "teal" },
  { name: "Tally TDL Customisation", tagline: "Formats, reports & integrations", path: "/tally/tdl-customisation", icon: Code2, tone: "berry" },
  { name: "Cloud Backup (NoSky)", tagline: "Automatic, versioned backup", path: "/solutions/cloud-backup", icon: HardDriveUpload, tone: "sage" },
];

export const RESOURCES = [
  { name: "DPDP Act Guide", tagline: "Plain-language guide for businesses", path: "/dpdp-act-guide", icon: BookOpen, tone: "berry" },
  { name: "Blog", tagline: "Practical articles on Tally, HR & security", path: "/blog", icon: Newspaper, tone: "caramel" },
  { name: "Webinars & Events", tagline: "Free sessions for owners & teams", path: "/webinars", icon: Presentation, tone: "teal" },
  { name: "Case Studies", tagline: "Client success stories", path: "/case-studies", icon: Trophy, tone: "honey" },
  { name: "Areas We Serve", tagline: "Across Uttarakhand and beyond", path: "/areas-we-serve", icon: MapPinned, tone: "sage" },
];

export const NAV = [
  { label: "Home", to: "/" },
  { label: "Solutions", to: "/services", menu: "solutions" },
  { label: "HR Services", to: "/hr-services" },
  { label: "Industries", to: "/industries" },
  { label: "Resources", to: "/blog", menu: "resources" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export const INTEREST_OPTIONS = [
  "TallyPrime",
  "Vtiger CRM",
  "Keka HRMS",
  "Cybersecurity",
  "Hospital Software",
  "HR & Manpower",
  "Tally TSS Renewal",
  "Tally Cloud Access",
  "Tally TDL Customisation",
  "Cloud Backup",
  "DPDP Readiness Check",
  "Not sure",
];

/** WhatsApp chat link with a pre-filled message. */
export const waLink = (text) => `https://wa.me/918395886886?text=${encodeURIComponent(text)}`;

/** Link to the contact page with the "Area of interest" dropdown preselected. */
export const contactFor = (interest) => `/contact?interest=${encodeURIComponent(interest)}`;
