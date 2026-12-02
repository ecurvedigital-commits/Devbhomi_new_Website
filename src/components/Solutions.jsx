import React from "react";
import { motion } from "framer-motion";
import {
  FileCheck2,
  Cloud,
  Cpu,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

const solutions = [
  {
    id: 1,
    tag: "Most Popular",
    title: "TallyPrime Silver & Gold",
    desc: "Complete accounting, GST returns, e-invoicing, e-way bills, stock management aur automated bank reconciliation.",
    icon: <FileCheck2 className="w-8 h-8 text-blue-600" />,
    features: [
      "Single User & Multi-User Licenses",
      "One-Click E-Way Bill & E-Invoice",
      "Full GST & TDS Audit Trail",
    ],
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    hoverBorder: "hover:border-blue-500",
  },
  {
    id: 2,
    tag: "High Growth",
    title: "Dev Bhomi Cloud Tally",
    desc: "Apna Tally secure cloud server par chalayein. Office, ghar ya travel ke waqt kisi bhi laptop ya mobile se login karein.",
    icon: <Cloud className="w-8 h-8 text-emerald-600" />,
    features: [
      "Zero Local Server Maintenance",
      "Automatic Daily Cloud Backups",
      "Ransomware & Virus Protection",
    ],
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    hoverBorder: "hover:border-emerald-500",
  },
  {
    id: 3,
    tag: "Enterprise Tailored",
    title: "Custom ERP & TDL Modules",
    desc: "Aapke business ke unique workflow ke hisaab se customized software reporting, approval hierarchy aur third-party API integration.",
    icon: <Cpu className="w-8 h-8 text-indigo-600" />,
    features: [
      "Customized Invoice & Barcodes",
      "WhatsApp Automated Alerts",
      "Multi-Branch Consolidated MIS",
    ],
    badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
    hoverBorder: "hover:border-indigo-500",
  },
];

const Solutions = () => {
  return (
    <section id="solutions" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-extrabold text-blue-600 tracking-wider uppercase bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
            Enterprise Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 tracking-tight">
            Designed for Modern Businesses in Dev Bhomi
          </h2>
          <p className="text-slate-600 mt-3 text-base">
            Licensing se lekar implementation aur daily maintenance tak — hum
            provide karte hain end-to-end software solutions.
          </p>
        </div>

        {/* Product Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {solutions.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
              className={`bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-300 ${item.hoverBorder} flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center shadow-inner">
                    {item.icon}
                  </div>
                  <span
                    className={`text-[11px] font-extrabold uppercase tracking-wide px-3 py-1 rounded-full border ${item.badgeColor}`}
                  >
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-slate-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {item.desc}
                </p>

                <div className="space-y-3 border-t border-slate-100 pt-6">
                  {item.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 text-xs font-semibold text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <a
                  href="#demo"
                  className="w-full py-3.5 rounded-xl bg-slate-50 hover:bg-blue-600 hover:text-white text-slate-800 text-sm font-bold border border-slate-200 hover:border-transparent transition flex items-center justify-center gap-2 group"
                >
                  <span>Request Quotation</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
