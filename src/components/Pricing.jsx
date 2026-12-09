import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import { PHOTOS } from "../data/images";
import Photo from "./ui/Photo";


// Prices and features from the SEO content plan (Tally's listed prices). Confirm before launch; GST extra, subject to change.
// VERIFY: TallyPrime rental prices (monthly, quarterly, yearly) are not in the content plan, so none are shown.
const plans = [
  {
    name: "TallyPrime Silver",
    image: PHOTOS.paperworkLaptop,
    alt: "Accounts paperwork beside a laptop",
    tagline: "Single-user licence: one person on one computer at a time",
    price: "22,500",
    unit: "+ GST, lifetime licence",
    features: ["1 user at a time", "All TallyPrime features", "GST, e-invoicing, inventory, banking & payroll", "Best for shops, small traders, single accountant"],
    accent: "text-caramel",
    btn: "bg-latte text-mocha hover:bg-sand",
    cta: { label: "Get Quote", href: "#demo" },
  },
  {
    name: "TallyPrime Gold",
    image: PHOTOS.teamDesks,
    alt: "Accounts team working at their desks",
    tagline: "Multi-user licence: any number of people on your office network",
    price: "67,500",
    unit: "+ GST, lifetime licence",
    features: ["Unlimited users on LAN", "All TallyPrime features", "Upgrade from Silver by paying the difference", "Best for distributors, manufacturers, multi-user offices"],
    featured: "Multi-user",
    accent: "text-honey",
    btn: "bg-linear-to-r from-caramel to-honey text-white hover:brightness-110",
    cta: { label: "Get Quote", href: "#demo" },
  },
  {
    name: "TallyPrime Cloud Access",
    image: PHOTOS.laptopPhone,
    alt: "TallyPrime used on a laptop and a phone",
    tagline: "Your existing TallyPrime on Tally's secure cloud",
    from: true,
    price: "600",
    unit: "per user / month + GST",
    features: ["24x7 access from any laptop or browser", "Multiple users on the same data", "No local server to maintain", "Secure access via Tally.NET and a PIN"],
    accent: "text-teal",
    btn: "bg-teal text-white hover:bg-teal/90",
    cta: { label: "Explore Cloud Access", to: "/tally/cloud-access" },
  },
];

const Pricing = () => (
  <section id="pricing" className="relative py-24 bg-cream grain overflow-hidden">
    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-honey/15 rounded-full blur-3xl" />
    <div className="relative max-w-7xl mx-auto px-6">
      <SectionHeading
        tone="honey"
        badge="Pricing"
        title="TallyPrime Silver, Gold"
        highlight="or Cloud Access."
        subtitle="Both editions have exactly the same features. The only difference is how many people can use Tally at the same time."
      />

      <div className="grid md:grid-cols-3 gap-7 items-stretch">
        {plans.map((p, i) => {
          const dark = Boolean(p.featured);
          const btnCls = `relative mt-auto group flex items-center justify-center gap-2 py-4 rounded-xl text-sm font-bold transition-all ${p.btn}`;
          const btnInner = (
            <>
              {p.cta.label}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </>
          );
          return (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.75, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -10 }}
              className={`relative rounded-[30px] p-8 flex flex-col ${
                dark ? "bg-mocha text-cream shadow-[0_30px_70px_rgba(11,37,69,0.35)] md:scale-[1.04]" : "bg-foam border border-sand shadow-[0_10px_40px_rgba(11,37,69,0.06)]"
              }`}
            >
              {dark && (
                <>
                  <div className="absolute inset-0 rounded-[30px] overflow-hidden pointer-events-none">
                    <div className="absolute -top-20 -right-20 w-64 h-64 bg-caramel/30 rounded-full blur-3xl animate-blob" />
                  </div>
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider bg-linear-to-r from-caramel to-honey text-white px-4 py-1.5 rounded-full shadow-lg">
                    <Sparkles className="w-3.5 h-3.5" /> {p.featured}
                  </span>
                </>
              )}

              <div className="relative">
                <div className="group relative -mx-8 -mt-8 mb-6 h-36 rounded-t-[30px] overflow-hidden">
                  <Photo id={p.image} alt={p.alt} className="h-full" imgClassName="group-hover:scale-110" sizes="(min-width: 768px) 33vw, 100vw" />
                  <div className={`absolute inset-0 bg-linear-to-t ${dark ? "from-mocha via-mocha/40" : "from-foam via-foam/20"} to-transparent`} />
                </div>
                <h3 className={`font-display text-2xl font-semibold ${dark ? "text-cream" : "text-mocha"}`}>{p.name}</h3>
                <p className={`text-sm mt-1 ${dark ? "text-sand/70" : "text-bean"}`}>{p.tagline}</p>

                <div className="mt-7 flex items-end gap-1.5 flex-wrap min-h-14">
                  {p.from && <span className={`text-xs font-semibold mb-2 ${dark ? "text-sand/60" : "text-bean"}`}>From</span>}
                  <span className={`text-2xl font-bold ${p.accent}`}>₹</span>
                  <motion.span
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.12 }}
                    className={`text-5xl font-extrabold tracking-tight ${dark ? "text-cream" : "text-mocha"}`}
                  >
                    {p.price}
                  </motion.span>
                  <span className={`text-xs font-semibold mb-2 ${dark ? "text-sand/60" : "text-bean"}`}>{p.unit}</span>
                </div>

                <div className={`my-7 h-px ${dark ? "bg-white/10" : "bg-sand"}`} />

                <ul className="space-y-3.5 mb-9">
                  {p.features.map((f) => (
                    <li key={f} className={`flex items-start gap-3 text-sm font-medium ${dark ? "text-cream/90" : "text-roast"}`}>
                      <span className={`w-5 h-5 mt-px shrink-0 rounded-full flex items-center justify-center ${dark ? "bg-honey/20" : "bg-sage/12"}`}>
                        <Check className={`w-3 h-3 ${dark ? "text-honey" : "text-sage"}`} strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {p.cta.to ? (
                <Link to={p.cta.to} className={btnCls}>{btnInner}</Link>
              ) : (
                <a href={p.cta.href} className={btnCls}>{btnInner}</a>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col items-center gap-2 text-center">
        <p className="text-sm text-roast">
          TallyPrime is also available on monthly, quarterly and yearly rental, which lowers the upfront cost.{" "}
          <a href="#demo" className="font-semibold text-caramel underline underline-offset-2">Ask us for rental prices</a>.
        </p>
        <Link to="/blog/tallyprime-silver-vs-gold" className="text-sm font-semibold text-caramel hover:underline underline-offset-4">
          Silver or Gold? Read our comparison →
        </Link>
        <p className="text-xs text-bean mt-2">Prices as listed by Tally Solutions at the time of writing; GST extra; subject to change.</p>
      </div>
    </div>
  </section>
);

export default Pricing;
