import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import SectionBackdrop from "../ui/SectionBackdrop";
import { PHOTOS } from "../../data/images";
import { SOLUTIONS, MORE_SERVICES, RESOURCES, CONTACT, COMPANY } from "../../data/site";

const cols = [
  { title: "Solutions", links: SOLUTIONS.map((s) => [s.name, s.path]) },
  { title: "Tally & Data", links: MORE_SERVICES.map((s) => [s.name, s.path]) },
  { title: "Resources", links: RESOURCES.map((s) => [s.name, s.path]) },
  {
    title: "Company",
    links: [
      ["All Services", "/services"],
      ["HR Services & Manpower", "/hr-services"],
      ["Industries", "/industries"],
      ["About Us", "/about"],
      ["Contact", "/contact"],
    ],
  },
];

const Footer = () => (
  <footer className="relative bg-mocha text-sand/70 overflow-hidden">
    <SectionBackdrop id={PHOTOS.citySkyline} overlay="bg-linear-to-b from-[#0B2545]/97 via-[#0B2545]/93 to-[#06152A]/90" />
    <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-10">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-10 mb-14">
        <div className="col-span-2 md:col-span-3 lg:col-span-1 space-y-4">
          <Logo dark />
          <p className="text-xs leading-relaxed">
            Technology &amp; HR Partner for growing businesses. TallyPrime, Vtiger CRM, Keka HRMS, cybersecurity, hospital software, HR consulting and
            manpower services, from one team in Dehradun.
          </p>
        </div>

        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="text-cream text-sm font-bold mb-4">{c.title}</h4>
            <ul className="space-y-2.5 text-xs">
              {c.links.map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className="group inline-flex items-center gap-1 hover:text-honey transition">
                    {label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="col-span-2 md:col-span-1">
          <h4 className="text-cream text-sm font-bold mb-4">Contact</h4>
          <div className="space-y-3 text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-berry shrink-0 mt-0.5" />
              <span>{CONTACT.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-sage shrink-0" />
              <a href={CONTACT.phoneHref} className="hover:text-honey">{CONTACT.phone}</a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-teal shrink-0" />
              <a href={`mailto:${CONTACT.email}`} className="hover:text-honey">{CONTACT.email}</a>
            </div>
          </div>
        </div>
      </div>

      <p className="font-display text-[16vw] md:text-[140px] leading-none font-semibold text-center text-transparent bg-clip-text bg-linear-to-b from-cream/10 to-transparent select-none -mb-4">
        DevBhoomi
      </p>

      <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-sand/50 gap-4 text-center sm:text-left">
        <p>© {new Date().getFullYear()} {COMPANY}. Technology &amp; HR Partner.</p>
        <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <Link to="/privacy-policy" className="hover:text-honey">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-honey">Terms of Use</Link>
          <span>TallyPrime, Vtiger, Keka and Matisoft are trademarks of their respective owners.</span>
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
