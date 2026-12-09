import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Target, Wrench, TrendingUp, Quote, Trophy, ArrowRight, Building2 } from "lucide-react";
import useSeo from "../../hooks/useSeo";
import { PHOTOS } from "../../data/images";
import { articleSchema } from "../../data/schema";
import { CASE_STUDIES } from "../../data/caseStudies";
import JsonLd from "../../components/seo/JsonLd";
import PageHero from "../../components/blocks/PageHero";
import CTABand from "../../components/blocks/CTABand";
import SectionHeading from "../../components/ui/SectionHeading";
import Reveal from "../../components/ui/Reveal";

const TITLE = "Client Success Stories | DevBhoomi Consulting";
const DESC = "How businesses in Uttarakhand improved accounts, HR, sales and security with DBCPL. Real results from Tally, Keka, Vtiger and Matisoft projects.";

const PARTS = [
  { icon: Building2, title: "The Client", copy: "Industry, size and location. Named only with written permission." },
  { icon: Target, title: "The Challenge", copy: "The problem the business faced, in two or three sentences." },
  { icon: Wrench, title: "What We Did", copy: "Products, setup, customisation and training." },
  { icon: TrendingUp, title: "The Results", copy: "Measurable results that the client has agreed to share." },
];

const CTA = () => <CTABand title="Facing the same problem?" text="Tell us what is slowing your business down." button="Talk to Us" />;

export const CaseStudyList = () => {
  useSeo(TITLE, DESC);
  return (
    <>
      <PageHero
        bg={PHOTOS.glassTowers}
        lottie="analytics"
        tone="honey"
        eyebrow="Case Studies"
        title="Client"
        highlight="Success Stories"
        subtitle="How businesses in Uttarakhand improved accounts, HR, sales and security with DBCPL. Every story is published with the client's approval."
        cta="Talk to Us"
        image={{ id: PHOTOS.highFive, alt: "Team celebrating a successful project" }}
      />
      <section className="relative py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          {CASE_STUDIES.length ? (
            <div className="grid md:grid-cols-2 gap-6">
              {CASE_STUDIES.map((c, i) => (
                <motion.div key={c.slug} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                  <Link to={`/case-studies/${c.slug}`} className="group block h-full rounded-[26px] bg-foam border border-sand p-8 hover:shadow-xl hover:-translate-y-1 transition-all">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-caramel">{c.product}</span>
                    <h2 className="font-display text-2xl font-semibold text-mocha mt-2">{c.title}</h2>
                    <p className="text-sm text-bean mt-3">{c.challenge}</p>
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-caramel mt-5">Read the story <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <>
              <SectionHeading tone="honey" badge="Coming Soon" title="Our First Stories Are" highlight="Being Prepared." subtitle="We publish case studies only with real, client-approved details. Each story will cover:" />
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {PARTS.map((p, i) => (
                  <motion.div
                    key={p.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                    className="relative rounded-[24px] bg-foam border border-sand p-7"
                  >
                    <span className="absolute top-6 right-6 font-display text-3xl font-semibold text-sand">{String(i + 1).padStart(2, "0")}</span>
                    <span className="w-12 h-12 rounded-2xl bg-honey/20 text-[#0a6fb8] flex items-center justify-center"><p.icon className="w-6 h-6" /></span>
                    <h2 className="font-display text-lg font-semibold text-mocha mt-5">{p.title}</h2>
                    <p className="text-sm text-bean mt-2 leading-relaxed">{p.copy}</p>
                  </motion.div>
                ))}
              </div>
              <Reveal>
                <p className="flex items-center justify-center gap-2 text-sm text-bean mt-10">
                  <Trophy className="w-4 h-4 text-caramel" /> Stories for TallyPrime, Keka HRMS, Vtiger CRM and Cybersecurity projects will be published here.
                </p>
              </Reveal>
            </>
          )}
        </div>
      </section>
      <CTA />
    </>
  );
};

export const CaseStudyDetail = () => {
  const { slug } = useParams();
  const c = CASE_STUDIES.find((x) => x.slug === slug);
  useSeo(c ? `${c.title} | DevBhoomi Consulting` : TITLE, c ? c.challenge : DESC);
  if (!c) return <Navigate to="/case-studies" replace />;

  const client = [c.client.name, c.client.industry, c.client.size, c.client.location].filter(Boolean).join(" · ");
  return (
    <>
      <JsonLd data={articleSchema({ headline: c.title, description: c.challenge, path: `/case-studies/${c.slug}`, datePublished: c.datePublished })} />
      <PageHero bg={PHOTOS.glassTowers} tone="honey" eyebrow={`Case Study · ${c.product}`} title={c.title} subtitle={client} />
      <section className="py-20 bg-cream">
        <div className="max-w-3xl mx-auto px-6 prose-dbcpl">
          <h2>The challenge</h2>
          <p>{c.challenge}</p>
          <h2>What we did</h2>
          <ul>{c.whatWeDid.map((w) => <li key={w}>{w}</li>)}</ul>
          <h2>Results</h2>
          <ul>{c.results.map((r) => <li key={r}>{r}</li>)}</ul>
          {c.quote?.text && (
            <blockquote className="mt-10 rounded-[24px] bg-mocha text-cream p-8">
              <Quote className="w-8 h-8 text-honey" />
              <p className="font-display text-xl mt-3">{c.quote.text}</p>
              <p className="text-sm text-sand/70 mt-3">{c.quote.name}, {c.quote.title}</p>
            </blockquote>
          )}
        </div>
      </section>
      <CTA />
    </>
  );
};
