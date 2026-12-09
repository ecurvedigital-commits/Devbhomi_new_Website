import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight, ArrowRight } from "lucide-react";

const cols = [
  { title: "Solutions", links: [["TallyPrime Silver", "#pricing"], ["TallyPrime Gold", "#pricing"], ["Tally on Cloud", "#solutions"], ["E-Invoice & GST", "#features"]] },
  { title: "Services", links: [["Annual Maintenance (AMC)", "#why-us"], ["Data Migration", "#process"], ["TDL Customization", "#solutions"], ["Staff Training", "#process"]] },
];

const Footer = () => (
  <footer className="relative bg-mocha text-sand/70 overflow-hidden">
    {/* CTA band */}
    <div className="relative max-w-7xl mx-auto px-6 pt-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-[30px] p-8 sm:p-12 bg-linear-to-br from-caramel via-[#a8622f] to-berry overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div className="absolute -top-16 -right-10 w-72 h-72 bg-honey/40 rounded-full blur-3xl animate-blob" />
        <div className="absolute -bottom-20 left-10 w-72 h-72 bg-teal/30 rounded-full blur-3xl animate-blob [animation-delay:-8s]" />
        <div className="relative">
          <h3 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">Ready to upgrade your accounting?</h3>
          <p className="text-white/80 mt-2 text-sm">Aaj hi free demo book karein — chai pe charcha, Tally ke saath. ☕</p>
        </div>
        <a href="#demo" className="relative group shrink-0 inline-flex items-center gap-2 bg-cream text-mocha font-bold px-7 py-4 rounded-xl shadow-xl hover:bg-white transition">
          Book Free Demo
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </a>
      </motion.div>
    </div>

    <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-10">
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 mb-14">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cream/10 border border-white/10 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-honey" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16.5 9.4 7.55 4.24a1.78 1.78 0 0 0-2.5 1.55v12.42a1.78 1.78 0 0 0 2.5 1.55L16.5 14.6a1.78 1.78 0 0 0 0-3.2z" />
                <path d="M21 7v10" />
              </svg>
            </div>
            <div>
              <p className="text-lg font-extrabold text-cream tracking-tight leading-none">Dev Bhomi</p>
              <p className="text-[10px] uppercase tracking-wider text-honey font-semibold mt-1">Enterprise Cloud</p>
            </div>
          </div>
          <p className="text-xs leading-relaxed">
            Devbhoomi ka trusted partner for genuine Tally licenses, cloud migration, ERP implementation aur AMC services.
          </p>
        </div>

        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="text-cream text-sm font-bold mb-4">{c.title}</h4>
            <ul className="space-y-2.5 text-xs">
              {c.links.map(([l, h]) => (
                <li key={l}>
                  <a href={h} className="group inline-flex items-center gap-1 hover:text-honey transition">
                    {l}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="text-cream text-sm font-bold mb-4">Contact</h4>
          <div className="space-y-3 text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-berry shrink-0 mt-0.5" />
              <span>Dev Bhomi Infotech Hub, Uttarakhand, India</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-sage shrink-0" />
              <a href="tel:+919876543210" className="hover:text-honey">+91 98765 43210</a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-teal shrink-0" />
              <a href="mailto:contact@devbhomierp.com" className="hover:text-honey">contact@devbhomierp.com</a>
            </div>
          </div>
        </div>
      </div>

      <p className="font-display text-[18vw] md:text-[150px] leading-none font-semibold text-center text-transparent bg-clip-text bg-linear-to-b from-cream/10 to-transparent select-none -mb-4">
        Dev Bhomi
      </p>

      <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-sand/50 gap-4">
        <p>© {new Date().getFullYear()} Dev Bhomi ERP Solutions. All rights reserved.</p>
        <p>Tally & TallyPrime are registered trademarks of Tally Solutions Pvt. Ltd.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
