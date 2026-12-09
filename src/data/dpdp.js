// Shared DPDP content: used on the DPDP Act Guide and the Cybersecurity page.
// VERIFY: check the timeline before publishing; the government has discussed shortening it for some large companies.
export const DPDP_TIMELINE = [
  { date: "13 November 2025", what: "Rules notified; Data Protection Board set up" },
  { date: "13 November 2026", what: "Consent Manager rules apply" },
  { date: "13 May 2027", what: "Almost all duties apply: notice and consent, security, breach reporting, rights and penalties" },
];

/** DPDP requirement → the security control that helps meet it. */
export const DPDP_CONTROLS = [
  ["Reasonable security safeguards", "Endpoint protection, encryption and access control on every device that holds personal data"],
  ["Prevent data leaks", "USB and device control, so personal data cannot be copied out on pen drives"],
  ["Report breaches without delay (detailed report within 72 hours)", "Monitoring and alerts, so incidents are spotted early and their scope is known"],
  ["Keep logs for at least one year", "Activity logging with retention, so you can show what happened"],
  ["Protect data from loss and ransomware", "Automatic, versioned off-site backups"],
  ["Purpose limitation and access rights", "Role-based access, so staff see only the data their work needs"],
  ["Make security part of daily work", "Staff awareness training on phishing and data handling"],
];
