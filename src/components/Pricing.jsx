import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";

// NOTE: Indicative prices — confirm latest Tally Solutions price list before going live.
const plans = [
  {
    name: "TallyPrime Silver",
    tagline: "Single user — chhote business ke liye",
    price: { buy: "22,500", rent: "750" },
    unit: { buy: "one-time", rent: "/ month" },
    features: ["1 user, 1 PC", "GST, e-Invoice & e-Way Bill", "Inventory & Banking", "Free installation"],
    accent: "text-caramel",
    btn: "bg-latte text-mocha hover:bg-sand",
  },
  {
    name: "TallyPrime Gold",
    tagline: "Unlimited users — LAN par multi-user",
    price: { buy: "67,500", rent: "2,250" },
    unit: { buy: "one-time", rent: "/ month" },
    features: ["Unlimited users on LAN", "Everything in Silver", "Multi-branch & godown", "Free staff training", "3 months free AMC"],
    popular: true,
    accent: "text-honey",
    btn: "bg-linear-to-r from-caramel to-honey text-white hover:brightness-110",
  },
  {
    name: "Tally on Cloud",
    tagline: "Anywhere access — server ki tension khatam",
    price: { buy: "999", rent: "999" },
    unit: { buy: "/ user / month", rent: "/ user / month" },
    features: ["Access from any device", "Daily automated backups", "99.98% uptime SLA", "Bank-grade encryption"],
    accent: "text-teal",
    btn: "bg-teal text-white hover:bg-teal/90",
  },
];

const Pricing = () => {
  const [mode, setMode] = useState("buy");

  return (
    <section id="pricing" className="relative py-24 bg-cream grain overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-honey/15 rounded-full blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          tone="honey"
          badge="Simple Pricing"
          title="Har business ke liye ek"
          highlight="perfect plan."
          subtitle="100% genuine license, transparent pricing. GST extra as applicable."
        />

        {/* Toggle */}
        <div className="flex justify-center -mt-6 mb-14">
          <div className="relative flex p-1.5 rounded-full bg-latte border border-sand">
            {[
              ["buy", "Buy License"],
              ["rent", "Rental / Subscription"],
            ].map(([k, l]) => (
              <button
                key={k}
                onClick={() => setMode(k)}
                className={`relative px-5 sm:px-6 py-2.5 text-sm font-bold rounded-full transition-colors ${mode === k ? "text-cream" : "text-bean hover:text-mocha"}`}
              >
                {mode === k && (
                  <motion.span layoutId="pricing-pill" className="absolute inset-0 rounded-full bg-mocha" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                <span className="relative">{l}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-7 items-stretch">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.75, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -10 }}
              className={`relative rounded-[30px] p-8 flex flex-col ${
                p.popular
                  ? "bg-mocha text-cream shadow-[0_30px_70px_rgba(42,24,14,0.35)] md:scale-[1.04]"
                  : "bg-foam border border-sand shadow-[0_10px_40px_rgba(42,24,14,0.06)]"
              }`}
            >
              {p.popular && (
                <>
                  <div className="absolute inset-0 rounded-[30px] overflow-hidden pointer-events-none">
                    <div className="absolute -top-20 -right-20 w-64 h-64 bg-caramel/30 rounded-full blur-3xl animate-blob" />
                  </div>
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider bg-linear-to-r from-caramel to-honey text-white px-4 py-1.5 rounded-full shadow-lg">
                    <Sparkles className="w-3.5 h-3.5" /> Most Popular
                  </span>
                </>
              )}

              <div className="relative">
                <h3 className={`font-display text-2xl font-semibold ${p.popular ? "text-cream" : "text-mocha"}`}>{p.name}</h3>
                <p className={`text-sm mt-1 ${p.popular ? "text-sand/70" : "text-bean"}`}>{p.tagline}</p>

                <div className="mt-7 flex items-end gap-1.5 h-14">
                  <span className={`text-2xl font-bold ${p.accent}`}>₹</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={mode}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -18 }}
                      transition={{ duration: 0.3 }}
                      className={`text-5xl font-extrabold tracking-tight ${p.popular ? "text-cream" : "text-mocha"}`}
                    >
                      {p.price[mode]}
                    </motion.span>
                  </AnimatePresence>
                  <span className={`text-xs font-semibold mb-2 ${p.popular ? "text-sand/60" : "text-bean"}`}>{p.unit[mode]}</span>
                </div>

                <div className={`my-7 h-px ${p.popular ? "bg-white/10" : "bg-sand"}`} />

                <ul className="space-y-3.5 mb-9">
                  {p.features.map((f) => (
                    <li key={f} className={`flex items-center gap-3 text-sm font-medium ${p.popular ? "text-cream/90" : "text-roast"}`}>
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center ${p.popular ? "bg-honey/20" : "bg-sage/12"}`}>
                        <Check className={`w-3 h-3 ${p.popular ? "text-honey" : "text-sage"}`} strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#demo"
                className={`relative mt-auto group flex items-center justify-center gap-2 py-4 rounded-xl text-sm font-bold transition-all ${p.btn}`}
              >
                Get Quote
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-xs text-bean mt-10">* Prices indicative hain, GST extra. Latest offer ke liye hamari team se baat karein.</p>
      </div>
    </section>
  );
};

export default Pricing;
