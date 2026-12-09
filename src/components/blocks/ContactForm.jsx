import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Send, Phone, Mail, MapPin, Clock } from "lucide-react";
import Reveal from "../ui/Reveal";
import ConsentBoxes from "./ConsentBoxes";
import { inputCls as input, labelCls, consentLines } from "./formStyles";
import { CONTACT, INTEREST_OPTIONS } from "../../data/site";

const details = [
  { icon: Phone, label: "Phone", value: CONTACT.phone, href: CONTACT.phoneHref, cls: "bg-caramel/15 text-honey" },
  { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}`, cls: "bg-teal/20 text-[#7dd3fc]" },
  { icon: MapPin, label: "Address", value: CONTACT.address, cls: "bg-berry/20 text-[#a5b4fc]" },
  { icon: Clock, label: "Hours", value: CONTACT.hours, cls: "bg-sage/20 text-[#9fd1a9]" },
].filter((d) => d.value);

/**
 * Enquiry form. There is no backend yet, so submitting opens the visitor's
 * email app with the enquiry pre-filled to CONTACT.email, then shows the
 * thank-you page (`thankYou`: /thank-you, /thank-you/demo, /thank-you/webinar or /thank-you/dpdp-check).
 * TODO: connect to a form service or API so enquiries arrive without relying on a mail client.
 */
const ContactForm = ({ id = "enquiry", defaultInterest = "Not sure", title = "Share Your Requirements.", intro, badge = "Free consultation", submitLabel = "Send Enquiry", thankYou = "/thank-you" }) => {
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const subject = `Website enquiry: ${d.interest} (${d.name})`;
    const body = [
      `Name: ${d.name}`,
      `Company: ${d.company || "-"}`,
      `Phone: ${d.phone}`,
      `Email: ${d.email || "-"}`,
      `City: ${d.city || "-"}`,
      `Interested in: ${d.interest}`,
      "",
      d.message || "",
      "",
      ...consentLines(d),
    ].join("\n");
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    navigate(thankYou, { state: { viaEmail: true } });
  };

  return (
    <section id={id} className="relative py-24 bg-latte/40 overflow-hidden">
      <div className="absolute -top-32 left-1/4 w-[500px] h-[500px] bg-honey/15 rounded-full blur-3xl animate-blob" />
      <div className="relative max-w-6xl mx-auto px-6">
        <Reveal scale={0.96}>
          <div className="grid lg:grid-cols-5 rounded-[34px] overflow-hidden border border-sand shadow-[0_30px_80px_rgba(11,37,69,0.12)]">
            <div className="lg:col-span-2 relative bg-mocha text-cream p-8 sm:p-10 overflow-hidden">
              <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-caramel/30 rounded-full blur-3xl animate-blob" />
              <span className="relative text-[11px] font-bold text-honey uppercase tracking-widest">{badge}</span>
              <h2 className="relative font-display text-3xl font-semibold mt-3 leading-tight">{title}</h2>
              <p className="relative text-sand/70 text-sm mt-3 leading-relaxed">
                {intro || "Share your requirements and one of our consultants will contact you shortly."}
              </p>
              <div className="relative mt-8 space-y-4">
                {details.map((c) => {
                  const Wrap = c.href ? "a" : "div";
                  return (
                    <Wrap key={c.label} href={c.href} className="flex items-center gap-3.5 group">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${c.cls}`}>
                        <c.icon className="w-4.5 h-4.5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10.5px] uppercase tracking-wider text-sand/50 font-bold">{c.label}</p>
                        <p className="text-sm font-semibold text-cream group-hover:text-honey transition-colors break-words">{c.value}</p>
                      </div>
                    </Wrap>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-3 bg-foam p-8 sm:p-10">
              <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="cf-name" className={labelCls}>Name</label>
                  <input id="cf-name" name="name" required type="text" autoComplete="name" placeholder="Your full name" className={input} />
                </div>
                <div>
                  <label htmlFor="cf-company" className={labelCls}>Company</label>
                  <input id="cf-company" name="company" type="text" autoComplete="organization" placeholder="Business name" className={input} />
                </div>
                <div>
                  <label htmlFor="cf-phone" className={labelCls}>Phone</label>
                  <input id="cf-phone" name="phone" required type="tel" autoComplete="tel" placeholder="+91" className={input} />
                </div>
                <div>
                  <label htmlFor="cf-email" className={labelCls}>Email</label>
                  <input id="cf-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" className={input} />
                </div>
                <div>
                  <label htmlFor="cf-city" className={labelCls}>City</label>
                  <input id="cf-city" name="city" type="text" autoComplete="address-level2" placeholder="e.g. Dehradun" className={input} />
                </div>
                <div>
                  <label htmlFor="cf-interest" className={labelCls}>Area of interest</label>
                  <select id="cf-interest" name="interest" defaultValue={defaultInterest} className={`${input} font-medium`}>
                    {INTEREST_OPTIONS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="cf-message" className={labelCls}>Message</label>
                  <textarea id="cf-message" name="message" rows={4} placeholder="What are you trying to fix or improve?" className={`${input} resize-none`} />
                </div>
                <div className="sm:col-span-2">
                  <ConsentBoxes id={id} />
                </div>
                <div className="sm:col-span-2">
                  <motion.button
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="relative w-full py-4 overflow-hidden bg-linear-to-r from-caramel via-[#3b8eea] to-honey text-white font-bold rounded-xl shadow-xl shadow-caramel/25 text-sm tracking-wide uppercase flex items-center justify-center gap-2 group"
                  >
                    <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-linear-to-r from-transparent via-white/30 to-transparent" />
                    <span className="relative">{submitLabel}</span>
                    <Send className="relative w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </motion.button>
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ContactForm;
