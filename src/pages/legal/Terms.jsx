import useSeo from "../../hooks/useSeo";
import { CONTACT } from "../../data/site";
import LegalPage from "./LegalPage";

// VERIFY: draft for legal review before publishing.
const SECTIONS = [
  { id: "about", title: "1. About these terms", body: <p>By using this website you agree to these terms.</p> },
  {
    id: "information",
    title: "2. Information only",
    body: (
      <p>
        Website content is general information and not professional, legal or tax advice. Prices and product features belong to the respective product companies
        and may change. Final prices and scope are as per our written quotation.
      </p>
    ),
  },
  {
    id: "trademarks",
    title: "3. Trademarks",
    body: (
      <p>
        Tally, TallyPrime, Keka, Vtiger, Matisoft and other product names and logos belong to their owners. DBCPL uses them as an authorised partner.
      </p>
    ),
  },
  {
    id: "enquiries",
    title: "4. Enquiries and quotes",
    body: <p>Submitting a form does not create a contract. Services are governed by the quotation or agreement signed with DBCPL.</p>,
  },
  { id: "links", title: "5. Links", body: <p>We are not responsible for the content of external websites we link to.</p> },
  { id: "liability", title: "6. Liability", body: <p>DBCPL is not liable for any loss arising from use of this website&apos;s information.</p> },
  { id: "law", title: "7. Governing law", body: <p>These terms are governed by Indian law, with courts at Dehradun having jurisdiction.</p> },
  {
    id: "contact",
    title: "8. Contact",
    body: (
      <p>
        Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or call <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>.
      </p>
    ),
  },
];

const Terms = () => {
  useSeo("Terms of Use | DevBhoomi Consulting", "The terms that apply when you use the DevBhoomi Consulting Pvt Ltd website.");
  return <LegalPage eyebrow="Legal" title="Terms of Use" sections={SECTIONS} />;
};

export default Terms;
