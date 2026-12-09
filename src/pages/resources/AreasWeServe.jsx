import { motion } from "framer-motion";
import { MapPin, Building2, Factory, Hotel, Truck, Globe2 } from "lucide-react";
import useSeo from "../../hooks/useSeo";
import { PHOTOS } from "../../data/images";
import { localBusiness } from "../../data/schema";
import JsonLd from "../../components/seo/JsonLd";
import PageHero from "../../components/blocks/PageHero";
import SectionHeading from "../../components/ui/SectionHeading";
import ContactForm from "../../components/blocks/ContactForm";

const TITLE = "Tally, HRMS & IT Services Across Uttarakhand | DBCPL";
const DESC = "DBCPL serves businesses in Dehradun, Haridwar, Rishikesh, Roorkee, Haldwani, Rudrapur and beyond, in person and remotely.";

// Positions are a simplified diagram (roughly west → east), not a scale map.
const AREAS = [
  {
    id: "dehradun",
    name: "Dehradun",
    tag: "Head office",
    icon: Building2,
    copy: "Our head office. On-site support across the city and the Selaqui industrial area.",
    x: 22, y: 30, hub: true,
  },
  { id: "haridwar", name: "Haridwar & Roorkee", tag: "Industrial", icon: Factory, copy: "Support for SIDCUL Haridwar manufacturers and traders.", x: 26, y: 64 },
  { id: "rishikesh", name: "Rishikesh", tag: "Hospitality", icon: Hotel, copy: "Hotels, hospitality and healthcare.", x: 44, y: 42 },
  {
    id: "kumaon",
    name: "Haldwani, Rudrapur & Kashipur",
    tag: "Distribution",
    icon: Truck,
    copy: "Distributors and Pantnagar / Sitarganj industrial units.",
    x: 78, y: 70,
  },
  { id: "india", name: "Rest of India", tag: "Remote", icon: Globe2, copy: "Remote implementation and support for Keka, Vtiger and Tally Cloud.", x: 86, y: 22, remote: true },
];

const hub = AREAS[0];

const ServiceMap = () => (
  <div className="relative rounded-[30px] bg-mocha overflow-hidden shadow-[0_30px_80px_rgba(11,37,69,0.25)] aspect-[4/3] sm:aspect-[16/10]" role="img" aria-label="Diagram of the areas DBCPL serves from its Dehradun head office">
    <div className="absolute inset-0 opacity-[0.15] [background-image:radial-gradient(circle,#4fb3ff_1px,transparent_1px)] [background-size:22px_22px]" />
    <div className="absolute -top-24 -left-24 w-80 h-80 bg-caramel/40 rounded-full blur-3xl animate-blob" />
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
      {AREAS.slice(1).map((a, i) => (
        <motion.path
          key={a.id}
          d={`M ${hub.x} ${hub.y} Q ${(hub.x + a.x) / 2} ${Math.min(hub.y, a.y) - 12} ${a.x} ${a.y}`}
          fill="none"
          stroke={a.remote ? "#a5b4fc" : "#4fb3ff"}
          strokeWidth="0.5"
          strokeDasharray={a.remote ? "1.5 1.5" : undefined}
          vectorEffect="non-scaling-stroke"
          style={{ strokeWidth: 2 }}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.9 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.3 + i * 0.25, ease: "easeInOut" }}
        />
      ))}
    </svg>
    {AREAS.map((a, i) => (
      <motion.a
        key={a.id}
        href={`#${a.id}`}
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 220, damping: 14, delay: a.hub ? 0.1 : 0.9 + i * 0.2 }}
        className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5"
        style={{ left: `${a.x}%`, top: `${a.y}%` }}
      >
        <span className="relative flex items-center justify-center">
          <span className={`absolute rounded-full animate-ping ${a.hub ? "w-12 h-12 bg-honey/40" : "w-8 h-8 bg-honey/25"}`} />
          <span className={`relative rounded-full flex items-center justify-center text-white shadow-lg ring-4 ring-white/15 group-hover:scale-110 transition-transform ${a.hub ? "w-12 h-12 bg-linear-to-br from-caramel to-honey" : "w-9 h-9 bg-white/15 backdrop-blur border border-white/30"}`}>
            <a.icon className={a.hub ? "w-5 h-5" : "w-4 h-4"} />
          </span>
        </span>
        <span className="text-[10px] sm:text-xs font-bold text-cream bg-mocha/70 backdrop-blur px-2 py-0.5 rounded-md whitespace-nowrap max-w-[38vw] sm:max-w-none truncate">{a.name}</span>
      </motion.a>
    ))}
  </div>
);

const AreasWeServe = () => {
  useSeo(TITLE, DESC);
  return (
    <>
      <JsonLd
        data={localBusiness({
          areaServed: [
            ...["Dehradun", "Haridwar", "Roorkee", "Rishikesh", "Haldwani", "Rudrapur", "Kashipur"].map((name) => ({ "@type": "City", name })),
            { "@type": "State", name: "Uttarakhand" },
            { "@type": "Country", name: "India" },
          ],
        })}
      />
      <PageHero
        bg={PHOTOS.mountains}
        lottie="network"
        tone="sage"
        eyebrow="Areas We Serve"
        title="Serving Businesses Across"
        highlight="Uttarakhand and Beyond"
        subtitle="From our Dehradun office, we support businesses across Uttarakhand in person and anywhere in India remotely."
        cta="Talk to a Consultant"
        ctaHref="#enquiry"
        image={{ id: PHOTOS.mountainsSunrise, alt: "Sunrise over the Himalayan foothills of Uttarakhand" }}
      />
      <section className="relative py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading tone="sage" badge="Coverage" title="One Team," highlight="Across the State." />
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 lg:sticky lg:top-32">
              <ServiceMap />
              <p className="text-[11px] text-bean/70 mt-3 text-center">Simplified diagram, not to scale.</p>
            </div>
            <div className="lg:col-span-5 space-y-4">
              {AREAS.map((a, i) => (
                <motion.article
                  key={a.id}
                  id={a.id}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: i * 0.06 }}
                  className={`scroll-mt-32 group rounded-[22px] border p-6 transition-all hover:shadow-lg ${a.hub ? "bg-mocha text-cream border-mocha" : "bg-foam border-sand hover:border-sage/40"}`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-11 h-11 rounded-xl flex items-center justify-center ${a.hub ? "bg-linear-to-br from-caramel to-honey text-white" : "bg-sage/12 text-sage"}`}>
                      <a.icon className="w-5 h-5" />
                    </span>
                    <div>
                      <h2 className={`font-display text-lg font-semibold ${a.hub ? "text-cream" : "text-mocha"}`}>{a.name}</h2>
                      <span className={`text-[10.5px] font-extrabold uppercase tracking-[0.14em] ${a.hub ? "text-honey" : "text-sage"}`}>
                        <MapPin className="inline w-3 h-3 -mt-0.5 mr-1" />{a.tag}
                      </span>
                    </div>
                  </div>
                  <p className={`text-sm mt-3 leading-relaxed ${a.hub ? "text-sand/80" : "text-bean"}`}>{a.copy}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <ContactForm title="Tell Us Where You Are." intro="Share your city and requirements. We will tell you how we can support you, on-site or remotely." />
    </>
  );
};

export default AreasWeServe;
