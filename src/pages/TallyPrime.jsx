import useSeo from "../hooks/useSeo";
import Hero from "../components/Hero";
import Solutions from "../components/Solutions";
import Features from "../components/Features";
import Process from "../components/Process";
import WhyChooseUs from "../components/WhyChooseUs";
import Pricing from "../components/Pricing";
import FAQList from "../components/blocks/FAQList";
import ContactForm from "../components/blocks/ContactForm";
import RelatedLinks from "../components/blocks/RelatedLinks";
import { MORE_SERVICES } from "../data/site";
import { Newspaper } from "lucide-react";

const TALLY_LINKS = [
  ...MORE_SERVICES.filter((s) => s.path.startsWith("/tally")),
  { name: "Silver vs Gold", tagline: "Which TallyPrime edition do you need?", path: "/blog/tallyprime-silver-vs-gold", icon: Newspaper, tone: "sage" },
];

// Existing TallyPrime page kept as-is, with the edits from the content brief:
// fixed phone number, "Certified TallyPrime partner" line in the hero, TDL customisation card and a short FAQ.
// Stats counters and testimonials were removed until real, verifiable figures and client reviews are available.
const FAQS = [
  {
    q: "What does Tally implementation include?",
    a: "Licence setup, company creation and configuration (GST, inventory, users and permissions), data migration where needed, staff training and support after go-live.",
  },
  {
    q: "Can you migrate data from older software?",
    a: "Yes. We migrate masters, opening balances and transactions from Excel or your previous accounting software, and check the data with you before go-live.",
  },
  {
    q: "Do you provide Tally training?",
    a: "Yes. We train your accounts team on daily entries, GST and reports, at your office or remotely.",
  },
];

const TallyPrime = () => {
  useSeo(
    "TallyPrime Certified Partner in Dehradun | Licence, TSS, TDL",
    "Buy or renew TallyPrime, get cloud access and custom TDL from a Tally Certified Partner in Dehradun. Free demo and expert support."
  );

  return (
    <>
      <Hero />
      <Solutions />
      <Features />
      <Process />
      <WhyChooseUs />
      <Pricing />
      <RelatedLinks badge="Tally Services" title="Renew, Go Cloud," highlight="or Customise." subtitle="Everything around your TallyPrime, from the same certified partner." items={TALLY_LINKS} />
      <FAQList faqs={FAQS} />
      <ContactForm id="demo" defaultInterest="TallyPrime" title="Talk to a Tally expert." thankYou="/thank-you/demo" />
    </>
  );
};

export default TallyPrime;
