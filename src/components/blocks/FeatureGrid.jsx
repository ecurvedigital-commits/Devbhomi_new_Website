import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import Photo from "../ui/Photo";
import { TONES } from "../../data/site";

const ImageCard = ({ f, t }) => (
  <div className="group relative h-full flex flex-col rounded-[26px] border border-sand bg-foam overflow-hidden hover:shadow-[0_24px_50px_rgba(11,37,69,0.14)] hover:-translate-y-1.5 transition-all duration-500">
    <div className="relative">
      <Photo
        id={f.image}
        alt={f.alt || f.title}
        className="aspect-[16/10]"
        imgClassName="group-hover:scale-110"
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
      />
      <div className="absolute inset-0 bg-linear-to-t from-mocha/60 via-mocha/5 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
      {f.label && (
        <span className="absolute top-4 left-4 text-[10px] font-extrabold uppercase tracking-[0.14em] text-cream bg-mocha/60 backdrop-blur-sm border border-white/15 px-2.5 py-1 rounded-full">
          {f.label}
        </span>
      )}
      {f.icon && (
        <div
          className={`absolute -bottom-6 right-6 w-12 h-12 rounded-2xl bg-linear-to-br ${t.grad} text-white flex items-center justify-center shadow-xl ring-4 ring-foam group-hover:rotate-12 group-hover:scale-110 transition-transform duration-500`}
        >
          <f.icon className="w-6 h-6" />
        </div>
      )}
    </div>
    <div className="p-6 pt-7 flex-1">
      <h3 className="font-display text-xl font-semibold text-mocha pr-10">{f.title}</h3>
      <p className="text-sm text-bean mt-2 leading-relaxed">{f.copy}</p>
    </div>
    <div className={`absolute bottom-0 inset-x-0 h-1 bg-linear-to-r ${t.grad} scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500`} />
  </div>
);

const PlainCard = ({ f, t }) => (
  <div className="group relative h-full rounded-[26px] border border-sand bg-foam p-7 overflow-hidden hover:shadow-[0_24px_50px_rgba(11,37,69,0.10)] hover:-translate-y-1 transition-all duration-500">
    <div className={`absolute top-0 inset-x-0 h-1 bg-linear-to-r ${t.grad} scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500`} />
    <div className="flex items-center justify-between mb-6">
      {f.icon && (
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${t.icon} group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}>
          <f.icon className="w-6 h-6" />
        </div>
      )}
      {f.label && <span className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-bean/70">{f.label}</span>}
    </div>
    <h3 className="font-display text-xl font-semibold text-mocha">{f.title}</h3>
    <p className="text-sm text-bean mt-2 leading-relaxed">{f.copy}</p>
  </div>
);

/** Grid of feature cards: items = [{ label, title, copy, icon, image? }] */
const FeatureGrid = ({ id, badge = "Features", title, highlight, subtitle, items, tone = "caramel", bg = "bg-latte/50", cols = 3 }) => {
  const t = TONES[tone];
  const grid = cols === 2 ? "sm:grid-cols-2" : cols === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <section id={id} className={`relative py-24 ${bg} overflow-hidden`}>
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading tone={tone} badge={badge} title={title} highlight={highlight} subtitle={subtitle} />
        <div className={`grid ${grid} gap-5 lg:gap-6`}>
          {items.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: (i % (cols === 4 ? 4 : 3)) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              {f.image ? <ImageCard f={f} t={t} /> : <PlainCard f={f} t={t} />}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;
