/** Company and contact — single email for customer-facing contact. */
export const COMPANY = {
  legalName: "JACK'S GLASS LTD",
  appDisplayName: "Jack's Glass",
  tagline: 'Shaping & processing of flat glass and ceramic tiles',
  email: 'hello@jacksglass.example.com',
  /** Shown in PDF and app info — no pricing anywhere in the app. */
  description:
    'We specialise in precision cutting, edging, drilling, and finishing of flat glass and ceramic tiles for residential and commercial projects.',
} as const;

export const WORKING_HOURS = [
  { days: 'Monday – Friday', hours: '8:00 – 17:30' },
  { days: 'Saturday', hours: 'By appointment' },
  { days: 'Sunday & bank holidays', hours: 'Closed' },
] as const;
