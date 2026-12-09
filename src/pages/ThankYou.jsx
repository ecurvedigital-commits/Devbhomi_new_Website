import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { MessageCircle, BookOpen, MailCheck, PhoneCall, ClipboardList, Send } from "lucide-react";
import useSeo from "../hooks/useSeo";
import { CONTACT, RESPONSE_TIME, AUTO_CONFIRMATION } from "../data/site";
import LottieAnim from "../components/ui/LottieAnim";
import SectionBackdrop from "../components/ui/SectionBackdrop";
import { PHOTOS } from "../data/images";

// What to keep ready, per form. Used by /thank-you, /thank-you/demo, /thank-you/webinar and /thank-you/dpdp-check.
const KEEP_READY = {
  general: "your Tally serial number, employee count or list of computers",
  demo: "your Tally serial number or employee count",
  webinar: "any questions you would like the speakers to answer",
  "dpdp-check": "a rough list of your computers and where personal data is kept",
};

/** Confirmation page after a form. Kept out of search results (noindex). */
const ThankYou = ({ variant = "general" }) => {
  useSeo("Thank You | DevBhoomi Consulting", "We have received your request.", { noindex: true });
  // Forms currently send through the visitor's email app (no backend yet), so remind them to press Send.
  const viaEmail = useLocation().state?.viaEmail;
  const steps = [
    // The automatic WhatsApp/email confirmation in the SEO document needs a form backend, which is not connected yet.
    ...(AUTO_CONFIRMATION ? [{ icon: MailCheck, text: "You will get a confirmation on WhatsApp and email." }] : []),
    { icon: PhoneCall, text: `A DBCPL consultant will contact you${RESPONSE_TIME ? ` within ${RESPONSE_TIME}` : " shortly"}.` },
    { icon: ClipboardList, text: `Keep ${KEEP_READY[variant] || KEEP_READY.general} handy, so we can help faster.` },
  ];

  return (
    <section className="relative min-h-[80vh] pt-44 pb-24 bg-cream overflow-hidden">
      <SectionBackdrop id={PHOTOS.glassTowers} overlay="light" eager />
      <div className="relative max-w-2xl mx-auto px-6 text-center">
        <LottieAnim name="success" loop={false} label="Request received" className="w-32 h-32 mx-auto" />
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="font-display text-4xl sm:text-5xl font-semibold text-mocha tracking-tight mt-4"
        >
          Thank you, we have <span className="text-shine">received your request.</span>
        </motion.h1>
        {viaEmail && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            role="note"
            className="mt-8 flex items-start gap-3 text-left p-4 rounded-2xl bg-caramel/10 border border-caramel/25 text-sm text-roast"
          >
            <Send className="w-4.5 h-4.5 text-caramel shrink-0 mt-0.5" />
            <span>
              Your email app should have opened with your request filled in. Please press <strong>Send</strong> so it reaches us. If it did not open, call{" "}
              <a href={CONTACT.phoneHref} className="font-semibold text-caramel whitespace-nowrap">{CONTACT.phone}</a> or email{" "}
              <a href={`mailto:${CONTACT.email}`} className="font-semibold text-caramel whitespace-nowrap">{CONTACT.email}</a>.
            </span>
          </motion.div>
        )}
        <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-caramel mt-10">What happens next</p>
        <ol className="mt-5 space-y-3 text-left">
          {steps.map((s, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + i * 0.15 }}
              className="flex items-center gap-4 p-5 rounded-2xl bg-foam/90 backdrop-blur border border-sand"
            >
              <span className="relative w-11 h-11 shrink-0 rounded-xl bg-mocha text-white flex items-center justify-center">
                <s.icon className="w-5 h-5" />
                <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-caramel text-[10px] font-extrabold flex items-center justify-center">{i + 1}</span>
              </span>
              <span className="text-roast font-medium">{s.text}</span>
            </motion.li>
          ))}
        </ol>
        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-sage text-white font-semibold text-sm px-7 py-4 rounded-xl shadow-lg">
            <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
          </a>
          <Link to="/dpdp-act-guide" className="inline-flex items-center justify-center gap-2 bg-white border border-sand text-mocha font-semibold text-sm px-7 py-4 rounded-xl">
            <BookOpen className="w-4 h-4 text-caramel" /> Read our DPDP Act Guide
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ThankYou;
