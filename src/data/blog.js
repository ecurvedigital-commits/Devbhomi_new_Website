import { PHOTOS } from "./images";

export const POSTS = [
  {
    slug: "tallyprime-silver-vs-gold",
    title: "TallyPrime Silver vs Gold: Which One Does Your Business Need?",
    seoTitle: "TallyPrime Silver vs Gold: Which One Do You Need? (2026)",
    description: "Silver or Gold? Compare TallyPrime editions on users, price and use cases, and find the right licence for your business.",
    excerpt: "Both editions have exactly the same features. The only difference is how many people can use Tally at the same time.",
    category: "TallyPrime",
    tone: "caramel",
    image: PHOTOS.receiptsCalculator,
    imageAlt: "Accountant working on TallyPrime invoices with a calculator",
    date: "2026-12-08",
    minutes: 3,
  },
  {
    slug: "signs-outgrown-excel-payroll",
    title: "7 Signs Your Company Has Outgrown Excel Payroll",
    seoTitle: "7 Signs Your Company Has Outgrown Excel Payroll",
    description: "Payroll taking days? Compliance errors? Here are 7 signs your company needs HR and payroll software, and what to look for.",
    excerpt: "Excel works well for payroll when you have 20 people. At 200 or 2,000, it becomes the reason HR works late every month.",
    category: "HR & Payroll",
    tone: "sage",
    image: PHOTOS.hrScreen,
    imageAlt: "HR team reviewing payroll and attendance data on screen",
    date: "2026-12-08",
    minutes: 4,
  },
];

// Planned posts (Part 4 of the SEO plan), shown as "Coming soon" on the blog page.
export const UPCOMING_POSTS = [
  { title: "TSS Renewal Explained: How to Get 1 Month Free", category: "TallyPrime", link: "/tally/tss-renewal" },
  { title: "TallyPrime Cloud Access vs Tally on Your Own Server", category: "TallyPrime", link: "/tally/cloud-access" },
  { title: "PF, ESI, PT and TDS: Payroll Compliance Checklist", category: "HR & Payroll", link: "/solutions/keka-hrms" },
  { title: "Why Your Sales Team Is Losing Leads, and How a CRM Fixes It", category: "CRM", link: "/solutions/vtiger-crm" },
  { title: "DPDP Act for Small Businesses: What Changes in 2027", category: "Data Protection", link: "/dpdp-act-guide" },
  { title: "USB Drives and Data Leaks: The Simplest Security Fix", category: "Cybersecurity", link: "/solutions/cybersecurity" },
  { title: "How Hospitals Can Protect Patient Data Under DPDP", category: "Healthcare", link: "/solutions/hospital-management-software" },
  { title: "Tally to WhatsApp: Automate Payment Reminders", category: "TallyPrime", link: "/tally/tdl-customisation" },
];

export const formatDate = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
