import { Link } from "react-router-dom";
import { Handshake, HardHat, UserSearch, ScrollText, MonitorSmartphone, Sparkles } from "lucide-react";
import useSeo from "../hooks/useSeo";
import { PHOTOS } from "../data/images";
import PageHero from "../components/blocks/PageHero";
import FeatureGrid from "../components/blocks/FeatureGrid";
import SplitList from "../components/blocks/SplitList";
import CTABand from "../components/blocks/CTABand";
import { contactFor } from "../data/site";

const SERVICES = [
  { title: "Manpower Supply", image: PHOTOS.factoryWorker, copy: "Skilled and semi-skilled manpower for your operations, supplied and managed to your requirement.", icon: HardHat },
  { title: "Recruitment Support", image: PHOTOS.interview, copy: "Help finding and shortlisting candidates for roles across your business.", icon: UserSearch },
  { title: "HR Consulting", image: PHOTOS.boardroom, copy: "HR policies, documentation, structure and compliance guidance for growing teams.", icon: ScrollText },
  {
    title: "HR + Technology",
    image: PHOTOS.hrScreen,
    copy: "Pair our HR support with Keka HRMS so your processes are documented and digital.",
    icon: MonitorSmartphone,
  },
];

const WHY = [
  "Understand both people and software, which is rare in one firm",
  "Practical, business-first advice",
  "Flexible engagements based on your needs",
];

const HRServices = () => {
  useSeo(
    "HR Consulting & Manpower Supply in Dehradun | DBCPL",
    "Manpower supply, recruitment support and HR consulting for businesses in Uttarakhand, paired with Keka HRMS for digital HR."
  );

  return (
    <>
      <PageHero
        bg={PHOTOS.officeBright}
        lottie="network"
        eyebrow="HR Services"
        title="The Right People."
        highlight="The Right HR Foundation."
        subtitle="Whether you need to staff a project, hire for key roles or build HR processes that scale, we help you with practical, no-nonsense support."
        cta="Discuss Your Requirement"
        ctaTo={contactFor("HR & Manpower")}
        tone="teal"
        image={{ id: PHOTOS.stackedHands, alt: "Team members joining hands" }}
        panel={{ icon: Handshake, title: "People services", items: ["Manpower supply", "Recruitment support", "HR consulting", "HR + Keka HRMS"] }}
      />
      <FeatureGrid badge="Services" title="People Support That" highlight="Fits Your Business." items={SERVICES} tone="teal" cols={4} />
      <SplitList
        badge="Why Choose Us"
        title="People and Software,"
        highlight="Under One Roof."
        intro="Most firms do either HR or technology. We do both, so your people processes and your systems are designed together."
        items={WHY}
        itemIcon={Sparkles}
        tone="teal"
        image={{ id: PHOTOS.trainingLaptop, alt: "Team working together on laptops" }}
        aside={
          <Link to="/solutions/keka-hrms" className="inline-flex mt-6 text-sm font-bold text-teal underline underline-offset-4">
            See how we implement Keka HRMS →
          </Link>
        }
      />
      <CTABand title="Share Your Staffing Requirements." button="Contact Us" to={contactFor("HR & Manpower")} />
    </>
  );
};

export default HRServices;
