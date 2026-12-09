import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE_URL } from "../data/site";

const upsert = (selector, create, attrs) => {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement(create);
    document.head.appendChild(tag);
  }
  Object.entries(attrs).forEach(([k, v]) => tag.setAttribute(k, v));
  return tag;
};

const setMeta = (key, content, attr = "name") => {
  if (content) upsert(`meta[${attr}="${key}"]`, "meta", { [attr]: key, content });
};

/**
 * Sets the page <title>, meta description, canonical link, robots and
 * Open Graph tags for each route. Pass { noindex: true } to keep a page out of search.
 */
const useSeo = (title, description, { noindex = false } = {}) => {
  const { pathname } = useLocation();
  useEffect(() => {
    const url = `${SITE_URL}${pathname === "/" ? "/" : pathname.replace(/\/$/, "")}`;
    if (title) document.title = title;
    setMeta("description", description);
    setMeta("robots", noindex ? "noindex, follow" : "index, follow");
    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:url", url, "property");
    setMeta("og:type", "website", "property");
    upsert('link[rel="canonical"]', "link", { rel: "canonical", href: url });
  }, [title, description, noindex, pathname]);
};

export default useSeo;
