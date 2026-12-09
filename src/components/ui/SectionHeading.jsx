import Reveal from "./Reveal";

const tones = {
  caramel: "text-caramel bg-caramel/10 border-caramel/20",
  sage: "text-sage bg-sage/10 border-sage/25",
  teal: "text-teal bg-teal/10 border-teal/25",
  berry: "text-berry bg-berry/10 border-berry/25",
  honey: "text-[#0a6fb8] bg-honey/15 border-honey/30",
};

const SectionHeading = ({ badge, title, highlight, subtitle, tone = "caramel", align = "center", dark = false }) => (
  <div className={`max-w-2xl mb-14 ${align === "center" ? "mx-auto text-center" : ""}`}>
    <Reveal>
      <span className={`inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.14em] uppercase px-3.5 py-1.5 rounded-full border ${tones[tone]}`}>
        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
        {badge}
      </span>
    </Reveal>
    <Reveal delay={0.08}>
      <h2 className={`font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.15] mt-5 ${dark ? "text-cream" : "text-mocha"}`}>
        {title} {highlight && <span className={`text-shine ${dark ? "text-shine-light" : ""}`}>{highlight}</span>}
      </h2>
    </Reveal>
    {subtitle && (
      <Reveal delay={0.16}>
        <p className={`mt-4 text-base leading-relaxed ${dark ? "text-sand/80" : "text-bean"}`}>{subtitle}</p>
      </Reveal>
    )}
  </div>
);

export default SectionHeading;
