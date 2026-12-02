import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Phone, Mail, MapPin, Clock } from "lucide-react";
import Reveal from "./ui/Reveal";

const input =
  "w-full px-4 py-3.5 rounded-xl border border-sand bg-foam text-sm text-mocha placeholder:text-bean/50 focus:outline-none focus:border-caramel focus:ring-4 focus:ring-caramel/15 transition";

const contacts = [
  { icon: Phone, label: "Call us", value: "+91 98765 43210", cls: "bg-caramel/15 text-honey" },
  { icon: Mail, label: "Email", value: "contact@devbhomierp.com", cls: "bg-teal/20 text-[#8fd3d8]" },
  { icon: MapPin, label: "Office", value: "Dev Bhomi Infotech Hub, Uttarakhand", cls: "bg-berry/20 text-[#f0a08f]" },
  { icon: Clock, label: "Hours", value: "Mon – Sat, 9:30 AM – 7 PM", cls: "bg-sage/20 text-[#9fd1a9]" },
];

const DemoSection = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="demo" className="relative py-24 bg-latte/40 overflow-hidden">
      <div className="absolute -top-32 left-1/4 w-[500px] h-[500px] bg-honey/15 rounded-full blur-3xl animate-blob" />
      <div className="relative max-w-6xl mx-auto px-6">
        <Reveal scale={0.96}>
          <div className="grid lg:grid-cols-5 rounded-[34px] overflow-hidden border border-sand shadow-[0_30px_80px_rgba(42,24,14,0.12)]">
            {/* Left info */}
            <div className="lg:col-span-2 relative bg-mocha text-cream p-8 sm:p-10 overflow-hidden">
              <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-caramel/30 rounded-full blur-3xl animate-blob" />
              <span className="relative text-[11px] font-bold text-honey uppercase tracking-widest">Get started in minutes</span>
              <h2 className="relative font-display text-3xl font-semibold mt-3 leading-tight">
                Free 1-on-1 demo <span className="italic text-honey">book karein.</span>
              </h2>
              <p className="relative text-sand/70 text-sm mt-3 leading-relaxed">
                Hamare ERP consultants se baat karein aur apne business ke liye best package chunein.
              </p>
              <div className="relative mt-8 space-y-4">
                {contacts.map((c, i) => (
                  <motion.div
                    key={c.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="flex items-center gap-3.5"
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${c.cls}`}>
                      <c.icon className="w-4.5 h-4.5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10.5px] uppercase tracking-wider text-sand/50 font-bold">{c.label}</p>
                      <p className="text-sm font-semibold text-cream truncate">{c.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right form */}
            <div className="lg:col-span-3 bg-foam p-8 sm:p-10">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full min-h-[340px] flex flex-col items-center justify-center text-center"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }}
                      className="w-20 h-20 rounded-full bg-sage/15 flex items-center justify-center mb-5"
                    >
                      <CheckCircle2 className="w-10 h-10 text-sage" />
                    </motion.div>
                    <h3 className="font-display text-2xl font-semibold text-mocha">Thank you! Request received</h3>
                    <p className="text-sm text-bean mt-2">Dev Bhomi team aapko jaldi hi contact karegi.</p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    exit={{ opacity: 0, y: -20 }}
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="grid sm:grid-cols-2 gap-5"
                  >
                    <div>
                      <label className="block text-[11px] font-bold text-roast uppercase tracking-wider mb-2">Aapka Naam</label>
                      <input required type="text" placeholder="e.g. Rahul Rawat" className={input} />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-roast uppercase tracking-wider mb-2">Mobile Number</label>
                      <input required type="tel" placeholder="e.g. +91 98765 43210" className={input} />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-roast uppercase tracking-wider mb-2">Business Name</label>
                      <input required type="text" placeholder="e.g. Devbhoomi Trading Co." className={input} />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-roast uppercase tracking-wider mb-2">Looking For</label>
                      <select className={`${input} font-medium`}>
                        <option>TallyPrime Silver (Single User)</option>
                        <option>TallyPrime Gold (Multi User)</option>
                        <option>Tally on Cloud (Remote Access)</option>
                        <option>Tally AMC & Support Renewal</option>
                        <option>Custom ERP / TDL Development</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-bold text-roast uppercase tracking-wider mb-2">Message (optional)</label>
                      <textarea rows={3} placeholder="Apni requirement batayein…" className={`${input} resize-none`} />
                    </div>
                    <div className="sm:col-span-2">
                      <motion.button
                        whileHover={{ scale: 1.015 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="relative w-full py-4 overflow-hidden bg-linear-to-r from-caramel via-[#c98545] to-honey text-white font-bold rounded-xl shadow-xl shadow-caramel/25 text-sm tracking-wide uppercase flex items-center justify-center gap-2 group"
                      >
                        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-linear-to-r from-transparent via-white/30 to-transparent" />
                        <span className="relative">Submit Demo Request</span>
                        <Send className="relative w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default DemoSection;
