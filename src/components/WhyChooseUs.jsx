import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Award, Headphones, RefreshCw, ShieldCheck, ArrowRight, Coffee } from "lucide-react";
import Reveal from "./ui/Reveal";
import { PHOTOS } from "../data/images";
import Photo from "./ui/Photo";


const points = [
  { icon: Award, title: "Tally Certified Partner", desc: "Licences, implementation, TSS and TDL customisation from a Tally Certified Partner.", cls: "bg-caramel/12 text-caramel" },
  { icon: Headphones, title: "Phone & Remote Support", desc: "Troubleshooting by phone or remote session, from the team that set up your system.", cls: "bg-sage/12 text-sage" },
  { icon: RefreshCw, title: "Data Migration", desc: "Masters, balances and transactions moved from Excel or older software, and checked with you before go-live.", cls: "bg-teal/12 text-teal" },
  { icon: ShieldCheck, title: "Local Team, Local Support", desc: "Based in Dehradun, serving businesses across Uttarakhand and beyond.", cls: "bg-berry/12 text-berry" },
];

const WhyChooseUs = () => (
  <section id="why-us" className="relative py-24 bg-latte/40 border-y border-sand/70 overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.14em] uppercase px-3.5 py-1.5 rounded-full border text-sage bg-sage/10 border-sage/25">
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" /> DevBhoomi Advantage
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold text-mocha mt-5 leading-[1.15] tracking-tight">
              Software Is a Tool. <span className="text-shine">Support Keeps It Working.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="text-bean mt-4 leading-relaxed">
              Many business owners struggle to get help after buying software. With DevBhoomi Consulting, you work with the same local team that implemented your system.
            </p>
          </Reveal>

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {points.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="group flex gap-4 p-4 rounded-2xl bg-foam border border-sand shadow-xs hover:shadow-lg transition-shadow"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${p.cls} group-hover:rotate-12 transition-transform`}>
                  <p.icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-mocha text-sm">{p.title}</h4>
                  <p className="text-bean text-xs mt-1 leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* AMC card */}
        <Reveal x={40} y={0} className="relative">
          <div className="absolute -inset-4 bg-linear-to-br from-caramel/30 via-honey/20 to-teal/25 blur-2xl rounded-[40px] animate-float-slow" />
          <div id="support" className="relative p-8 sm:p-10 bg-mocha rounded-[32px] text-cream shadow-2xl overflow-hidden">
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-caramel/25 rounded-full blur-3xl animate-blob" />
            <div className="absolute -bottom-24 -left-10 w-72 h-72 bg-teal/20 rounded-full blur-3xl animate-blob [animation-delay:-7s]" />

            {/* steaming cup */}
            <div className="relative -mx-8 sm:-mx-10 -mt-8 sm:-mt-10 mb-7 h-44 sm:h-52 overflow-hidden">
              <Photo id={PHOTOS.itSupport} alt="Support engineers in a server room" className="h-full" imgClassName="hover:scale-105" sizes="(min-width: 1024px) 45vw, 100vw" />
              <div className="absolute inset-0 bg-linear-to-t from-mocha via-mocha/30 to-transparent" />
            </div>

            <div className="absolute top-6 right-6 z-10 text-honey bg-mocha/70 backdrop-blur-sm rounded-2xl px-3 pt-1 pb-2 border border-white/10">
              <div className="flex gap-1.5 justify-center mb-1">
                {[0, 0.6, 1.2].map((d) => (
                  <span key={d} className="w-1 h-4 rounded-full bg-honey/50 animate-steam" style={{ animationDelay: `${d}s` }} />
                ))}
              </div>
              <Coffee className="w-9 h-9" />
            </div>

            <span className="relative text-[11px] font-bold text-honey uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full border border-honey/30 inline-block mb-5">
              TSS & Support
            </span>
            <h3 className="relative font-display text-2xl sm:text-3xl font-semibold mb-4 leading-snug pr-14">
              Is Your Tally Outdated?
            </h3>
            <p className="relative text-sand/75 text-sm leading-relaxed mb-8">
              Renew your TSS through DevBhoomi Consulting to keep TallyPrime up to date with the latest GST changes. Renew before expiry and get one extra month free.
            </p>

            <div className="relative space-y-3.5 mb-9">
              {[
                ["We update TallyPrime to the latest release after renewal", "bg-sage"],
                ["We check that your backups are running", "bg-honey"],
                ["We remind you before every expiry", "bg-teal"],
                ["One local number for any Tally problem during the year", "bg-berry"],
              ].map(([t, dot], i) => (
                <motion.div
                  key={t}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3 text-[13px] text-cream/90 font-semibold"
                >
                  <span className={`w-2 h-2 rounded-full ${dot} shadow-[0_0_10px_currentColor]`} />
                  {t}
                </motion.div>
              ))}
            </div>

            <Link
              to="/tally/tss-renewal"
              className="relative group w-full flex items-center justify-center gap-2 bg-cream text-mocha font-bold py-4 rounded-xl hover:bg-honey transition-colors shadow-lg text-sm"
            >
              Renew Your TSS
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
