import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import Photo from "./Photo";

const OVERLAYS = {
  // White-to-light-blue wash: photo shows through softly behind dark text.
  light: "bg-linear-to-b from-white/90 via-[#F5F9FF]/84 to-[#E8F1FC]/90",
  // Left-heavy wash for split hero layouts (text on the left).
  lightSide: "bg-linear-to-r from-white/95 via-white/80 to-[#E8F1FC]/25",
  // Deep navy for light text.
  dark: "bg-linear-to-br from-[#0B2545]/95 via-[#0B2545]/88 to-[#133A6B]/80",
  // Brand blue for call-to-action bands.
  blue: "bg-linear-to-br from-[#1E6FD9]/92 via-[#1A5FBF]/88 to-[#4F46E5]/85",
};

/**
 * Full-bleed background photo with a slow parallax drift and a colour overlay.
 * Place inside a `relative overflow-hidden` section, before the content.
 */
const SectionBackdrop = ({ id, overlay = "light", eager = false, strength = 10, className = "" }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div ref={ref} aria-hidden className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}>
      <motion.div style={reduce ? undefined : { y }} className="absolute -inset-y-[14%] inset-x-0">
        <Photo id={id} alt="" eager={eager} className="absolute inset-0" sizes="100vw" />
      </motion.div>
      <div className={`absolute inset-0 ${OVERLAYS[overlay] ?? overlay}`} />
    </div>
  );
};

export default SectionBackdrop;
