import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FileCheck2, Cloud, Cpu, CheckCircle2, ArrowRight } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { PHOTOS } from "../data/images";
import Photo from "./ui/Photo";


const solutions = [
  {
    tag: "Licences",
    title: "TallyPrime Silver & Gold",
    image: PHOTOS.receiptsCalculator,
    alt: "Invoices, receipts and a calculator on a desk",
    desc: "Complete accounting, GST returns, e-invoicing, e-way bills, inventory and automatic bank reconciliation.",
    icon: FileCheck2,
    features: ["Single & Multi-User Licenses", "One-Click E-Way Bill & E-Invoice", "GST & TDS Compliance"],
    glow: "rgba(30,111,217,0.18)",
    check: "text-caramel",
    grad: "from-caramel to-honey",
    soft: "bg-caramel/10 text-caramel border-caramel/20",
  },
  {
    tag: "Cloud Access",
    title: "TallyPrime Cloud Access",
    image: PHOTOS.networkCables,
    alt: "Network cables in a data centre switch",
    desc: "Run your existing TallyPrime on Tally's secure cloud. Work from the office, home or while travelling, from any laptop or browser.",
    icon: Cloud,
    features: ["No Local Server to Maintain", "Multiple Users on the Same Data", "Secure Access via Tally.NET & PIN"],
    glow: "rgba(14,116,144,0.18)",
    check: "text-teal",
    grad: "from-teal to-sage",
    soft: "bg-teal/10 text-teal border-teal/20",
  },
  {
    tag: "05 / Custom",
    title: "Tally Customisation (TDL)",
    image: PHOTOS.codeScreen,
    alt: "Code on a developer's screen",
    desc: "Custom reports, voucher formats and workflows beyond standard Tally features, developed as TDL solutions around your processes.",
    icon: Cpu,
    features: ["Custom Invoice Formats & Barcodes", "WhatsApp Payment Reminders", "Branch-wise MIS Reports"],
    glow: "rgba(79,70,229,0.16)",
    check: "text-berry",
    grad: "from-berry to-caramel",
    soft: "bg-berry/10 text-berry border-berry/20",
  },
];

const TiltCard = ({ item, index }) => {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 200, damping: 20 });
  const bg = useTransform([mx, my], ([x, y]) => `radial-gradient(320px circle at ${x * 100}% ${y * 100}%, ${item.glow}, transparent 70%)`);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ rotateX: rx, rotateY: ry }}
        className="group relative h-full bg-foam rounded-[28px] p-7 sm:p-8 border border-sand shadow-[0_10px_40px_rgba(11,37,69,0.05)] hover:shadow-[0_30px_60px_rgba(11,37,69,0.12)] transition-shadow duration-500 flex flex-col overflow-hidden"
      >
        <motion.div style={{ background: bg }} className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className={`absolute top-0 inset-x-0 h-1.5 z-10 bg-linear-to-r ${item.grad}`} />

        <div className="relative -mx-7 sm:-mx-8 -mt-7 sm:-mt-8 mb-2 h-48 overflow-hidden">
          <Photo
            id={item.image}
            alt={item.alt}
            className="h-full"
            imgClassName="group-hover:scale-110"
            sizes="(min-width: 768px) 33vw, 100vw"
          />
          <div className="absolute inset-0 bg-linear-to-t from-foam via-foam/20 to-transparent" />
        </div>

        <div className="relative flex items-end justify-between -mt-12 mb-7">
          <motion.div
            whileHover={{ rotate: [0, -12, 12, 0] }}
            transition={{ duration: 0.6 }}
            className={`w-14 h-14 rounded-2xl bg-linear-to-br ${item.grad} flex items-center justify-center text-white shadow-xl ring-4 ring-foam`}
          >
            <Icon className="w-7 h-7" />
          </motion.div>
          <span className={`text-[10.5px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border ${item.soft}`}>{item.tag}</span>
        </div>

        <h3 className="relative font-display text-2xl font-semibold text-mocha mb-3">{item.title}</h3>
        <p className="relative text-bean text-sm leading-relaxed mb-6">{item.desc}</p>

        <div className="relative space-y-3 border-t border-dashed border-sand pt-6 mb-8">
          {item.features.map((f, i) => (
            <motion.div
              key={f}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.1 + index * 0.1 }}
              className="flex items-center gap-2.5 text-[13px] font-semibold text-roast"
            >
              <CheckCircle2 className={`w-4 h-4 shrink-0 ${item.check}`} />
              {f}
            </motion.div>
          ))}
        </div>

        <a
          href="#demo"
          className="relative mt-auto w-full py-3.5 rounded-xl bg-latte text-mocha text-sm font-bold border border-sand overflow-hidden flex items-center justify-center gap-2 group/btn"
        >
          <span className={`absolute inset-0 bg-linear-to-r ${item.grad} translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-out`} />
          <span className="relative group-hover/btn:text-white transition-colors">Request Quotation</span>
          <ArrowRight className="relative w-4 h-4 group-hover/btn:text-white group-hover/btn:translate-x-1 transition" />
        </a>
      </motion.div>
    </motion.div>
  );
};

const Solutions = () => (
  <section id="solutions" className="relative py-24 bg-cream grain overflow-hidden">
    <div className="absolute top-20 -right-32 w-96 h-96 bg-honey/20 rounded-full blur-3xl animate-blob" />
    <div className="absolute bottom-0 -left-32 w-96 h-96 bg-sage/15 rounded-full blur-3xl animate-blob [animation-delay:-9s]" />
    <div className="relative max-w-7xl mx-auto px-6">
      <SectionHeading
        badge="TallyPrime Solutions"
        title="Everything Around Your"
        highlight="TallyPrime."
        subtitle="From licensing to implementation, customisation and everyday support, we provide end-to-end TallyPrime solutions."
      />
      <div className="grid md:grid-cols-3 gap-7">
        {solutions.map((item, i) => (
          <TiltCard key={item.title} item={item} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default Solutions;
