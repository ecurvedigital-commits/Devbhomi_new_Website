import React from "react";
import { Database, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-500/20">
                <Database className="w-5 h-5" />
              </div>
              <span className="text-lg font-extrabold text-white tracking-tight">
                DEV BHOMI ERP
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Dev Bhomi's trusted provider for official Tally licenses, cloud
              migration, ERP implementation, and AMC services.
            </p>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold mb-4">Solutions</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#solutions" className="hover:text-white transition">
                  TallyPrime Single User
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-white transition">
                  TallyPrime Gold Multi-User
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-white transition">
                  Cloud Tally Remote Host
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-white transition">
                  E-Invoicing & GST Module
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold mb-4">
              Support & Services
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#why-us" className="hover:text-white transition">
                  Annual Maintenance (AMC)
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition">
                  Data Migration Service
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition">
                  TDL Customization
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition">
                  Accounting Staff Training
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold mb-4">
              Contact Dev Bhomi
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                <span>Dev Bhomi Infotech Hub, Uttarakhand, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <span>contact@devbhomierp.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            © {new Date().getFullYear()} Dev Bhomi ERP Solutions. All rights
            reserved.
          </p>
          <p>
            Tally & TallyPrime are registered trademarks of Tally Solutions Pvt.
            Ltd.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
