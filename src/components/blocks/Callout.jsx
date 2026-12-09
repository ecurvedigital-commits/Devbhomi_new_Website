import { Info, TriangleAlert, Lightbulb } from "lucide-react";

const KINDS = {
  info: { icon: Info, cls: "bg-caramel/[0.07] border-caramel/25 text-caramel" },
  warn: { icon: TriangleAlert, cls: "bg-[#fff7e8] border-[#f5c46b]/60 text-[#b7791f]" },
  tip: { icon: Lightbulb, cls: "bg-sage/[0.08] border-sage/30 text-sage" },
};

/** Highlighted note inside long-form content. */
const Callout = ({ kind = "info", title, children }) => {
  const k = KINDS[kind];
  return (
    <div className={`not-prose flex gap-4 rounded-2xl border p-5 ${k.cls}`}>
      <k.icon className="w-5 h-5 shrink-0 mt-0.5" />
      <div className="text-[14.5px] leading-relaxed text-roast">
        {title && <p className="font-bold text-mocha mb-1">{title}</p>}
        {children}
      </div>
    </div>
  );
};

export default Callout;
