// Webinars & events. Add `startDate` (ISO, e.g. "2027-01-21T16:00:00+05:30") once confirmed:
// the page then shows the date and adds Event schema for search engines.
export const UPCOMING_EVENTS = [
  {
    id: "keka-payroll-autopilot",
    // VERIFY: final title, date, time, duration and platform. The title is the example from the SEO document.
    title: "Run Payroll, Attendance and Compliance on Autopilot",
    product: "Keka HRMS",
    startDate: null,
    dateLabel: "January 2027 · date and time to be announced",
    duration: null,
    platform: null, // VERIFY: e.g. "Online (Zoom)"
    provisional: true, // shows "Working title" until the details are confirmed
    hosts: "Jagrit Goyal, DevBhoomi Consulting, with the Keka team",
    learn: [
      "Where payroll time is lost",
      "Automating attendance, shifts and statutory compliance",
      "A live walkthrough of Keka HRMS",
    ],
    audience: "HR heads, CFOs and owners of companies with 200 to 3,000 employees",
  },
];

// Past events: { title, date, summary, recording?, slides? }
export const PAST_EVENTS = [];
