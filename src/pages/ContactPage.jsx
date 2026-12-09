import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Phone, MessageCircle, Mail, MapPin, Clock, Navigation } from "lucide-react";
import useSeo from "../hooks/useSeo";
import { PHOTOS } from "../data/images";
import { localBusiness } from "../data/schema";
import JsonLd from "../components/seo/JsonLd";
import PageHero from "../components/blocks/PageHero";
import ContactForm from "../components/blocks/ContactForm";
import { INTEREST_OPTIONS, CONTACT, RESPONSE_TIME } from "../data/site";

const MAP_QUERY = encodeURIComponent(`DevBhoomi Consulting, ${CONTACT.address}`);

const CHANNELS = [
  { icon: Phone, label: "Call", value: CONTACT.phone, href: CONTACT.phoneHref, cls: "from-caramel to-honey" },
  { icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: CONTACT.whatsapp, external: true, cls: "from-sage to-teal" },
  { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}`, cls: "from-teal to-caramel" },
  { icon: MapPin, label: "Office", value: CONTACT.address, cls: "from-berry to-caramel" },
  { icon: Clock, label: "Office hours", value: CONTACT.hours, cls: "from-honey to-berry" },
  {
    icon: Navigation,
    label: "Directions",
    value: "Open in Google Maps",
    href: `https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`,
    external: true,
    cls: "from-caramel to-teal",
  },
].filter((d) => d.value);

const ContactPage = () => {
  useSeo(
    "Contact DevBhoomi Consulting | Dehradun, Uttarakhand",
    "Call +91 83958 86886 or send an enquiry. Free consultation for Tally, Keka, Vtiger, cybersecurity and HR services."
  );
  const [params] = useSearchParams();
  const requested = params.get("interest");
  const interest = INTEREST_OPTIONS.includes(requested) ? requested : "Not sure";

  return (
    <>
      <JsonLd data={localBusiness()} />
      <PageHero
        bg={PHOTOS.officeGlass}
        lottie="pulse"
        eyebrow="Book a Free Consultation"
        title="Talk to a"
        highlight="DevBhoomi Consultant"
        subtitle={`Tell us what is slowing your business down, whether that is accounts, payroll, sales follow-ups or data security. A consultant will call you${
          RESPONSE_TIME ? ` within ${RESPONSE_TIME}` : ""
        } with honest advice, even if the answer is that you do not need new software.`}
        cta="Send an Enquiry"
        ctaHref="#enquiry"
        image={{ id: PHOTOS.frontDesk, alt: "Consultant welcoming a client at the DevBhoomi Consulting front desk" }}
      />

      <section className="relative pt-4 pb-8 bg-cream">
        <div className="max-w-6xl mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CHANNELS.map((c, i) => {
            const Wrap = c.href ? "a" : "div";
            return (
              <motion.div key={c.label} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.6 }}>
                <Wrap
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group h-full flex items-center gap-4 p-5 rounded-2xl bg-foam border border-sand hover:border-caramel/40 hover:shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  <span className={`w-12 h-12 shrink-0 rounded-2xl bg-linear-to-br ${c.cls} text-white flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform`}>
                    <c.icon className="w-5 h-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-bean/70">{c.label}</span>
                    <span className="block font-semibold text-mocha break-words">{c.value}</span>
                  </span>
                </Wrap>
              </motion.div>
            );
          })}
        </div>
      </section>

      <ContactForm key={interest} defaultInterest={interest} title="Book a Free Consultation." />

      <section className="pb-24 bg-latte/40">
        <div className="max-w-6xl mx-auto px-6">
          <div className="rounded-[30px] overflow-hidden border border-sand shadow-[0_20px_60px_rgba(11,37,69,0.10)] bg-foam">
            {/* VERIFY: the map searches the city only until the full street address is added to CONTACT.address. */}
            <iframe
              title="Map: DevBhoomi Consulting, Dehradun, Uttarakhand"
              src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
              className="w-full h-[360px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
