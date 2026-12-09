import { PHOTOS } from "../data/images";
import Photo from "./ui/Photo";
import { Store, Factory, Truck, HeartPulse, GraduationCap, Hotel, Building2, Briefcase, HardHat, Pill } from "lucide-react";

const INDUSTRY_CHIPS = [
  { icon: Store, label: "Retail", img: PHOTOS.retailStore, c: "text-caramel" },
  { icon: Factory, label: "Manufacturing", img: PHOTOS.factoryWorker, c: "text-teal" },
  { icon: Truck, label: "Trading & Distribution", img: PHOTOS.warehouse, c: "text-berry" },
  { icon: HeartPulse, label: "Healthcare", img: PHOTOS.hospitalWard, c: "text-sage" },
  { icon: GraduationCap, label: "Education", img: PHOTOS.classroomBooks, c: "text-[#0a6fb8]" },
  { icon: Hotel, label: "Hospitality", img: PHOTOS.hotelPool, c: "text-caramel" },
  { icon: Building2, label: "Real Estate", img: PHOTOS.houseKeys, c: "text-teal" },
  { icon: Briefcase, label: "Professional Services", img: PHOTOS.paperworkLaptop, c: "text-berry" },
  { icon: HardHat, label: "Construction", img: PHOTOS.constructionSite, c: "text-sage" },
  { icon: Pill, label: "Pharmacy", img: PHOTOS.pharmacy, c: "text-[#0a6fb8]" },
];

const TrustMarquee = ({ heading = "Built for different businesses", photos = false }) => (
  <section className="relative py-10 bg-foam border-y border-sand/70 overflow-hidden">
    <p className="text-center text-[11px] font-bold tracking-[0.2em] uppercase text-bean/80 mb-6 px-4">{heading}</p>
    <div className="relative pause-hover [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <div className="flex w-max animate-marquee gap-4">
        {[...INDUSTRY_CHIPS, ...INDUSTRY_CHIPS].map(({ icon: Icon, label, c, img }, i) =>
          photos ? (
            <div
              key={i}
              aria-hidden={i >= INDUSTRY_CHIPS.length}
              className="group relative w-52 sm:w-64 shrink-0 rounded-3xl overflow-hidden border border-sand shadow-md hover:shadow-xl transition-shadow"
            >
              <Photo id={img} alt={label} className="aspect-[4/3]" imgClassName="group-hover:scale-110" sizes="260px" />
              <div className="absolute inset-0 bg-linear-to-t from-mocha/85 via-mocha/20 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-4 flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-foam/95 flex items-center justify-center shrink-0">
                  <Icon className={`w-4.5 h-4.5 ${c}`} />
                </span>
                <span className="text-sm font-bold text-cream leading-tight">{label}</span>
              </div>
            </div>
          ) : (
          <div
            key={i}
            aria-hidden={i >= INDUSTRY_CHIPS.length}
            className="flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-cream border border-sand/80 shadow-xs hover:-translate-y-0.5 hover:shadow-md transition"
          >
            <Icon className={`w-5 h-5 ${c}`} />
            <span className="text-sm font-semibold text-roast whitespace-nowrap">{label}</span>
          </div>
          )
        )}
      </div>
    </div>
  </section>
);

export default TrustMarquee;
