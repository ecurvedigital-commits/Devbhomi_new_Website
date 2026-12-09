import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import BlogPostLayout from "./BlogPostLayout";

const SIGNS = [
  ["Payroll takes more than two days.", "Collecting attendance, calculating overtime and checking deductions by hand eats up the first week of every month."],
  ["Attendance comes from too many places.", "Biometric machines, registers, WhatsApp messages and shift sheets all have to be combined by hand."],
  ["Statutory calculations keep going wrong.", "PF, ESI, PT, LWF and TDS rules change, and one wrong formula affects everyone."],
  ["Employees keep calling HR.", "For payslips, leave balances and tax declarations that they should be able to see themselves."],
  ["Only one person understands the file.", "If that person is on leave, payroll stops."],
  ["Leave and shift policies differ across locations.", "Each plant or branch has its own sheet and its own rules."],
  ["Management cannot get numbers quickly.", "Headcount, attrition and salary cost reports take days to prepare."],
];

/** The seven signs as a self-check: readers tick the ones that apply. */
const SignsChecklist = () => {
  const [ticked, setTicked] = useState([]);
  const toggle = (i) => setTicked((t) => (t.includes(i) ? t.filter((x) => x !== i) : [...t, i]));
  const n = ticked.length;
  const verdict =
    n === 0 ? "Tick the signs that apply to your company." : n <= 2 ? "Worth watching: Excel is starting to strain." : "It is time to move payroll to dedicated software.";

  return (
    <div className="not-prose space-y-3">
      {SIGNS.map(([title, copy], i) => {
        const on = ticked.includes(i);
        return (
          <motion.button
            key={title}
            type="button"
            onClick={() => toggle(i)}
            aria-pressed={on}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className={`w-full text-left flex gap-4 p-5 rounded-2xl border transition-all ${
              on ? "bg-sage/[0.08] border-sage/40 shadow-md" : "bg-foam border-sand hover:border-sage/30"
            }`}
          >
            <span className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center text-sm font-extrabold transition ${on ? "bg-sage text-white" : "bg-mocha text-white"}`}>
              {on ? <Check className="w-4 h-4" /> : i + 1}
            </span>
            <span>
              <span className="block font-bold text-mocha">{title}</span>
              <span className="block text-sm text-bean mt-1 leading-relaxed">{copy}</span>
            </span>
          </motion.button>
        );
      })}
      <div className="sticky bottom-24 sm:bottom-6 z-10 rounded-2xl bg-mocha text-cream p-5 flex items-center gap-4 shadow-2xl" aria-live="polite">
        <span className="font-display text-3xl font-semibold text-honey tabular-nums">{n}/7</span>
        <span className="text-sm">{verdict}</span>
      </div>
    </div>
  );
};

const ExcelPayroll = () => (
  <BlogPostLayout
    slug="signs-outgrown-excel-payroll"
    cta={{
      title: "Keka HRMS does all of this on one platform.",
      text: "DBCPL sets it up around your company's policies and trains your team.",
      links: [
        { label: "Book a Keka Demo", to: "/contact?interest=Keka%20HRMS" },
        { label: "Register for Our Webinar", to: "/webinars" },
      ],
    }}
  >
    <p>
      Excel works well for payroll when you have 20 people. At 200 or 2,000, it becomes the reason HR works late every month. Here are the signs it is time to
      move on.
    </p>
    <SignsChecklist />
    <h2>What to look for in payroll software</h2>
    <ul>
      <li>Attendance, leave, shifts and payroll in one system</li>
      <li>Built-in Indian statutory compliance</li>
      <li>Employee self-service on mobile</li>
      <li>Biometric integration</li>
      <li>A local partner to set it up around your policies</li>
    </ul>
    <p>
      <Link to="/solutions/keka-hrms">Keka HRMS</Link> does all of this on one platform. DBCPL sets it up around your company&apos;s policies and trains your
      team.
    </p>
  </BlogPostLayout>
);

export default ExcelPayroll;
