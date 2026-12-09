export const inputCls =
  "w-full px-4 py-3.5 rounded-xl border border-sand bg-foam text-sm text-mocha placeholder:text-bean/50 focus:outline-none focus:border-caramel focus:ring-4 focus:ring-caramel/15 transition";
export const labelCls = "block text-[11px] font-bold text-roast uppercase tracking-wider mb-2";

/** Text lines for the two consent tick boxes, included in every enquiry email. */
export const consentLines = (d) => [
  `Consent to be contacted: ${d.consent_contact ? "Yes" : "No"}`,
  `Updates on WhatsApp/email: ${d.consent_updates ? "Yes" : "No"}`,
];
