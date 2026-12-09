import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { User, Users } from "lucide-react";
import BlogPostLayout from "./BlogPostLayout";
import DataTable from "../../components/blocks/DataTable";
import Callout from "../../components/blocks/Callout";

/** Quick chooser: how many people need Tally at the same time? */
const EditionPicker = () => {
  const [many, setMany] = useState(null);
  return (
    <div className="rounded-[22px] border border-sand bg-foam p-6 shadow-[0_18px_50px_rgba(11,37,69,0.08)]">
      <p className="font-bold text-mocha">How many people need to use Tally at the same time?</p>
      <div className="grid grid-cols-2 gap-3 mt-4">
        {[
          [false, "Just one", User],
          [true, "Two or more", Users],
        ].map(([v, label, Icon]) => (
          <button
            key={label}
            onClick={() => setMany(v)}
            aria-pressed={many === v}
            className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3.5 text-sm font-bold transition ${
              many === v ? "bg-mocha text-white border-mocha" : "bg-cream border-sand text-mocha hover:border-caramel/40"
            }`}
          >
            <Icon className="w-4 h-4" /> {label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {many !== null && (
          <motion.div
            key={String(many)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 rounded-xl bg-caramel/[0.07] border border-caramel/25 p-4 text-sm text-roast"
            aria-live="polite"
          >
            {many ? (
              <><strong>TallyPrime Gold</strong> fits you: any number of people on your office network can work at the same time.</>
            ) : (
              <><strong>TallyPrime Silver</strong> fits you: one person works on Tally on one computer. You can upgrade to Gold later.</>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SilverVsGold = () => (
  <BlogPostLayout
    slug="tallyprime-silver-vs-gold"
    cta={{
      title: "Not sure which one fits?",
      text: "Talk to a DBCPL Tally expert for a free recommendation.",
      links: [
        { label: "Get a Free Recommendation", to: "/contact?interest=TallyPrime" },
        { label: "TallyPrime Cloud Access", to: "/tally/cloud-access" },
      ],
    }}
  >
    <p>
      Both TallyPrime editions have exactly the same features: accounting, GST, e-invoicing, inventory, banking and payroll. The only difference is{" "}
      <strong>how many people can use Tally at the same time</strong>.
    </p>
    <p>
      <strong>TallyPrime Silver</strong> is a single-user licence. One person works on Tally on one computer at a time. It costs ₹22,500 + GST as a lifetime
      licence (Tally&apos;s listed price).
    </p>
    <p>
      <strong>TallyPrime Gold</strong> is a multi-user licence. Any number of people on your office network (LAN) can work on Tally at the same time. It costs
      ₹67,500 + GST as a lifetime licence.
    </p>
    <DataTable
      caption="TallyPrime Silver compared with Gold"
      columns={["", "Silver", "Gold"]}
      rows={[
        ["Users at a time", "1", "Unlimited on LAN"],
        ["Features", "All", "All"],
        ["Lifetime price (+ GST)", "₹22,500", "₹67,500"],
        ["Best for", "Shops, small traders, single accountant", "Distributors, manufacturers, multi-user offices"],
      ]}
    />
    <h2>Which one should you choose?</h2>
    <p><strong>Choose Silver if</strong> one person does all the entries, or you are just starting.</p>
    <p><strong>Choose Gold if</strong> your billing, accounts and stock are handled by different people, or more than one person needs Tally at the same time.</p>
    <EditionPicker />
    <h3>Can I upgrade later?</h3>
    <p>Yes. You can move from Silver to Gold by paying the difference, and your data carries over.</p>
    <h3>What about renting?</h3>
    <p>TallyPrime is also available on monthly, quarterly and yearly rental, which lowers the upfront cost.</p>
    <h3>Working remotely?</h3>
    <p>
      Add <Link to="/tally/cloud-access">TallyPrime Cloud Access</Link> to use Tally from anywhere. Already on TallyPrime? Keep it connected with a{" "}
      <Link to="/tally/tss-renewal">TSS renewal</Link>.
    </p>
    <Callout kind="info">Prices as listed by Tally Solutions at the time of writing; GST extra; subject to change.</Callout>
  </BlogPostLayout>
);

export default SilverVsGold;
