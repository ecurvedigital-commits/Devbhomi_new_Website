import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Reveal from "../ui/Reveal";
import Photo from "../ui/Photo";
import { TONES } from "../../data/site";

/**
 * Two-column section: heading + intro on the left, a list of points on the right.
 * Use `itemIcon` to change the bullet icon (e.g. a warning icon for risks).
 */
const SplitList = ({ id, badge, title, highlight, intro, items, tone = "caramel", itemIcon: ItemIcon = CheckCircle2, bg = "bg-cream", aside, image }) => {
  const t = TONES[tone];
  return (
    <section id={id} className={`relative py-24 ${bg} overflow-hidden`}>
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <div className="lg:sticky lg:top-32">
          <Reveal>
            <span className={`inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.14em] uppercase px-3.5 py-1.5 rounded-full border ${t.soft}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" /> {badge}
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold text-mocha mt-5 leading-[1.15] tracking-tight">
              {title} {highlight && <span className="text-shine">{highlight}</span>}
            </h2>
          </Reveal>
          {intro && (
            <Reveal delay={0.16}>
              <p className="text-bean mt-4 leading-relaxed">{intro}</p>
            </Reveal>
          )}
          {image && (
            <Reveal delay={0.2} scale={0.94}>
              <div className="relative mt-8">
                <div className={`absolute -inset-3 rounded-[34px] bg-linear-to-br ${t.grad} opacity-20 blur-xl`} />
                <Photo
                  id={image.id}
                  alt={image.alt}
                  className="relative aspect-[16/10] rounded-[28px] shadow-xl border-4 border-foam"
                  imgClassName="hover:scale-105"
                  sizes="(min-width: 1024px) 45vw, 100vw"
                />
              </div>
            </Reveal>
          )}
          {aside && <Reveal delay={0.22}>{aside}</Reveal>}
        </div>

        <div className="space-y-3">
          {items.map((item, i) => {
            const text = typeof item === "string" ? { title: item } : item;
            return (
              <motion.div
                key={text.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.07 }}
                className="group flex gap-4 items-start p-5 rounded-2xl bg-foam border border-sand hover:border-caramel/30 hover:shadow-lg transition-all"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${t.icon} group-hover:rotate-12 transition-transform`}>
                  <ItemIcon className="w-5 h-5" />
                </div>
                <div className="pt-2">
                  <p className="font-bold text-mocha text-[15px] leading-snug">{text.title}</p>
                  {text.copy && <p className="text-bean text-sm mt-1 leading-relaxed">{text.copy}</p>}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SplitList;
