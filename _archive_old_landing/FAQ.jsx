import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";

const faqs = [
  { q: "Kya aap genuine Tally license dete hain?", a: "Haan, Dev Bhomi authorised Tally partner hai. Aapko 100% genuine TallyPrime license milta hai, Tally Solutions ke official serial number aur invoice ke saath." },
  { q: "Tally on Cloud kya hai aur ye safe hai?", a: "Aapka Tally data hamare secure cloud server par chalta hai. Aap kisi bhi laptop, Mac ya mobile se login kar sakte hain. Data AES-256 encrypted hai aur roz automatic backup hota hai." },
  { q: "Purane software (Busy, Marg, Excel) ka data shift ho jayega?", a: "Bilkul. Hamari migration team masters, opening balances, aur transactions ko safely TallyPrime mein migrate karti hai — bina data loss ke." },
  { q: "AMC mein kya kya milta hai?", a: "Unlimited phone & remote support, TSS renewal assistance, latest release upgrade, backup configuration aur zaroorat padne par on-site visit." },
  { q: "Installation aur training mein kitna time lagta hai?", a: "Single-user setup usi din ho jata hai. Multi-user ya cloud setup 1–2 din mein, aur staff training aapki convenience ke hisaab se." },
  { q: "Kya aap custom reports ya TDL banate hain?", a: "Haan, hamari in-house TDL team custom invoice formats, MIS reports, approval workflows aur API integrations banati hai." },
];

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
          <p className="px-6 pb-5 text-sm text-bean leading-relaxed">{f.a}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

const FAQ = () => {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="relative py-24 bg-cream">
      <div className="max-w-3xl mx-auto px-6">
        <SectionHeading tone="caramel" badge="FAQs" title="Aapke sawaal," highlight="hamare jawaab." />
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <Item key={f.q} f={f} i={i} open={open === i} onClick={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
