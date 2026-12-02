import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1];

const Reveal = ({ children, delay = 0, y = 32, x = 0, scale = 1, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y, x, scale }}
    whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.8, delay, ease }}
    className={className}
  >
    {children}
  </motion.div>
);

export default Reveal;
