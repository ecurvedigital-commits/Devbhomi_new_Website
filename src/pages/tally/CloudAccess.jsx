import { Cloud, Clock4, Users, ServerOff, KeyRound, BadgeCheck, Briefcase, Building2, Calculator, Server, ClipboardCheck, ListChecks, UploadCloud, UserCog, GraduationCap, RefreshCcw, Code2, Wifi, FileBadge, IndianRupee } from "lucide-react";
import { motion } from "framer-motion";
import useSeo from "../../hooks/useSeo";
import { PHOTOS } from "../../data/images";
import { SITE_URL } from "../../data/site";
import JsonLd from "../../components/seo/JsonLd";
import PageHero from "../../components/blocks/PageHero";
import FeatureGrid from "../../components/blocks/FeatureGrid";
import Steps from "../../components/blocks/Steps";
import FAQList from "../../components/blocks/FAQList";
import RelatedLinks from "../../components/blocks/RelatedLinks";
import ContactForm from "../../components/blocks/ContactForm";
import SectionHeading from "../../components/ui/SectionHeading";
import Reveal from "../../components/ui/Reveal";
import LottieAnim from "../../components/ui/LottieAnim";

const TITLE = "TallyPrime Cloud Access | Use Tally Anywhere, From ₹600/Month";
const DESC = "Run TallyPrime on the cloud from any device, anytime. Secure, multi-user, no server to maintain. Plans from ₹600 per user per month. Free demo.";

const FOR = [
  { title: "Owners on the Move", copy: "Check sales, stock and outstanding while away from the office.", icon: Briefcase },
  { title: "Branches & Godowns", copy: "Businesses with branches, godowns or staff working from different places.", icon: Building2 },
  { title: "Accountants & CAs", copy: "Access client data remotely, without carrying backups.", icon: Calculator },
  { title: "No More Office Server", copy: "For businesses tired of maintaining an office server.", icon: Server },
];

const BENEFITS = [
  { title: "24x7 Access", copy: "From any laptop or browser, with unlimited usage.", icon: Clock4 },
  { title: "Multi-User", copy: "Multiple users on the same company data at the same time.", icon: Users },
  { title: "No Server to Maintain", copy: "No local server, hardware or IT maintenance.", icon: ServerOff },
  { title: "Secure Access", copy: "Controlled through Tally.NET and a secure PIN.", icon: KeyRound },
  { title: "Uses Your Existing Licence", copy: "Your existing TallyPrime licence is used; no new licence needed.", icon: BadgeCheck },
];

const NEEDS = [
  { icon: FileBadge, title: "An existing TallyPrime licence", copy: "Silver or Gold" },
  { icon: RefreshCcw, title: "TallyPrime Release 6.0 or above", copy: "We can upgrade you if needed" },
  { icon: Wifi, title: "A stable internet connection", copy: "10 Mbps or more recommended" },
];

const STEPS = [
  { icon: ClipboardCheck, title: "Check", desc: "We check your licence and release." },
  { icon: ListChecks, title: "Choose", desc: "We help you choose the right plan for your users." },
  { icon: UploadCloud, title: "Move", desc: "We move your company data to the cloud." },
  { icon: UserCog, title: "Set Up Users", desc: "We set up users and access rights." },
  { icon: GraduationCap, title: "Train & Support", desc: "We train your team and stay on for support." },
];

const FAQS = [
  { q: "Is my data safe on the cloud?", a: "Access is controlled through Tally.NET and a secure PIN, and only users you authorise can log in." },
  { q: "Can I still use Tally offline?", a: "Cloud Access needs the internet. You can keep a local installation for offline work if needed." },
  { q: "Do I need to buy TallyPrime again?", a: "No. Cloud Access works with your existing licence." },
  { q: "Can my CA access it?", a: "Yes, if you add them as a user." },
  // VERIFY: insert DBCPL's typical setup time.
  { q: "How long does setup take?", a: "It depends on your data and number of users. We confirm the timeline after checking your licence and release." },
];

const RELATED = [
  { name: "Tally TSS Renewal", tagline: "Renew early and get 1 month free", path: "/tally/tss-renewal", icon: RefreshCcw, tone: "caramel" },
  { name: "Tally TDL Customisation", tagline: "Formats, reports and integrations", path: "/tally/tdl-customisation", icon: Code2, tone: "berry" },
  { name: "TallyPrime", tagline: "Licences, implementation and support", path: "/solutions/tallyprime", icon: Calculator, tone: "teal" },
];

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "TallyPrime Cloud Access",
  description: DESC,
  brand: { "@type": "Brand", name: "Tally" },
  url: `${SITE_URL}/tally/cloud-access`,
  offers: {
    "@type": "Offer",
    price: "600",
    priceCurrency: "INR",
    priceSpecification: { "@type": "UnitPriceSpecification", price: "600", priceCurrency: "INR", unitText: "per user per month", valueAddedTaxIncluded: false },
    availability: "https://schema.org/InStock",
    seller: { "@type": "Organization", name: "DevBhoomi Consulting Pvt Ltd" },
  },
};

const Requirements = () => (
  <section className="relative py-24 bg-cream overflow-hidden">
    <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-stretch">
      <div>
        <SectionHeading align="left" tone="teal" badge="What You Need" title="Three Things to" highlight="Get Started." />
        <div className="space-y-3 -mt-4">
          {NEEDS.map((n, i) => (
            <motion.div
              key={n.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="flex items-center gap-4 p-5 rounded-2xl bg-foam border border-sand"
            >
              <span className="w-12 h-12 rounded-xl bg-teal/12 text-teal flex items-center justify-center shrink-0">
                <n.icon className="w-5 h-5" />
              </span>
              <span>
                <span className="block font-bold text-mocha">{n.title}</span>
                <span className="block text-sm text-bean">{n.copy}</span>
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      <Reveal delay={0.1} scale={0.96}>
        <div id="pricing" className="h-full rounded-[30px] bg-mocha text-cream p-8 sm:p-10 relative overflow-hidden flex flex-col">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-caramel/40 rounded-full blur-3xl animate-blob" />
          <div className="absolute bottom-4 right-4 w-28 h-28 opacity-90">
            <LottieAnim name="network" className="w-full h-full" />
          </div>
          <p className="relative text-[11px] font-extrabold uppercase tracking-[0.14em] text-honey">Pricing</p>
          <p className="relative mt-4 text-sand/70 text-sm">Plans start from</p>
          <p className="relative flex items-end gap-2 mt-1">
            <span className="font-display text-6xl font-semibold flex items-center">
              <IndianRupee className="w-10 h-10" strokeWidth={2.4} />600
            </span>
            <span className="text-sand/80 text-sm pb-2">per user / month + GST</span>
          </p>
          <p className="relative text-sand/70 text-sm mt-5 max-w-sm leading-relaxed">
            Tally&apos;s published price. The final plan depends on the number of users. We will recommend the right plan for your team.
          </p>
          {/* VERIFY: insert the plan table once confirmed. */}
          <a href="#enquiry" className="relative mt-auto pt-8 self-start">
            <span className="inline-flex items-center gap-2 bg-cream text-mocha font-bold text-sm px-6 py-3.5 rounded-xl hover:bg-white transition">Ask About Pricing</span>
          </a>
          <p className="relative text-[11px] text-sand/50 mt-4">GST extra, subject to change.</p>
        </div>
      </Reveal>
    </div>
  </section>
);

const CloudAccess = () => {
  useSeo(TITLE, DESC);
  return (
    <>
      <JsonLd data={productSchema} />
      <PageHero
        bg={PHOTOS.officeGlass}
        lottie="network"
        tone="teal"
        eyebrow="TallyPrime Cloud Access"
        title="TallyPrime Cloud Access: Your Tally,"
        highlight="Anywhere, on Any Device"
        subtitle="Work on your TallyPrime from the office, home or while travelling, on the same data, with your whole team. TallyPrime Cloud Access (TPCA) runs your Tally on Tally's secure cloud, so there is no server to buy, no data to carry on pen drives and no waiting for the office computer."
        cta="Get a Free Demo"
        ctaHref="#enquiry"
        secondary={{ label: "Ask About Pricing", href: "#pricing" }}
        image={{ id: PHOTOS.laptopPhone, alt: "Business owner checking TallyPrime on a laptop and phone" }}
        panel={{ icon: Cloud, title: "From ₹600 / user / month", items: ["Any device, 24x7", "Multi-user", "No server", "Existing licence"] }}
      />
      <FeatureGrid badge="Who It Is For" title="Built for Teams That" highlight="Work From Anywhere." items={FOR} cols={4} tone="teal" />
      <FeatureGrid badge="Key Benefits" title="Everything You Need," highlight="Nothing to Maintain." items={BENEFITS} tone="caramel" bg="bg-cream" />
      <Requirements />
      <Steps badge="How We Set It Up" title="Live on the Cloud in" highlight="Five Steps." steps={STEPS} />
      <FAQList faqs={FAQS} />
      <RelatedLinks badge="Tally Services" title="More for Your" highlight="TallyPrime." items={RELATED} />
      <ContactForm defaultInterest="Tally Cloud Access" title="Get a Free Cloud Demo." badge="Free demo" submitLabel="Book My Demo" thankYou="/thank-you/demo" />
    </>
  );
};

export default CloudAccess;
