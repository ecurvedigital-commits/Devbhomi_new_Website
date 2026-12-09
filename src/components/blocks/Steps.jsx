import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import SectionBackdrop from "../ui/SectionBackdrop";
import { PHOTOS } from "../../data/images";

const palette = [
  { cls: "from-caramel to-honey", ring: "ring-caramel/30" },
  { cls: "from-teal to-sage", ring: "ring-teal/30" },
  { cls: "from-berry to-caramel", ring: "ring-berry/30" },
  { cls: "from-sage to-teal", ring: "ring-sage/30" },
  { cls: "from-honey to-berry", ring: "ring-honey/30" },
];

/** Numbered process timeline. steps = [{ icon, title, desc }] (4 or 5 steps). */
const Steps = ({ id, badge, title, highlight, subtitle, steps, bg = "bg-cream", photo = PHOTOS.officeOpen }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  const inset = `${50 / steps.length}%`;
  const cols = steps.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4";

  return (
    <section id={id} className={`relative py-24 ${bg} overflow-hidden`}>
      {photo && <SectionBackdrop id={photo} overlay="light" />}
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading tone="sage" badge={badge} title={title} highlight={highlight} subtitle={subtitle} />

        <div ref={ref} className="relative">
          <div className="hidden lg:block absolute top-10 h-1 rounded-full bg-sand" style={{ left: inset, right: inset }} />
          <motion.div
            style={{ scaleX: progress, left: inset, right: inset }}
            className="hidden lg:block absolute top-10 h-1 rounded-full origin-left bg-linear-to-r from-caramel via-teal to-sage"
          />
          <div className="lg:hidden absolute top-0 bottom-0 left-10 w-1 rounded-full bg-sand" />
          <motion.div
            style={{ scaleY: progress }}
            className="lg:hidden absolute top-0 bottom-0 left-10 w-1 rounded-full origin-top bg-linear-to-b from-caramel via-teal to-sage"
          />

          <div className={`grid ${cols} gap-10 lg:gap-6`}>
            {steps.map((s, i) => {
              const p = palette[i % palette.length];
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex lg:flex-col items-start lg:items-center gap-5 lg:text-center"
                >
                  <motion.div
                    whileHover={{ scale: 1.08, rotate: 4 }}
                    className={`relative z-10 shrink-0 w-20 h-20 rounded-3xl bg-linear-to-br ${p.cls} text-white flex items-center justify-center shadow-xl ring-8 ${p.ring}`}
                  >
                    <s.icon className="w-8 h-8" />
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-mocha text-cream text-xs font-extrabold flex items-center justify-center border-2 border-cream">
                      {i + 1}
                    </span>
                  </motion.div>
                  <div className="pt-2 lg:pt-0">
                    <h3 className="font-display text-xl font-semibold text-mocha">{s.title}</h3>
                    <p className="text-sm text-bean mt-2 leading-relaxed lg:max-w-[240px] lg:mx-auto">{s.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Steps;
