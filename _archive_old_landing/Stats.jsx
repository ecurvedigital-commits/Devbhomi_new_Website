import { motion } from "framer-motion";
import { Users, Award, Server, Timer } from "lucide-react";
import CountUp from "./ui/CountUp";

const statsData = [
  { icon: Users, to: 1500, suffix: "+", label: "Businesses Modernized", sub: "Across Devbhoomi & North India", c: "from-honey to-caramel", ic: "bg-honey/15 text-honey" },
  { icon: Award, to: 12, suffix: "+ Yrs", label: "Industry Experience", sub: "Certified implementation team", c: "from-[#9fd1a9] to-sage", ic: "bg-sage/20 text-[#9fd1a9]" },
  { icon: Server, to: 99.98, decimals: 2, suffix: "%", label: "Cloud Uptime", sub: "Bank-grade encryption", c: "from-[#8fd3d8] to-teal", ic: "bg-teal/20 text-[#8fd3d8]" },
  { icon: Timer, to: 30, prefix: "< ", suffix: " Min", label: "Support Turnaround", sub: "On-call & remote assistance", c: "from-[#f0a08f] to-berry", ic: "bg-berry/20 text-[#f0a08f]" },
];

const Stats = () => (
  <section className="relative bg-mocha text-cream py-16 overflow-hidden">
    <div className="absolute -top-24 -left-24 w-80 h-80 bg-caramel/25 rounded-full blur-3xl animate-blob" />
    <div className="absolute -bottom-24 right-0 w-96 h-96 bg-teal/20 rounded-full blur-3xl animate-blob [animation-delay:-6s]" />

    <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
      {statsData.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -6 }}
          className="rounded-3xl p-5 sm:p-6 bg-white/[0.04] border border-white/10 backdrop-blur-sm hover:bg-white/[0.07] transition-colors"
        >
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${s.ic}`}>
            <s.icon className="w-5 h-5" />
          </div>
          <p className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-linear-to-r ${s.c}`}>
            <CountUp to={s.to} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
          </p>
          <p className="text-sm font-bold text-cream mt-1.5">{s.label}</p>
          <p className="text-xs text-sand/60 mt-0.5">{s.sub}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Stats;
