import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { PhoneCall, MonitorPlay, Settings2, Headset } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";

const steps = [
  { icon: PhoneCall, title: "Free Consultation", desc: "Hamare expert aapke business ki zaroorat samajhte hain — call ya office visit.", cls: "from-caramel to-honey", ring: "ring-caramel/30" },
  { icon: MonitorPlay, title: "Live Demo & Quote", desc: "Aapke data ke saath live demo, aur transparent quotation — koi hidden charge nahi.", cls: "from-teal to-sage", ring: "ring-teal/30" },
  { icon: Settings2, title: "Install & Migrate", desc: "License activation, cloud setup aur purane software se 100% safe data migration.", cls: "from-berry to-caramel", ring: "ring-berry/30" },
  { icon: Headset, title: "Training & Support", desc: "Staff training aur AMC ke saath saal bhar unlimited phone & remote support.", cls: "from-sage to-teal", ring: "ring-sage/30" },
];

const Process = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section id="process" className="relative py-24 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          tone="sage"
          badge="How It Works"
          title="Sirf 4 steps mein aapka business"
          highlight="digital."
          subtitle="Pehli call se lekar go-live tak — Dev Bhomi team har step par aapke saath."
        />

        <div ref={ref} className="relative">
          {/* Desktop horizontal line */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-1 rounded-full bg-sand" />
          <motion.div
            style={{ scaleX: progress }}
            className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-1 rounded-full origin-left bg-linear-to-r from-caramel via-teal to-sage"
          />
          {/* Mobile vertical line */}
          <div className="lg:hidden absolute top-0 bottom-0 left-10 w-1 rounded-full bg-sand" />
          <motion.div
            style={{ scaleY: progress }}
            className="lg:hidden absolute top-0 bottom-0 left-10 w-1 rounded-full origin-top bg-linear-to-b from-caramel via-teal to-sage"
          />

          <div className="grid lg:grid-cols-4 gap-10 lg:gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex lg:flex-col items-start lg:items-center gap-5 lg:text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.08, rotate: 4 }}
                  className={`relative z-10 shrink-0 w-20 h-20 rounded-3xl bg-linear-to-br ${s.cls} text-white flex items-center justify-center shadow-xl ring-8 ${s.ring}`}
                >
                  <s.icon className="w-8 h-8" />
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-mocha text-cream text-xs font-extrabold flex items-center justify-center border-2 border-cream">
                    {i + 1}
                  </span>
                </motion.div>
                <div className="pt-2 lg:pt-0">
                  <h3 className="font-display text-xl font-semibold text-mocha">{s.title}</h3>
                  <p className="text-sm text-bean mt-2 leading-relaxed lg:max-w-[240px] lg:mx-auto">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
