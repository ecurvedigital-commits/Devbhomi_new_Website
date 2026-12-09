import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { SITEMAP_ROUTES } from "./src/data/sitemapRoutes.js";

/**
 * Writes robots.txt and sitemap.xml into the build.
 * The official domain is not in the content plan, so the sitemap is written only when
 * VITE_SITE_URL is set (e.g. in .env.production: VITE_SITE_URL=https://www.example.com).
 */
const seoFiles = (siteUrl) => ({
  name: "dbcpl-seo-files",
  apply: "build",
  generateBundle() {
    const base = (siteUrl || "").replace(/\/$/, "");
    const robots = ["User-agent: *", "Allow: /", "Disallow: /thank-you", ...(base ? ["", `Sitemap: ${base}/sitemap.xml`] : [])].join("\n");
    this.emitFile({ type: "asset", fileName: "robots.txt", source: robots + "\n" });
    if (!base) {
      this.warn("VITE_SITE_URL is not set: sitemap.xml was not generated. VERIFY the official domain and set it in .env.production.");
      return;
    }
    const today = new Date().toISOString().slice(0, 10);
    const urls = SITEMAP_ROUTES.map((p) => `  <url><loc>${base}${p}</loc><lastmod>${today}</lastmod></url>`).join("\n");
    this.emitFile({
      type: "asset",
      fileName: "sitemap.xml",
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    });
  },
});

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  return {
    plugins: [react(), tailwindcss(), seoFiles(env.VITE_SITE_URL)],
  };
});
