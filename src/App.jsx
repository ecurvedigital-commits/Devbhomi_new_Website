import { lazy } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Services from "./pages/Services";
import TallyPrime from "./pages/TallyPrime";
import VtigerCRM from "./pages/VtigerCRM";
import KekaHRMS from "./pages/KekaHRMS";
import Cybersecurity from "./pages/Cybersecurity";
import HospitalSoftware from "./pages/HospitalSoftware";
import HRServices from "./pages/HRServices";
import Industries from "./pages/Industries";
import About from "./pages/About";
import ContactPage from "./pages/ContactPage";

// Pages from the SEO content plan, loaded on demand.
const TssRenewal = lazy(() => import("./pages/tally/TssRenewal"));
const CloudAccess = lazy(() => import("./pages/tally/CloudAccess"));
const TdlCustomisation = lazy(() => import("./pages/tally/TdlCustomisation"));
const CloudBackup = lazy(() => import("./pages/CloudBackup"));
const DpdpGuide = lazy(() => import("./pages/resources/DpdpGuide"));
const Webinars = lazy(() => import("./pages/resources/Webinars"));
const CaseStudyList = lazy(() => import("./pages/resources/CaseStudies").then((m) => ({ default: m.CaseStudyList })));
const CaseStudyDetail = lazy(() => import("./pages/resources/CaseStudies").then((m) => ({ default: m.CaseStudyDetail })));
const AreasWeServe = lazy(() => import("./pages/resources/AreasWeServe"));
const ThankYou = lazy(() => import("./pages/ThankYou"));
const PrivacyPolicy = lazy(() => import("./pages/legal/PrivacyPolicy"));
const Terms = lazy(() => import("./pages/legal/Terms"));
const BlogIndex = lazy(() => import("./pages/blog/BlogIndex"));
const SilverVsGold = lazy(() => import("./pages/blog/SilverVsGold"));
const ExcelPayroll = lazy(() => import("./pages/blog/ExcelPayroll"));

// Old URLs from the previous site, redirected to the new routes.
const LEGACY = {
  "/sevice_new.html": "/services",
  "/services.html": "/services",
  "/Contact.html": "/contact",
  "/contact.html": "/contact",
  "/index.html": "/",
};

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/solutions" element={<Navigate to="/services" replace />} />
          <Route path="/solutions/tallyprime" element={<TallyPrime />} />
          <Route path="/solutions/vtiger-crm" element={<VtigerCRM />} />
          <Route path="/solutions/keka-hrms" element={<KekaHRMS />} />
          <Route path="/solutions/cybersecurity" element={<Cybersecurity />} />
          <Route path="/solutions/hospital-management-software" element={<HospitalSoftware />} />
          <Route path="/solutions/cloud-backup" element={<CloudBackup />} />
          <Route path="/tally" element={<Navigate to="/solutions/tallyprime" replace />} />
          <Route path="/tally/tss-renewal" element={<TssRenewal />} />
          <Route path="/tally/cloud-access" element={<CloudAccess />} />
          <Route path="/tally/tdl-customisation" element={<TdlCustomisation />} />
          <Route path="/hr-services" element={<HRServices />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/dpdp-act-guide" element={<DpdpGuide />} />
          <Route path="/webinars" element={<Webinars />} />
          <Route path="/case-studies" element={<CaseStudyList />} />
          <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
          <Route path="/areas-we-serve" element={<AreasWeServe />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/tallyprime-silver-vs-gold" element={<SilverVsGold />} />
          <Route path="/blog/signs-outgrown-excel-payroll" element={<ExcelPayroll />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/thank-you/demo" element={<ThankYou variant="demo" />} />
          <Route path="/thank-you/webinar" element={<ThankYou variant="webinar" />} />
          <Route path="/thank-you/dpdp-check" element={<ThankYou variant="dpdp-check" />} />
          {Object.entries(LEGACY).map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
