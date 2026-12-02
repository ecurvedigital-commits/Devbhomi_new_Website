import React, { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

const DemoSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="demo" className="py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-xl bg-gradient-to-b from-white to-slate-50/50">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold text-blue-600 tracking-wider uppercase bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
              Get Started in Minutes
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-4 tracking-tight">
              Schedule Free 1-on-1 Consultation
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Hamare expert ERP consultants se baat karein aur apne business ke
              liye best software package chunein.
            </p>
          </div>

          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
              <h3 className="text-xl font-bold text-slate-900">
                Thank you! Request Received
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Dev Bhomi team aapko jaldi hi contact karegi.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Aapka Naam
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Rahul Rawat"
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Mobile Number
                </label>
                <input
                  required
                  type="tel"
                  placeholder="e.g. +91 98765 43210"
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Business / Company Name
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Devbhoomi Trading Co."
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Looking For
                </label>
                <select className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white text-sm text-slate-700 font-medium">
                  <option>TallyPrime Silver (Single User)</option>
                  <option>TallyPrime Gold (Multi User)</option>
                  <option>Tally on Cloud (Remote Access)</option>
                  <option>Tally AMC & Support Renewal</option>
                  <option>Custom ERP / TDL Development</option>
                </select>
              </div>

              <div className="sm:col-span-2 mt-3">
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-xl shadow-blue-500/25 transition-all text-sm tracking-wide uppercase flex items-center justify-center gap-2"
                >
                  <span>Submit Demo Request</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default DemoSection;
