import { Store, Factory, Truck, Pill, Hotel, Building2, ShoppingBag, Wheat, HardHat, GraduationCap } from "lucide-react";

const industries = [
  { icon: Store, label: "Retail & Wholesale", c: "text-caramel" },
  { icon: Factory, label: "Manufacturing", c: "text-teal" },
  { icon: Truck, label: "Transport & Logistics", c: "text-berry" },
  { icon: Pill, label: "Pharma & Medical", c: "text-sage" },
  { icon: Hotel, label: "Hotels & Tourism", c: "text-[#9a6a1c]" },
  { icon: Building2, label: "CA & Tax Firms", c: "text-caramel" },
  { icon: ShoppingBag, label: "FMCG Distributors", c: "text-teal" },
  { icon: Wheat, label: "Agro & Food Processing", c: "text-sage" },
  { icon: HardHat, label: "Construction", c: "text-berry" },
  { icon: GraduationCap, label: "Schools & Institutes", c: "text-[#9a6a1c]" },
];

const TrustMarquee = () => (
  <section className="relative py-10 bg-foam border-y border-sand/70 overflow-hidden">
    <p className="text-center text-[11px] font-bold tracking-[0.2em] uppercase text-bean/80 mb-6 px-4">
      Uttarakhand ke 1,500+ businesses ka bharosa — har industry mein
    </p>
    <div className="relative pause-hover [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <div className="flex w-max animate-marquee gap-4">
        {[...industries, ...industries].map(({ icon: Icon, label, c }, i) => (
          <div
            key={i}
            className="flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-cream border border-sand/80 shadow-xs hover:-translate-y-0.5 hover:shadow-md transition"
          >
            <Icon className={`w-5 h-5 ${c}`} />
            <span className="text-sm font-semibold text-roast whitespace-nowrap">{label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TrustMarquee;
