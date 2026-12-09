import { motion } from "framer-motion";
import { Receipt, MessageCircle, Boxes, Landmark, Wallet, LineChart, Check } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { PHOTOS } from "../data/images";
import Photo from "./ui/Photo";


const card = "relative rounded-[26px] border border-sand bg-foam p-6 sm:p-7 overflow-hidden group hover:shadow-[0_24px_50px_rgba(11,37,69,0.10)] transition-shadow duration-500";

const enter = (i) => ({
  initial: { opacity: 0, y: 40, scale: 0.97 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.75, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
});

const IconBox = ({ icon: Icon, cls }) => (
  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${cls} group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}>
    <Icon className="w-6 h-6" />
  </div>
);

const CardPhoto = ({ id, alt }) => (
  <div className="relative -mx-6 sm:-mx-7 -mt-6 sm:-mt-7 mb-5 h-36 overflow-hidden">
    <Photo id={id} alt={alt} className="h-full" imgClassName="group-hover:scale-110" sizes="(min-width: 768px) 33vw, 100vw" />
    <div className="absolute inset-0 bg-linear-to-t from-foam via-foam/10 to-transparent" />
  </div>
);

/* ---------- mini animated visuals ---------- */

const InvoiceVisual = () => (
  <div className="mt-6 rounded-2xl bg-cream border border-sand p-4 shadow-inner">
    <div className="flex items-center justify-between mb-3">
      <span className="text-[11px] font-bold text-roast">Tax Invoice #DB-2041</span>
      <motion.span
        initial={{ scale: 0, rotate: -20 }}
        whileInView={{ scale: 1, rotate: -8 }}
        viewport={{ once: true }}
        transition={{ delay: 1.4, type: "spring", stiffness: 260, damping: 12 }}
        className="text-[10px] font-extrabold uppercase tracking-wider text-sage border-2 border-sage px-2 py-0.5 rounded-md"
      >
        IRN Generated
      </motion.span>
    </div>
    {[
      ["CGST 9%", "₹ 4,050", "w-[70%]"],
      ["SGST 9%", "₹ 4,050", "w-[70%]"],
      ["E-Way Bill", "EWB-4812…", "w-[85%]"],
      ["Grand Total", "₹ 53,100", "w-full"],
    ].map(([k, v, w], i) => (
      <div key={k} className="flex items-center justify-between gap-3 py-1.5 border-b border-dashed border-sand last:border-0">
        <span className="text-[11px] text-bean w-20 shrink-0">{k}</span>
        <div className="flex-1 h-1.5 bg-latte rounded-full overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.2, duration: 0.8 }}
            className={`h-full ${w} origin-left rounded-full bg-linear-to-r from-caramel to-honey`}
          />
        </div>
        <span className="text-[11px] font-bold text-mocha w-20 text-right">{v}</span>
      </div>
    ))}
  </div>
);

const ChatVisual = () => (
  <div className="mt-6 space-y-2">
    {[
      { t: "Invoice #2041 — ₹53,100 📄", me: true },
      { t: "Received, thank you! ✅", me: false },
      { t: "Payment reminder: due in 3 days", me: true },
    ].map((m, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 12, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 + i * 0.45, type: "spring", stiffness: 220, damping: 18 }}
        className={`max-w-[85%] text-[11.5px] font-medium px-3 py-2 rounded-2xl ${
          m.me ? "ml-auto bg-sage text-white rounded-br-sm" : "bg-latte text-roast rounded-bl-sm"
        }`}
      >
        {m.t}
      </motion.div>
    ))}
  </div>
);

const BarsVisual = () => (
  <div className="mt-6 flex items-end gap-2 h-24">
    {[45, 70, 38, 88, 60, 95, 72].map((h, i) => (
      <motion.div
        key={i}
        initial={{ height: 0 }}
        whileInView={{ height: `${h}%` }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 + i * 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`flex-1 rounded-t-lg ${i === 5 ? "bg-teal" : "bg-teal/25"} group-hover:bg-teal/60 transition-colors`}
      />
    ))}
  </div>
);

const ChartVisual = () => (
  <svg viewBox="0 0 300 100" className="mt-6 w-full h-24">
    <defs>
      <linearGradient id="mis-fill" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor="#4fb3ff" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#4fb3ff" stopOpacity="0" />
      </linearGradient>
    </defs>
    <motion.path
      d="M0,80 C30,70 50,75 75,55 S120,60 150,40 S210,45 230,25 S280,20 300,8 L300,100 L0,100 Z"
      fill="url(#mis-fill)"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 1, duration: 0.8 }}
    />
    <motion.path
      d="M0,80 C30,70 50,75 75,55 S120,60 150,40 S210,45 230,25 S280,20 300,8"
      fill="none"
      stroke="#1e6fd9"
      strokeWidth="3"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.8, ease: "easeInOut" }}
    />
    <motion.circle
      cx="300" cy="8" r="5" fill="#4f46e5"
      initial={{ scale: 0 }}
      whileInView={{ scale: [0, 1.4, 1] }}
      viewport={{ once: true }}
      transition={{ delay: 1.8 }}
    />
  </svg>
);

const Features = () => (
  <section id="features" className="relative py-24 bg-latte/50 overflow-hidden">
    <div className="relative max-w-7xl mx-auto px-6">
      <SectionHeading
        tone="teal"
        badge="Key Features"
        title="One Software for"
        highlight="Your Whole Business."
        subtitle="From GST to payroll, TallyPrime and DevBhoomi add-ons simplify your daily accounting work."
      />

      <div className="grid md:grid-cols-6 gap-5">
        <motion.div {...enter(0)} className={`${card} md:col-span-4`}>
          <div className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-8">
            <div className="sm:w-2/5">
              <IconBox icon={Receipt} cls="bg-caramel/12 text-caramel" />
              <h3 className="font-display text-2xl font-semibold mt-5 text-mocha">GST, E-Invoice & E-Way Bill</h3>
              <p className="text-sm text-bean mt-2 leading-relaxed">Generate the IRN, QR code and e-way bill for an invoice in one click, and keep GSTR-1, GSTR-3B and reconciliation ready.</p>
              <ul className="mt-4 space-y-1.5">
                {["Auto IRN & QR", "GSTR-2B matching", "TDS / TCS ready"].map((x) => (
                  <li key={x} className="flex items-center gap-2 text-xs font-semibold text-roast">
                    <Check className="w-3.5 h-3.5 text-sage" /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="sm:w-3/5">
              <InvoiceVisual />
            </div>
          </div>
        </motion.div>

        <motion.div {...enter(1)} className={`${card} md:col-span-2`}>
          <CardPhoto id={PHOTOS.laptopPhone} alt="Sharing an invoice from a phone and laptop" />
          <IconBox icon={MessageCircle} cls="bg-sage/12 text-sage" />
          <h3 className="font-display text-xl font-semibold mt-5 text-mocha">WhatsApp Integration</h3>
          <p className="text-sm text-bean mt-2">Send invoices, ledgers and payment reminders directly to customers on WhatsApp.</p>
          <ChatVisual />
        </motion.div>

        <motion.div {...enter(2)} className={`${card} md:col-span-2`}>
          <CardPhoto id={PHOTOS.warehouseAisle} alt="Warehouse aisle stocked with goods" />
          <IconBox icon={Boxes} cls="bg-teal/12 text-teal" />
          <h3 className="font-display text-xl font-semibold mt-5 text-mocha">Smart Inventory</h3>
          <p className="text-sm text-bean mt-2">Batch, expiry and godown-wise stock, with reorder levels.</p>
          <BarsVisual />
        </motion.div>

        <motion.div {...enter(3)} className={`${card} md:col-span-2`}>
          <CardPhoto id={PHOTOS.cardPayment} alt="Paying online with a bank card" />
          <IconBox icon={Landmark} cls="bg-berry/12 text-berry" />
          <h3 className="font-display text-xl font-semibold mt-5 text-mocha">Connected Banking</h3>
          <p className="text-sm text-bean mt-2">Automatic bank reconciliation and payments, with cheque printing.</p>
          <div className="mt-6 flex items-center gap-3">
            {["SBI", "HDFC", "ICICI", "PNB"].map((b, i) => (
              <motion.span
                key={b}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="text-[11px] font-extrabold text-roast bg-cream border border-sand px-3 py-2 rounded-xl"
              >
                {b}
              </motion.span>
            ))}
          </div>
          <div className="mt-4 h-2 rounded-full bg-latte overflow-hidden">
            <motion.div
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="h-full bg-linear-to-r from-berry to-honey"
            />
          </div>
          <p className="text-[11px] font-bold text-berry mt-2">Reconciled 248 / 248 entries</p>
        </motion.div>

        <motion.div {...enter(4)} className={`${card} md:col-span-2`}>
          <CardPhoto id={PHOTOS.coins} alt="Coins spilling from a jar" />
          <IconBox icon={Wallet} cls="bg-honey/20 text-[#0a6fb8]" />
          <h3 className="font-display text-xl font-semibold mt-5 text-mocha">Payroll & Compliance</h3>
          <p className="text-sm text-bean mt-2">Salary, PF, ESI, attendance and payslips, all inside Tally.</p>
          <div className="mt-6 grid grid-cols-3 gap-2">
            {[["PF", "12%"], ["ESI", "3.25%"], ["PT", "Auto"]].map(([k, v], i) => (
              <motion.div
                key={k}
                initial={{ opacity: 0, rotateX: 90 }}
                whileInView={{ opacity: 1, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.15, duration: 0.6 }}
                className="rounded-xl bg-cream border border-sand p-3 text-center"
              >
                <p className="text-[10px] font-bold text-bean uppercase">{k}</p>
                <p className="text-sm font-extrabold text-mocha">{v}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div {...enter(5)} className={`${card} md:col-span-6 lg:col-span-6`}>
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <IconBox icon={LineChart} cls="bg-caramel/12 text-caramel" />
              <h3 className="font-display text-2xl font-semibold mt-5 text-mocha">Live MIS Dashboards</h3>
              <p className="text-sm text-bean mt-2 max-w-md">Sales, outstanding, cash flow and profit, with branch-wise data on one screen and on mobile, so decisions are based on data.</p>
            </div>
            <div className="relative rounded-2xl overflow-hidden p-4 sm:p-5">
              <Photo id={PHOTOS.dashboardScreen} alt="" className="absolute inset-0" imgClassName="group-hover:scale-105" sizes="(min-width: 768px) 50vw, 100vw" />
              <div className="absolute inset-0 bg-linear-to-r from-foam/90 via-foam/75 to-foam/55" />
              <div className="relative flex gap-3 mb-1">
                <span className="text-[11px] font-bold text-sage bg-sage/10 px-2.5 py-1 rounded-full">▲ 32% Sales YoY</span>
                <span className="text-[11px] font-bold text-teal bg-teal/10 px-2.5 py-1 rounded-full">₹ 18.4L Collected</span>
              </div>
              <div className="relative">
                <ChartVisual />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default Features;
