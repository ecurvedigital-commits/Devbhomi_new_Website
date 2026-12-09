import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import SectionBackdrop from "../ui/SectionBackdrop";
import { PHOTOS } from "../../data/images";
import JsonLd from "../seo/JsonLd";
import { faqSchema } from "../../data/schema";

const Item = ({ f, open, onClick, i }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: i * 0.06 }}
    className={`rounded-2xl border transition-colors duration-300 ${open ? "bg-foam border-caramel/40 shadow-lg" : "bg-foam/60 border-sand hover:border-caramel/30"}`}
  >
    <button onClick={onClick} className="w-full flex items-center justify-between gap-4 text-left px-6 py-5" aria-expanded={open}>
      <span className="font-bold text-mocha text-[15px]">{f.q}</span>
      <motion.span
        animate={{ rotate: open ? 45 : 0 }}
        transition={{ duration: 0.3 }}
        className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${open ? "bg-caramel text-white" : "bg-latte text-caramel"}`}
      >
        <Plus className="w-4 h-4" />
      </motion.span>
    </button>
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <div className="px-6 pb-5 text-sm text-bean leading-relaxed">{f.a}</div>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

/** Accordion FAQ with FAQPage schema. faqs = [{ q, a }] where `a` may be a string or JSX (JSX answers are left out of the schema). */
const FAQList = ({ faqs, title = "Frequently Asked", highlight = "Questions.", bg = "bg-cream" }) => {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className={`relative py-24 ${bg} overflow-hidden`}>
      <JsonLd data={faqSchema(faqs)} />
      <SectionBackdrop id={PHOTOS.conferenceRoom} overlay="light" />
      <div className="relative max-w-3xl mx-auto px-6">
        <SectionHeading tone="caramel" badge="FAQ" title={title} highlight={highlight} />
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <Item key={f.q} f={f} i={i} open={open === i} onClick={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQList;
