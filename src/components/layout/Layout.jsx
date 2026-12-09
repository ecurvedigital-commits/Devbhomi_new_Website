import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollProgress from "../ui/ScrollProgress";
import FloatingWhatsApp from "../ui/FloatingWhatsApp";

/** Scroll to top on route change, or to the #hash target if there is one. */
const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

/** Each page fades and rises in when the route changes. */
const PageTransition = () => {
  const { pathname } = useLocation();
  return (
    <motion.div key={pathname} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
      {/* New pages load on demand; keep the page height while they arrive. */}
      <Suspense fallback={<div className="min-h-screen bg-cream" />}>
        <Outlet />
      </Suspense>
    </motion.div>
  );
};

const Layout = () => (
  <div className="min-h-screen bg-cream text-mocha font-sans selection:bg-caramel selection:text-white overflow-x-clip">
    <ScrollManager />
    <ScrollProgress />
    <Navbar />
    <main>
      <PageTransition />
    </main>
    <Footer />
    <FloatingWhatsApp />
  </div>
);

export default Layout;
