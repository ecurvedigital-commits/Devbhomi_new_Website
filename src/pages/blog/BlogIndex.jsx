import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Clock, PenLine } from "lucide-react";
import useSeo from "../../hooks/useSeo";
import { PHOTOS } from "../../data/images";
import { POSTS, UPCOMING_POSTS, formatDate } from "../../data/blog";
import { TONES } from "../../data/site";
import PageHero from "../../components/blocks/PageHero";
import SectionHeading from "../../components/ui/SectionHeading";
import Photo from "../../components/ui/Photo";

const BlogIndex = () => {
  useSeo(
    "Blog | Tally, HR, CRM & Cybersecurity Insights | DBCPL",
    "Practical articles on TallyPrime, payroll, CRM, cybersecurity and the DPDP Act for business owners and teams in Uttarakhand."
  );
  return (
    <>
      <PageHero
        bg={PHOTOS.officeBright}
        eyebrow="Blog"
        title="Practical Insights for"
        highlight="Growing Businesses"
        subtitle="Clear, practical articles on TallyPrime, payroll, CRM, cybersecurity and data protection, written by the team that implements them."
      />
      <section className="relative pb-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-7">
          {POSTS.map((p, i) => {
            const t = TONES[p.tone];
            return (
              <motion.article
                key={p.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link to={`/blog/${p.slug}`} className="group block h-full rounded-[28px] overflow-hidden bg-foam border border-sand hover:shadow-[0_30px_60px_rgba(11,37,69,0.14)] hover:-translate-y-1.5 transition-all duration-500">
                  <div className="relative">
                    <Photo id={p.image} alt={p.imageAlt} className="aspect-[16/9]" imgClassName="group-hover:scale-110" sizes="(min-width: 768px) 50vw, 100vw" />
                    <div className="absolute inset-0 bg-linear-to-t from-mocha/60 to-transparent" />
                    <span className={`absolute top-5 left-5 text-[10.5px] font-extrabold uppercase tracking-[0.14em] px-3 py-1.5 rounded-full border bg-foam/95 ${t.text}`}>
                      {p.category}
                    </span>
                  </div>
                  <div className="p-7 sm:p-8">
                    <p className="flex items-center gap-3 text-xs text-bean">
                      <time dateTime={p.date}>{formatDate(p.date)}</time>
                      <span className="w-1 h-1 rounded-full bg-sand" />
                      <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {p.minutes} min read</span>
                    </p>
                    <h2 className="font-display text-2xl font-semibold text-mocha mt-3 leading-snug group-hover:text-caramel transition-colors">{p.title}</h2>
                    <p className="text-bean text-sm mt-3 leading-relaxed">{p.excerpt}</p>
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-caramel mt-6">
                      Read article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="relative py-24 bg-latte/50">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeading badge="Coming Soon" title="Articles" highlight="in Progress." subtitle="New articles are published every week or two." />
          <ul className="grid sm:grid-cols-2 gap-3">
            {UPCOMING_POSTS.map((u, i) => (
              <motion.li
                key={u.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 4) * 0.06 }}
                className="flex items-start gap-4 p-5 rounded-2xl bg-foam border border-sand"
              >
                <span className="w-10 h-10 shrink-0 rounded-xl bg-caramel/10 text-caramel flex items-center justify-center"><PenLine className="w-4.5 h-4.5" /></span>
                <span>
                  <span className="block text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-bean/70">{u.category}</span>
                  <span className="block font-semibold text-mocha leading-snug mt-0.5">{u.title}</span>
                  <Link to={u.link} className="inline-block text-xs font-bold text-caramel mt-2 hover:underline">Related page →</Link>
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default BlogIndex;
