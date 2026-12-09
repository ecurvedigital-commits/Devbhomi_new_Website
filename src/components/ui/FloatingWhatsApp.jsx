import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { CONTACT } from "../../data/site";

const FloatingWhatsApp = () => (
  <motion.a
    href={CONTACT.whatsapp}
    target="_blank"
    rel="noreferrer"
    aria-label="Chat on WhatsApp"
    initial={{ scale: 0, rotate: -90 }}
    animate={{ scale: 1, rotate: 0 }}
    transition={{ delay: 1.6, type: "spring", stiffness: 200, damping: 14 }}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.92 }}
    className="fixed bottom-5 right-5 z-50 group"
  >
    <span className="absolute inset-0 rounded-full bg-sage/40 animate-ping" />
    <span className="relative flex items-center gap-2 bg-sage text-white pl-4 pr-5 py-3.5 rounded-full shadow-xl shadow-sage/30">
      <MessageCircle className="w-5 h-5" />
      <span className="text-sm font-bold hidden sm:inline">WhatsApp Us</span>
    </span>
  </motion.a>
);

export default FloatingWhatsApp;
