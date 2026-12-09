import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, Clock, ArrowRight } from "lucide-react";
import useSeo from "../../hooks/useSeo";
import { POSTS, formatDate } from "../../data/blog";
import { articleSchema } from "../../data/schema";
import { TONES } from "../../data/site";
import JsonLd from "../../components/seo/JsonLd";
import Photo from "../../components/ui/Photo";
import SectionBackdrop from "../../components/ui/SectionBackdrop";
import { PHOTOS } from "../../data/images";

/** Layout for a blog post: header, photo, article body, call to action and more articles. */
const BlogPostLayout = ({ slug, cta, children }) => {
  const post = POSTS.find((p) => p.slug === slug);
  useSeo(post.seoTitle, post.description);
  const t = TONES[post.tone];
  const others = POSTS.filter((p) => p.slug !== slug);

  return (
    <>
      <JsonLd data={articleSchema({ headline: post.title, description: post.description, path: `/blog/${slug}`, datePublished: post.date })} />

      <header className="relative pt-40 lg:pt-44 pb-12 bg-cream overflow-hidden">
        <SectionBackdrop id={PHOTOS.officeBright} overlay="light" eager strength={6} />
        <div className="relative max-w-3xl mx-auto px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-bean">
            <Link to="/blog" className="hover:text-caramel">Blog</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className={t.text}>{post.category}</span>
          </nav>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[34px] sm:text-5xl font-semibold tracking-tight leading-[1.12] text-mocha mt-5"
          >
            {post.title}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex flex-wrap items-center gap-3 text-sm text-bean mt-5">
            <span className="font-semibold text-mocha">DevBhoomi Consulting</span>
            <span className="w-1 h-1 rounded-full bg-sand" />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span className="w-1 h-1 rounded-full bg-sand" />
            <span className="inline-flex items-center gap-1"><Clock className="w-4 h-4" /> {post.minutes} min read</span>
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-5xl mx-auto px-6 mt-10"
        >
          <Photo id={post.image} alt={post.imageAlt} eager className="aspect-[16/8] rounded-[28px] shadow-[0_30px_70px_rgba(11,37,69,0.2)] border-4 border-foam" sizes="(min-width: 1024px) 1000px, 100vw" />
        </motion.div>
      </header>

      <article className="relative bg-cream pb-16">
        <div className="max-w-3xl mx-auto px-6 prose-dbcpl">{children}</div>
      </article>

      {cta && (
        <section className="bg-cream pb-16">
          <div className="max-w-3xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-[28px] bg-mocha text-cream p-8 sm:p-10 overflow-hidden"
            >
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-caramel/40 rounded-full blur-3xl animate-blob" />
              <p className="relative font-display text-2xl sm:text-3xl font-semibold leading-tight">{cta.title}</p>
              {cta.text && <p className="relative text-sand/80 mt-3">{cta.text}</p>}
              <div className="relative flex flex-col sm:flex-row gap-3 mt-7">
                {cta.links.map((l, i) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className={`inline-flex items-center justify-center gap-2 font-bold text-sm px-6 py-3.5 rounded-xl transition ${
                      i === 0 ? "bg-cream text-mocha hover:bg-white" : "border border-white/25 text-cream hover:bg-white/10"
                    }`}
                  >
                    {l.label} <ArrowRight className="w-4 h-4" />
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="bg-latte/50 py-16">
          <div className="max-w-3xl mx-auto px-6">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-roast">More articles</p>
            {others.map((o) => (
              <Link key={o.slug} to={`/blog/${o.slug}`} className="group mt-4 flex items-center gap-5 p-4 rounded-2xl bg-foam border border-sand hover:shadow-lg transition">
                <Photo id={o.image} alt={o.imageAlt} className="w-24 h-20 shrink-0 rounded-xl" sizes="120px" />
                <span className="min-w-0">
                  <span className="block text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-caramel">{o.category}</span>
                  <span className="block font-display font-semibold text-mocha group-hover:text-caramel transition-colors">{o.title}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
};

export default BlogPostLayout;
