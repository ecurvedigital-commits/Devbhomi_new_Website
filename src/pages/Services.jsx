import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Calculator, Contact, UsersRound, ShieldCheck, Stethoscope, Handshake, GraduationCap } from "lucide-react";
import useSeo from "../hooks/useSeo";
import { PHOTOS } from "../data/images";
import Photo from "../components/ui/Photo";
import PageHero from "../components/blocks/PageHero";
import CTABand from "../components/blocks/CTABand";
import { TONES } from "../data/site";

const SERVICES = [
  { title: "TallyPrime Solutions", copy: "Implementation, configuration, migration, customisation and support for accounting, GST and inventory.", to: "/solutions/tallyprime", image: PHOTOS.receiptsCalculator, icon: Calculator, tone: "caramel" },
  { title: "CRM Implementation (Vtiger)", copy: "Set up pipelines, automate follow-ups and give your sales team one place to work.", to: "/solutions/vtiger-crm", image: PHOTOS.crmLaptop, icon: Contact, tone: "teal" },
  { title: "HRMS & Payroll (Keka)", copy: "Digitise attendance, leave, payroll and employee records.", to: "/solutions/keka-hrms", image: PHOTOS.teamTable, icon: UsersRound, tone: "sage" },
  { title: "Cybersecurity", copy: "Reduce your exposure to cyber threats with security solutions suited to your size and risk.", to: "/solutions/cybersecurity", image: PHOTOS.padlockKeyboard, icon: ShieldCheck, tone: "berry" },
  { title: "Hospital Management Software", copy: "Streamline registration, billing, pharmacy and patient records for clinics and hospitals.", to: "/solutions/hospital-management-software", image: PHOTOS.doctorPhone, icon: Stethoscope, tone: "honey" },
  { title: "HR Consulting & Manpower Supply", copy: "HR policy support, recruitment and staffing for your business.", to: "/hr-services", image: PHOTOS.handshake, icon: Handshake, tone: "teal" },
  { title: "Training & Support", copy: "Practical training for your team and responsive help after go-live.", to: "/contact", image: PHOTOS.training, icon: GraduationCap, tone: "caramel" },
];

const Services = () => {
  useSeo(
    "Business Software & HR Services | DevBhoomi Consulting",
    "Tally, CRM, HRMS, cybersecurity, hospital software, HR consulting and manpower: implemented, trained and supported by one local team."
  );

  return (
    <>
      <PageHero
        bg={PHOTOS.officeWindow}
        lottie="gears"
        eyebrow="Our Services"
        title="Smart Solutions for"
        highlight="Smarter Businesses"
        subtitle="Software, security and people services that help your business operate with less friction and more visibility."
        cta="Get Free Consultation"
        image={{ id: PHOTOS.boardroom, alt: "Consultant presenting to a business team" }}
      />

      <section className="relative pb-24 bg-cream">
        <div className="max-w-5xl mx-auto px-6 space-y-4">
          {SERVICES.map((s, i) => {
            const t = TONES[s.tone];
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: 0.05 }}
              >
                <Link
                  to={s.to}
                  className="group flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7 p-6 sm:p-7 rounded-[26px] bg-foam border border-sand hover:border-caramel/30 hover:shadow-[0_24px_50px_rgba(11,37,69,0.10)] transition-all"
                >
                  <span className="hidden sm:block font-display text-4xl font-semibold text-sand group-hover:text-caramel transition-colors w-14 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="relative shrink-0 w-full sm:w-40 lg:w-48">
                    <Photo
                      id={s.image}
                      alt={s.title}
                      className="aspect-[16/9] sm:aspect-[4/3] rounded-2xl"
                      imgClassName="group-hover:scale-110"
                      sizes="(min-width: 640px) 200px, 100vw"
                    />
                    <span className={`absolute -bottom-3 -right-3 w-11 h-11 rounded-xl bg-linear-to-br ${t.grad} text-white flex items-center justify-center shadow-lg ring-4 ring-foam group-hover:rotate-12 transition-transform`}>
                      <s.icon className="w-5 h-5" />
                    </span>
                  </span>
                  <span className="flex-1 pt-2 sm:pt-0">
                    <span className="sm:hidden block text-xs font-extrabold text-caramel mb-1">{String(i + 1).padStart(2, "0")}</span>
                    <span className="block font-display text-xl font-semibold text-mocha">{s.title}</span>
                    <span className="block text-sm text-bean mt-1 leading-relaxed">{s.copy}</span>
                  </span>
                  <ArrowRight className="hidden sm:block w-5 h-5 text-caramel shrink-0 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      <CTABand title="Unsure Where to Begin?" text="Speak with our consultants to identify the solutions your business requires." button="Speak to a Consultant" />
    </>
  );
};

export default Services;
