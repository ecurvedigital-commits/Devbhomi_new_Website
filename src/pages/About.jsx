import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Wrench, Scale, PhoneCall, Mountain } from "lucide-react";
import useSeo from "../hooks/useSeo";
import { PHOTOS, photoUrl } from "../data/images";
import Photo from "../components/ui/Photo";
import PageHero from "../components/blocks/PageHero";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import CTABand from "../components/blocks/CTABand";

const VALUES = [
  { icon: Wrench, title: "Practical", copy: "Solutions that work on day one.", cls: "bg-caramel/12 text-caramel" },
  { icon: Scale, title: "Honest", copy: "Transparent advice, including when a product is not required.", cls: "bg-teal/12 text-teal" },
  { icon: PhoneCall, title: "Responsive", copy: "A local team you can actually reach.", cls: "bg-sage/12 text-sage" },
];

/* Full-width parallax band */
const MountainBand = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  return (
    <section ref={ref} className="relative h-[340px] sm:h-[420px] overflow-hidden">
      <motion.div style={{ y, backgroundImage: `url(${photoUrl(PHOTOS.mountainsSunrise, 2000)})` }} className="absolute -inset-y-[20%] inset-x-0 bg-cover bg-center" />
      <div className="absolute inset-0 bg-linear-to-r from-mocha/85 via-mocha/50 to-mocha/20" />
      <div className="relative h-full max-w-7xl mx-auto px-6 flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-honey">Our approach</p>
          <p className="font-display text-3xl sm:text-4xl font-semibold text-cream leading-tight mt-3">
            We recommend only what will help, and stay with you after go-live.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  useSeo(
    "About DevBhoomi Consulting | IT & HR Consulting, Dehradun",
    "Since 2010, DevBhoomi Consulting has helped SMEs in Uttarakhand run on better software. Meet the team behind your Tally, HR and CRM systems."
  );

  return (
    <>
      <PageHero
        bg={PHOTOS.boardroomGlass}
        lottie="network"
        eyebrow="About Us"
        title="Rooted in Dehradun."
        highlight="Built for Growing Businesses."
        subtitle="A technology and HR consulting firm helping small and mid-sized businesses run on better systems, with advice they can understand."
        image={{ id: PHOTOS.mountains, alt: "Himalayan foothills and forest, the landscape around Dehradun" }}
      />

      <section className="pb-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-5 text-[17px] leading-relaxed text-roast">
            <Reveal>
              <p>
                <strong className="text-mocha">DevBhoomi Consulting Pvt Ltd</strong> is a technology and HR consulting firm based in Dehradun. Since 2010 we have helped SMEs in Uttarakhand run on better software. We started
                with a simple idea: small and mid-sized businesses deserve the same quality of systems as larger companies, with advice they can
                understand and support they can reach.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p>
                Today we help businesses implement TallyPrime, Vtiger CRM, Keka HRMS, cybersecurity solutions and hospital management software, and we
                provide HR consulting and manpower services.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p>
                We do not believe in selling software for its own sake. We begin by understanding how your business runs, recommend only what will help,
                and stay with you after go-live.
              </p>
            </Reveal>
            {/* Optional founder note: add 2-3 lines in first person here once provided. */}
          </div>

          <Reveal x={40} y={0} className="lg:col-span-5">
            <div className="relative pb-24 sm:pb-16">
              <Photo
                id={PHOTOS.happyTeam}
                alt="Colleagues working together around a laptop"
                className="aspect-[4/3] rounded-[32px] shadow-2xl border-4 border-foam"
                imgClassName="hover:scale-105"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <div className="absolute bottom-0 left-4 right-4 sm:left-auto sm:-right-4 sm:w-[78%] p-6 bg-mocha rounded-[26px] text-cream shadow-2xl overflow-hidden animate-float-slow">
                <div className="absolute -top-16 -right-16 w-48 h-48 bg-caramel/30 rounded-full blur-3xl" />
                <Mountain className="relative w-8 h-8 text-honey" />
                <p className="relative font-display text-xl font-semibold mt-3 leading-snug">One team for your software, security and people.</p>
                <p className="relative text-sand/75 text-xs mt-2 leading-relaxed">
                  Serving businesses across Uttarakhand and beyond, in person and remotely.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <MountainBand />

      <section className="py-24 bg-latte/40">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading tone="sage" badge="What We Stand For" title="Three Promises," highlight="Every Project." />
          <div className="grid md:grid-cols-3 gap-5">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="p-8 rounded-3xl bg-foam border border-sand hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${v.cls}`}>
                  <v.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-mocha mt-5">{v.title}</h3>
                <p className="text-bean text-sm mt-2 leading-relaxed">{v.copy}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-16 bg-cream" />
      <CTABand title="Discuss Your Business Requirements With Us." button="Contact Us" />
    </>
  );
};

export default About;
