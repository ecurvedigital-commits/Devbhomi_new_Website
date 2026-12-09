import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarCheck2, Gift, CalendarX2 } from "lucide-react";
import { inputCls, labelCls } from "../blocks/formStyles";

const iso = (d) => d.toISOString().slice(0, 10);
const parse = (s) => (s ? new Date(`${s}T00:00:00Z`) : null);
const fmt = (d) => d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Adds months, keeping month-end dates at month end (31 Jan + 1 month = 28/29 Feb). */
const addMonths = (d, n) => {
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth() + n;
  const lastDay = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const isMonthEnd = d.getUTCDate() === new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, isMonthEnd ? lastDay : Math.min(d.getUTCDate(), lastDay)));
};

/** Applies the early-renewal rule from Tally: renew before expiry and get one extra month. */
const RenewalCalculator = () => {
  const today = new Date();
  const [expiry, setExpiry] = useState(iso(addMonths(new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())), 1)));
  const [renew, setRenew] = useState(iso(new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()))));

  const e = parse(expiry);
  const r = parse(renew);
  const valid = e && r && !isNaN(e) && !isNaN(r);
  const early = valid && r <= e;
  const end = valid ? (early ? addMonths(e, 13) : addMonths(r, 12)) : null;

  return (
    <div className="rounded-[26px] bg-mocha text-cream p-6 sm:p-8 relative overflow-hidden shadow-[0_30px_70px_rgba(11,37,69,0.25)]">
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-caramel/40 rounded-full blur-3xl animate-blob" />
      <div className="relative">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-honey">Renewal date calculator</p>
        <p className="font-display text-xl sm:text-2xl font-semibold mt-1">See when your new TSS will run until.</p>
        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          <div>
            <label htmlFor="tss-expiry" className={`${labelCls} text-sand/70!`}>Current TSS expiry date</label>
            <input id="tss-expiry" type="date" value={expiry} onChange={(ev) => setExpiry(ev.target.value)} className={inputCls} />
          </div>
          <div>
            <label htmlFor="tss-renew" className={`${labelCls} text-sand/70!`}>Date you renew</label>
            <input id="tss-renew" type="date" value={renew} onChange={(ev) => setRenew(ev.target.value)} className={inputCls} />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {valid && (
            <motion.div
              key={`${early}-${iso(end)}`}
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className={`mt-6 rounded-2xl p-5 border ${early ? "bg-sage/15 border-sage/40" : "bg-white/[0.05] border-white/15"}`}
              aria-live="polite"
            >
              <div className="flex items-start gap-4">
                <span className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center ${early ? "bg-sage text-white" : "bg-white/10 text-sand"}`}>
                  {early ? <Gift className="w-5 h-5" /> : <CalendarX2 className="w-5 h-5" />}
                </span>
                <div>
                  <p className="text-sm font-bold">{early ? "Early renewal: 1 extra month included" : "Renewed after expiry: no extra month"}</p>
                  <p className="text-sand/80 text-sm mt-1">
                    Your new TSS would run until <span className="font-display text-lg font-semibold text-white">{fmt(end)}</span>
                  </p>
                  <p className="text-sand/60 text-xs mt-2">
                    {early
                      ? "One year from your current expiry date, plus one month free."
                      : "One year from the renewal date. Renew before expiry next time to receive the free month."}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <p className="flex items-center gap-2 text-[11px] text-sand/55 mt-4">
          <CalendarCheck2 className="w-3.5 h-3.5" /> An estimate based on Tally&apos;s early-renewal rule. The exact dates are confirmed on activation.
        </p>
      </div>
    </div>
  );
};

export default RenewalCalculator;
