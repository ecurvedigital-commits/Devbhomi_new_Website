import { SITE_URL, COMPANY, CONTACT, ADDRESS, OPENING_HOURS } from "./site";


/** Reference to the business, for use inside other schema objects. */
export const ORG = { "@type": "LocalBusiness", name: COMPANY, url: SITE_URL, telephone: CONTACT.phone };

const address = Object.fromEntries(Object.entries({ "@type": "PostalAddress", ...ADDRESS }).filter(([, v]) => v));

/** Full LocalBusiness schema; `extra` adds fields such as areaServed. */
export const localBusiness = (extra = {}) => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: COMPANY,
  alternateName: ["DBCPL", "DevBhoomi Consulting"],
  url: SITE_URL,
  foundingDate: "2010", // "Since 2010" is from the client's SEO content document.
  telephone: CONTACT.phone,
  email: CONTACT.email,
  address,
  // Opening hours are added only once OPENING_HOURS is confirmed in site.js.
  ...(OPENING_HOURS && {
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: OPENING_HOURS.days, opens: OPENING_HOURS.opens, closes: OPENING_HOURS.closes },
    ],
  }),
  ...extra,
});

/** FAQPage schema from [{ q, a }] where `a` is a string. */
export const faqSchema = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs
    .filter((f) => typeof f.a === "string")
    .map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

/** Service schema for a service page. */
export const serviceSchema = ({ name, description, path, serviceType }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  description,
  serviceType: serviceType || name,
  url: `${SITE_URL}${path}`,
  provider: { "@id": `${SITE_URL}/#business`, ...ORG },
  areaServed: { "@type": "State", name: "Uttarakhand" },
});

/** Article schema for guides, blog posts and case studies. */
export const articleSchema = ({ headline, description, path, datePublished }) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline,
  description,
  url: `${SITE_URL}${path}`,
  ...(datePublished ? { datePublished, dateModified: datePublished } : {}),
  author: { "@type": "Organization", name: COMPANY, url: SITE_URL },
  publisher: { "@type": "Organization", name: COMPANY, url: SITE_URL },
});
