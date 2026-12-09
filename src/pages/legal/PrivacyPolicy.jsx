import useSeo from "../../hooks/useSeo";
import { CONTACT, COMPANY, GRIEVANCE, PRIVACY_EMAIL } from "../../data/site";
import LegalPage from "./LegalPage";

// VERIFY: draft for review by DBCPL's legal adviser before publishing. Not legal advice.
// VERIFY: fill GRIEVANCE (name, designation, email) and the full address in src/data/site.js.
// VERIFY: set the "Last updated" date (e.g. "15 January 2027") once the policy is approved; hidden while null.
const UPDATED = null;

const SECTIONS = [
  {
    id: "data-we-collect",
    title: "1. Data we collect",
    body: (
      <ul>
        <li>
          Details you give us in forms, WhatsApp or calls: name, company, phone, email, city, job title, number of employees or computers, and your message.
        </li>
        <li>
          Technical data: IP address, browser, pages visited and how you reached the site (including ad campaign details), through cookies and analytics tools.
        </li>
      </ul>
    ),
  },
  {
    id: "why",
    title: "2. Why we use it",
    body: (
      <ul>
        <li>To respond to your enquiry, book demos and consultations, and register you for webinars.</li>
        <li>To send you updates on WhatsApp or email, only if you have agreed to receive them.</li>
        <li>To improve our website and measure our advertising.</li>
      </ul>
    ),
  },
  {
    id: "consent",
    title: "3. Consent and withdrawal",
    body: (
      <p>
        We process your data based on the consent you give when submitting a form. You can withdraw consent at any time by replying STOP on WhatsApp, using the
        unsubscribe link in emails, or writing to <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>. Withdrawal does not affect processing done before it.
      </p>
    ),
  },
  {
    id: "sharing",
    title: "4. Sharing",
    body: (
      <p>
        We share data only with service providers who help us run our business, such as our CRM, WhatsApp messaging provider, email service and analytics and
        advertising platforms, and with product partners (for example Keka or Tally) when you ask for their product, a demo or a quote. We do not sell your data.
      </p>
    ),
  },
  {
    id: "retention",
    title: "5. Retention",
    body: (
      <p>
        We keep enquiry data for as long as needed to serve you, and delete it when it is no longer needed for that purpose or when you ask us to, unless the law
        requires us to keep it.
      </p>
    ),
  },
  {
    id: "security",
    title: "6. Security",
    body: <p>We use reasonable security safeguards, including access control, encryption where appropriate and regular backups, to protect your data.</p>,
  },
  {
    id: "rights",
    title: "7. Your rights",
    body: <p>You can ask to access, correct or erase your personal data, and to withdraw consent, by contacting our grievance officer.</p>,
  },
  {
    id: "grievance",
    title: "8. Grievance officer",
    body: (
      <p>
        {[GRIEVANCE.name, GRIEVANCE.designation || "Grievance Officer"].filter(Boolean).join(", ")}, {COMPANY}, {CONTACT.address}. Email:{" "}
        <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>. Phone:{" "}
        <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>. If you are not satisfied with our response, you may approach the Data Protection Board of India.
      </p>
    ),
  },
  { id: "cookies", title: "9. Cookies", body: <p>We use cookies for analytics and advertising. You can control cookies in your browser settings.</p> },
  { id: "changes", title: "10. Changes", body: <p>We may update this policy. The latest version will always be on this page.</p> },
];

const PrivacyPolicy = () => {
  useSeo(
    "Privacy Policy | DevBhoomi Consulting",
    "How DevBhoomi Consulting Pvt Ltd collects, uses and protects personal data submitted through this website, and your rights under Indian law."
  );
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      updated={UPDATED}
      intro={
        <p>
          {COMPANY} (&ldquo;DBCPL&rdquo;, &ldquo;we&rdquo;) respects your privacy. This policy explains what personal data we collect through this website, why,
          and your rights.
        </p>
      }
      sections={SECTIONS}
    />
  );
};

export default PrivacyPolicy;
