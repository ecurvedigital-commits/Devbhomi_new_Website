import React from "react";
import { Award, Headphones, ShieldAlert, RefreshCw } from "lucide-react";

const WhyChooseUs = () => {
  return (
    <section
      id="why-us"
      className="py-24 bg-slate-50/70 border-y border-slate-200/60"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs font-bold text-emerald-600 tracking-wider uppercase bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-100">
              Dev Bhomi Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 leading-tight">
              Software sirf tool hai, hamara support aapka superpower hai.
            </h2>
            <p className="text-slate-600 mt-4 leading-relaxed">
              Software lene ke baad aksar business owners support ke liye
              pareshan hote hain. Dev Bhomi ERP ke sath aapko milti hai ek
              dedicated account manager ki team jo aapki accounting ko kabhi
              rukne nahi deti.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex gap-4 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-base">
                    Authorized Tally Experts
                  </h4>
                  <p className="text-slate-500 text-xs mt-1">
                    Sabhi engineers certified hain aur complex GST audit
                    guidelines samajhte hain.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  <Headphones className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-base">
                    Quick Remote Support
                  </h4>
                  <p className="text-slate-500 text-xs mt-1">
                    Phone aur AnyDesk ke zariye instant trouble-shooting bina
                    kisi delay ke.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
                  <RefreshCw className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-base">
                    Hassle-Free Migration
                  </h4>
                  <p className="text-slate-500 text-xs mt-1">
                    Purane accounting softwares (Busy, Marg, Excel) se 100% data
                    safely migrate.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Banner Card */}
          <div className="relative">
            <div className="p-8 sm:p-10 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 rounded-3xl text-white shadow-2xl relative overflow-hidden border border-slate-800">
              <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>

              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest bg-blue-950/80 px-3 py-1 rounded-full border border-blue-800 inline-block mb-4">
                AMC & Maintenance
              </span>

              <h3 className="text-2xl sm:text-3xl font-extrabold mb-4 leading-snug">
                Kya aapka Tally software slow ya outdated hai?
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed mb-8">
                Dev Bhomi Annual Maintenance Contract (AMC) ke sath apne
                accounting systems ko fast, secure aur always GST compliant
                rakhein.
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 text-xs text-slate-200 font-semibold">
                  <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                  Unlimited Free Phone & Remote Support
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-200 font-semibold">
                  <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                  Yearly Tally Software Services (TSS) Renewal
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-200 font-semibold">
                  <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                  Periodic Auto Backup Configurations
                </div>
              </div>

              <a
                href="#demo"
                className="w-full text-center block bg-white text-slate-950 font-bold py-4 rounded-xl hover:bg-slate-100 transition shadow-lg text-sm"
              >
                Inquire For AMC Renewal
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
