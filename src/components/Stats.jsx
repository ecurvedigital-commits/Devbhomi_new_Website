// src/components/Stats.jsx
import React from "react";

const statsData = [
  {
    value: "1,500+",
    label: "Businesses Modernized",
    sub: "Across Dev Bhomi & North India",
  },
  {
    value: "12+ Years",
    label: "Industry Experience",
    sub: "Certified Implementation Team",
  },
  { value: "99.99%", label: "Cloud Uptime", sub: "Bank-Grade Encryption" },
  {
    value: "< 30 Mins",
    label: "Support Turnaround",
    sub: "On-Call & Remote Assistance",
  },
];

const Stats = () => {
  return (
    <section className="bg-slate-950 text-white py-14 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-slate-800/80">
          {statsData.map((stat, index) => (
            <div
              key={index}
              className="pt-6 lg:pt-0 lg:px-6 first:px-0 text-center lg:text-left"
            >
              <p className="text-3xl lg:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300 tracking-tight">
                {stat.value}
              </p>
              <p className="text-sm font-bold text-slate-200 mt-1">
                {stat.label}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 🔥 YEH LINE HONA ZAROORI HAI:
export default Stats;
