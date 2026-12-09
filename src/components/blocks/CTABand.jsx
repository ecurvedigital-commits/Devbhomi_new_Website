import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionBackdrop from "../ui/SectionBackdrop";
import { PHOTOS } from "../../data/images";

/** Closing call-to-action band shown at the end of each page. */
const CTABand = ({ title, text, button, to = "/contact" }) => (
  <section className="relative bg-cream pb-20 pt-4">
    <div className="max-w-7xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-[30px] p-8 sm:p-12 bg-caramel shadow-[0_30px_70px_rgba(30,111,217,0.3)] overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <SectionBackdrop id={PHOTOS.skyscrapersUp} overlay="blue" strength={14} />
        <div className="absolute -top-16 -right-10 w-72 h-72 bg-honey/40 rounded-full blur-3xl animate-blob" />
        <div className="absolute -bottom-20 left-10 w-72 h-72 bg-teal/30 rounded-full blur-3xl animate-blob [animation-delay:-8s]" />
        <div className="relative">
          <h3 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">{title}</h3>
          {text && <p className="text-white/85 mt-2 text-sm sm:text-base max-w-xl">{text}</p>}
        </div>
        <Link
          to={to}
          className="relative group shrink-0 inline-flex items-center gap-2 bg-cream text-mocha font-bold px-7 py-4 rounded-xl shadow-xl hover:bg-white transition"
        >
          {button}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>
    </div>
  </section>
);

export default CTABand;
