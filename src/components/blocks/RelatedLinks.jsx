import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { TONES } from "../../data/site";

/** Grid of internal links to related pages. items = [{ name, tagline, path, icon, tone }] */
const RelatedLinks = ({ badge = "Related", title, highlight, subtitle, items, bg = "bg-cream" }) => (
  <section className={`relative py-20 ${bg} overflow-hidden`}>
    <div className="relative max-w-7xl mx-auto px-6">
      <SectionHeading badge={badge} title={title} highlight={highlight} subtitle={subtitle} />
      <div className={`grid sm:grid-cols-2 gap-4 ${items.length >= 4 ? "lg:grid-cols-4" : items.length === 3 ? "lg:grid-cols-3" : "max-w-4xl mx-auto"}`}>
        {items.map((s, i) => {
          const t = TONES[s.tone || "caramel"];
          return (
            <motion.div
              key={s.path}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to={s.path}
                className="group relative h-full flex flex-col gap-4 p-6 rounded-[22px] bg-foam border border-sand hover:border-caramel/40 hover:shadow-[0_20px_45px_rgba(11,37,69,0.10)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                <span className={`absolute -top-10 -right-10 w-28 h-28 rounded-full bg-linear-to-br ${t.grad} opacity-10 group-hover:opacity-25 group-hover:scale-125 transition-all duration-500`} />
                <span className="flex items-center justify-between">
                  <span className={`w-11 h-11 rounded-xl flex items-center justify-center ${t.icon} group-hover:rotate-6 transition-transform`}>
                    {s.icon && <s.icon className="w-5 h-5" />}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-bean/40 group-hover:text-caramel group-hover:rotate-45 transition-all" />
                </span>
                <span>
                  <span className="block font-display text-lg font-semibold text-mocha">{s.name}</span>
                  <span className="block text-sm text-bean mt-1 leading-relaxed">{s.tagline}</span>
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default RelatedLinks;
