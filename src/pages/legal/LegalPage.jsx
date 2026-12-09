import { motion } from "framer-motion";
import ArticleLayout from "../../components/blocks/ArticleLayout";
import SectionBackdrop from "../../components/ui/SectionBackdrop";
import { PHOTOS } from "../../data/images";

/** Shared layout for the Privacy Policy and Terms of Use. */
const LegalPage = ({ eyebrow, title, updated, intro, sections }) => (
  <>
    <section className="relative pt-40 lg:pt-44 pb-14 bg-cream overflow-hidden">
      <SectionBackdrop id={PHOTOS.officeCorridor} overlay="light" eager strength={6} />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <motion.span
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.14em] uppercase px-3.5 py-1.5 rounded-full border bg-caramel/10 text-caramel border-caramel/20"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" /> {eyebrow}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.7 }}
          className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-tight text-mocha mt-6"
        >
          {title}
        </motion.h1>
        {updated && <p className="text-sm text-bean mt-4">Last updated: {updated}</p>}
      </div>
    </section>
    <ArticleLayout intro={intro} sections={sections} />
  </>
);

export default LegalPage;
