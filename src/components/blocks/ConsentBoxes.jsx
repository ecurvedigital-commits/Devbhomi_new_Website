import { Link } from "react-router-dom";

const Box = ({ name, required, children }) => (
  <label className="flex items-start gap-3 text-[12.5px] text-bean leading-relaxed cursor-pointer">
    <input
      type="checkbox"
      name={name}
      required={required}
      className="mt-0.5 w-4.5 h-4.5 shrink-0 rounded accent-caramel cursor-pointer"
    />
    <span>{children}</span>
  </label>
);

// VERIFY (legal review): this consent wording is not in the content plan or SEO document. It was drafted to
// meet DPDP Act notice-and-consent principles and must be approved by the client and a legal adviser before launch.
/** The two consent tick boxes shown on every form. The first is required. */
const ConsentBoxes = ({ id = "cf" }) => (
  <fieldset className="space-y-2.5" aria-describedby={`${id}-consent-note`}>
    <legend className="sr-only">Consent</legend>
    <Box name="consent_contact" required>
      I agree that DevBhoomi Consulting may contact me by phone, WhatsApp or email about this enquiry, and I accept the{" "}
      <Link to="/privacy-policy" className="font-semibold text-caramel underline underline-offset-2">Privacy Policy</Link>.
    </Box>
    <Box name="consent_updates">I would like to receive updates, event invitations and offers on WhatsApp and email. (Optional)</Box>
    <p id={`${id}-consent-note`} className="text-[11px] text-bean/70 pl-7">You can withdraw consent at any time by replying STOP on WhatsApp or writing to us.</p>
  </fieldset>
);

export default ConsentBoxes;
