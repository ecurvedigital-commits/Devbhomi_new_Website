import { motion } from "framer-motion";

/**
 * Animated comparison table.
 * columns = ["", "Silver", "Gold"]; rows = [["Users", "1", "Unlimited"], ...]
 * `highlight` = index of a column to tint (e.g. the recommended option).
 * `rowHeader` styles the first cell of each row as a label.
 */
const DataTable = ({ columns, rows, caption, highlight = -1, rowHeader = true, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    className={`not-prose rounded-[22px] border border-sand bg-foam shadow-[0_18px_50px_rgba(11,37,69,0.08)] overflow-hidden ${className}`}
  >
    <div className="overflow-x-auto">
      <table className={`w-full text-left text-sm ${columns.length > 3 ? "min-w-[560px]" : ""}`}>
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="bg-mocha text-cream">
            {columns.map((c, i) => (
              <th
                key={c || i}
                scope="col"
                className={`px-3.5 sm:px-5 py-4 text-[11px] font-extrabold uppercase tracking-[0.12em] ${i === highlight ? "bg-caramel" : ""}`}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <motion.tr
              key={ri}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + ri * 0.07 }}
              className="border-t border-sand/80 hover:bg-latte/50 transition-colors"
            >
              {r.map((cell, ci) => {
                const Cell = rowHeader && ci === 0 ? "th" : "td";
                return (
                  <Cell
                    key={ci}
                    {...(Cell === "th" ? { scope: "row" } : {})}
                    className={`px-3.5 sm:px-5 py-4 align-top leading-relaxed ${
                      Cell === "th" ? "font-bold text-mocha" : "text-bean"
                    } ${ci === highlight ? "bg-caramel/[0.06] text-mocha font-semibold" : ""}`}
                  >
                    {cell}
                  </Cell>
                );
              })}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  </motion.div>
);

export default DataTable;
