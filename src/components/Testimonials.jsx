import { Star, Quote } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";

// Placeholder testimonials — replace with real client reviews.
const reviews = [
  { name: "Rakesh Negi", role: "Negi Traders, Dehradun", text: "Cloud Tally lene ke baad main ghar se bhi saare branches ka hisaab dekh leta hoon. Support team bahut fast hai.", c: "bg-caramel" },
  { name: "Pooja Bisht", role: "Bisht Pharma, Haldwani", text: "Batch aur expiry tracking ab ekdum aasaan ho gaya. Marg se migration bina ek entry khoye hua.", c: "bg-sage" },
  { name: "Amit Rawat", role: "Himalayan Logistics, Rudrapur", text: "E-way bill pehle 10 minute lagta tha, ab ek click. Dev Bhomi team ne staff ko bhi achhe se train kiya.", c: "bg-teal" },
  { name: "CA Neha Joshi", role: "Joshi & Associates, Nainital", text: "Hamare saare clients ko Dev Bhomi recommend karte hain. GST compliance ke liye best partner.", c: "bg-berry" },
  { name: "Sandeep Thapa", role: "Thapa Hotels, Mussoorie", text: "AMC ke saath tension-free hain. Koi bhi issue aaye, 30 minute mein remote fix.", c: "bg-honey" },
  { name: "Vikas Pant", role: "Pant Agro Foods, Haridwar", text: "WhatsApp par invoice aur payment reminder bhejne se collection 40% fast ho gaya.", c: "bg-caramel" },
];

const Card = ({ r }) => (
  <div className="w-[320px] sm:w-[380px] shrink-0 rounded-3xl bg-foam border border-sand p-6 shadow-[0_8px_30px_rgba(42,24,14,0.05)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
    <div className="flex items-center justify-between">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-honey text-honey" />
        ))}
      </div>
      <Quote className="w-7 h-7 text-sand" />
    </div>
    <p className="text-sm text-roast leading-relaxed mt-4">“{r.text}”</p>
    <div className="flex items-center gap-3 mt-5 pt-5 border-t border-dashed border-sand">
      <div className={`w-10 h-10 rounded-full ${r.c} text-white flex items-center justify-center font-bold text-sm`}>
        {r.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
      </div>
      <div>
        <p className="text-sm font-bold text-mocha">{r.name}</p>
        <p className="text-xs text-bean">{r.role}</p>
      </div>
    </div>
  </div>
);

const Testimonials = () => (
  <section id="reviews" className="relative py-24 bg-latte/50 overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeading
        tone="berry"
        badge="Client Love"
        title="Pahadon se plains tak,"
        highlight="sab khush hain."
        subtitle="Dekhiye Devbhoomi ke business owners Dev Bhomi ke baare mein kya kehte hain."
      />
    </div>

    <div className="space-y-5 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="pause-hover">
        <div className="flex w-max gap-5 animate-marquee">
          {[...reviews, ...reviews].map((r, i) => (
            <Card key={i} r={r} />
          ))}
        </div>
      </div>
      <div className="pause-hover">
        <div className="flex w-max gap-5 animate-marquee-rev">
          {[...reviews.slice(3), ...reviews.slice(0, 3), ...reviews.slice(3), ...reviews.slice(0, 3)].map((r, i) => (
            <Card key={i} r={r} />
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Testimonials;
