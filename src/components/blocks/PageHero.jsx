import { Link } from "react-router-dom";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Photo from "../ui/Photo";
import SectionBackdrop from "../ui/SectionBackdrop";
import LottieAnim from "../ui/LottieAnim";
import { PHOTOS } from "../../data/images";
import { ArrowRight, PhoneCall, CheckCircle2, MessageCircle } from "lucide-react";
import { CONTACT, TONES } from "../../data/site";

const ease = [0.16, 1, 0.3, 1];

/**
 * Hero used by the inner pages.
 * `panel` = { icon, title, items[] } renders a summary card on the right.
 * `image` = { id, alt } shows a photo on the right, with the panel floating over it.
 * `secondary` = { label, href, whatsapp? } replaces the phone button with another link.
 * `ctaHref` makes the main button an in-page or external link instead of a route.
 */
const PageHero = ({ eyebrow, title, highlight, subtitle, cta, ctaTo = "/contact", ctaHref, secondary, tone = "caramel", panel, image, bg = PHOTOS.glassTowers, lottie, children }) => {
  const t = TONES[tone];
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  return (
    <section ref={ref} className="relative pt-40 lg:pt-44 pb-20 lg:pb-24 bg-cream overflow-hidden">
      <SectionBackdrop id={bg} overlay="lightSide" eager strength={6} />
      <div className="absolute inset-0 bg-linear-to-t from-cream via-transparent to-transparent" />
      <div className="absolute -top-20 -right-32 w-[480px] h-[480px] bg-honey/20 rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-0 -left-40 w-[420px] h-[420px] bg-teal/10 rounded-full blur-3xl animate-blob [animation-delay:-9s]" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className={`${panel || image || children ? "lg:col-span-7" : "lg:col-span-10"} text-center lg:text-left`}>
          <motion.span
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.14em] uppercase px-3.5 py-1.5 rounded-full border ${t.soft}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            {eyebrow}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease }}
            className="font-display text-4xl sm:text-5xl lg:text-[58px] font-semibold tracking-tight leading-[1.1] text-mocha mt-6"
          >
            {title} {highlight && <span className="text-shine">{highlight}</span>}
          </motion.h1>

          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease }}
              className="mt-6 text-base sm:text-lg text-[#3E5675] leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              {subtitle}
            </motion.p>
          )}

          {cta && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease }}
              className="mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              {(() => {
                const cls =
                  "w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-mocha hover:bg-[#133A6B] text-[#F7FBFF] font-semibold text-sm px-8 py-4 rounded-xl shadow-lg shadow-mocha/15 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]";
                const inner = (
                  <>
                    {cta}
                    <ArrowRight className="w-4 h-4 text-[#9CCBFF]" />
                  </>
                );
                return ctaHref ? <a href={ctaHref} className={cls}>{inner}</a> : <Link to={ctaTo} className={cls}>{inner}</Link>;
              })()}
              {secondary ? (
                <a
                  href={secondary.href}
                  {...(secondary.whatsapp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white border border-[#C5D8F0] text-mocha font-semibold text-sm px-7 py-4 rounded-xl hover:border-caramel/50 transition-all"
                >
                  {secondary.whatsapp ? <MessageCircle className="w-4 h-4 text-sage" /> : <ArrowRight className="w-4 h-4 text-caramel" />}
                  {secondary.label}
                </a>
              ) : (
                <a
                  href={CONTACT.phoneHref}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#FFFFFF] border border-[#C5D8F0] text-mocha font-semibold text-sm px-7 py-4 rounded-xl transition-all"
                >
                  <PhoneCall className="w-4 h-4 text-caramel" />
                  {CONTACT.phone}
                </a>
              )}
            </motion.div>
          )}
        </div>

        {image && <HeroPhoto image={image} panel={panel} tone={tone} eyebrow={eyebrow} y={photoY} lottie={lottie} />}

        {panel && !image && (
          <motion.div
            initial={{ opacity: 0, x: 50, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2, ease }}
            className="lg:col-span-5 relative"
          >
            <div className="absolute -inset-6 -z-0 bg-linear-to-br from-honey/25 via-caramel/10 to-teal/20 blur-3xl rounded-full animate-blob" />
            <div className="relative bg-mocha text-cream rounded-[30px] p-7 sm:p-8 shadow-2xl overflow-hidden">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-caramel/30 rounded-full blur-3xl animate-blob" />
              <div className="relative flex items-center gap-4 mb-6">
                <div className={`w-14 h-14 rounded-2xl bg-linear-to-br ${t.grad} flex items-center justify-center text-white shadow-lg`}>
                  <panel.icon className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-honey uppercase tracking-widest">{eyebrow}</p>
                  <p className="font-display text-xl font-semibold">{panel.title}</p>
                </div>
              </div>
              <ul className="relative space-y-3">
                {panel.items.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.08 }}
                    className="flex items-center gap-3 text-[13.5px] font-semibold text-cream/90 bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-honey shrink-0" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
};

const HeroPhoto = ({ image, panel, tone, eyebrow, y, lottie }) => {
  const t = TONES[tone];
  return (
    <motion.div
      initial={{ opacity: 0, x: 50, rotate: 2 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      transition={{ duration: 1, delay: 0.2, ease }}
      className="lg:col-span-5 relative px-2 sm:px-6 lg:px-0 pb-10 sm:pb-6"
    >
      <div className="absolute -inset-6 bg-linear-to-br from-honey/25 via-caramel/10 to-teal/20 blur-3xl rounded-full animate-blob" />
      <div className="relative rounded-[30px] overflow-hidden shadow-[0_30px_70px_rgba(11,37,69,0.25)] border-4 border-foam">
        <motion.div style={{ y }} className="-my-10">
          <Photo id={image.id} alt={image.alt} eager className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]" sizes="(min-width: 1024px) 40vw, 90vw" />
        </motion.div>
        <div className="absolute inset-0 bg-linear-to-t from-mocha/55 via-transparent to-transparent pointer-events-none" />
      </div>

      {(lottie || panel) && (
          <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.9, type: "spring", stiffness: 200, damping: 14 }}
          className="absolute -top-4 right-0 sm:-right-2 lg:-right-5 z-10"
        >
          {lottie ? (
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-white/90 backdrop-blur-md border border-sand shadow-xl ring-8 ring-white/60 p-2 animate-float">
              <LottieAnim name={lottie} className="w-full h-full" />
            </div>
          ) : (
            <div className={`w-16 h-16 rounded-2xl bg-linear-to-br ${t.grad} flex items-center justify-center text-white shadow-xl ring-8 ring-cream animate-float`}>
              <panel.icon className="w-8 h-8" />
            </div>
          )}
        </motion.div>
      )}

      {panel && (
        <>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8, ease }}
            className="absolute -bottom-2 left-0 sm:-left-2 lg:-left-10 z-10 w-[88%] sm:w-[70%] lg:w-[78%]"
          >
            <div className="bg-foam/95 backdrop-blur-md border border-sand rounded-2xl p-4 sm:p-5 shadow-2xl animate-float-slow">
              <p className={`text-[10px] font-extrabold uppercase tracking-widest ${t.text}`}>{eyebrow}</p>
              <p className="font-display text-base sm:text-lg font-semibold text-mocha leading-snug">{panel.title}</p>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5">
                {panel.items.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 + i * 0.1 }}
                    className="flex items-center gap-2 text-[12px] font-semibold text-roast"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-sage shrink-0" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </>
      )}
    </motion.div>
  );
};

export default PageHero;
