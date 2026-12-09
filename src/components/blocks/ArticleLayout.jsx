import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ListTree } from "lucide-react";

/**
 * Long-form page body with a sticky "On this page" menu that follows the reader.
 * sections = [{ id, title, body }]; `aside` renders under the menu on desktop.
 */
const ArticleLayout = ({ sections, aside, intro }) => {
  const [active, setActive] = useState(sections[0]?.id);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const menu = (
    <ol className="space-y-1">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            onClick={go(s.id)}
            className={`group flex items-start gap-3 rounded-xl px-3 py-2 text-[13px] leading-snug transition-colors ${
              active === s.id ? "bg-caramel/10 text-mocha font-bold" : "text-bean hover:bg-latte hover:text-mocha"
            }`}
          >
            <span className={`mt-px text-[11px] font-extrabold tabular-nums ${active === s.id ? "text-caramel" : "text-bean/50"}`}>
              {String(i + 1).padStart(2, "0")}
            </span>
            {s.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <section className="relative py-16 lg:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14">
        <aside className="lg:col-span-4 xl:col-span-3">
          {/* Mobile: collapsible menu */}
          <div className="lg:hidden rounded-2xl border border-sand bg-foam">
            <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="w-full flex items-center justify-between px-5 py-4 font-bold text-mocha text-sm">
              <span className="flex items-center gap-2"><ListTree className="w-4 h-4 text-caramel" /> On this page</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
            </button>
            {open && <div className="px-2 pb-3">{menu}</div>}
          </div>
          {/* Desktop: sticky menu */}
          <div className="hidden lg:block sticky top-32 space-y-6">
            <div className="rounded-[22px] border border-sand bg-foam p-4 shadow-[0_14px_40px_rgba(11,37,69,0.06)]">
              <p className="flex items-center gap-2 px-3 pt-1 pb-3 text-[11px] font-extrabold uppercase tracking-[0.14em] text-roast">
                <ListTree className="w-4 h-4 text-caramel" /> On this page
              </p>
              {menu}
            </div>
            {aside}
          </div>
        </aside>

        <div className="lg:col-span-8 xl:col-span-9 min-w-0 max-w-3xl">
          {intro && <div className="prose-dbcpl mb-14">{intro}</div>}
          <div className="space-y-16">
            {sections.map((s) => (
              <motion.article
                key={s.id}
                id={s.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="scroll-mt-32 prose-dbcpl"
              >
                <h2>{s.title}</h2>
                {s.body}
              </motion.article>
            ))}
          </div>
          {aside && <div className="lg:hidden mt-14">{aside}</div>}
        </div>
      </div>
    </section>
  );
};

export default ArticleLayout;
