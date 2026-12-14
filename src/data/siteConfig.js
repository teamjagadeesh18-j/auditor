/**
 * SITE CONFIGURATION — FILL BEFORE LAUNCH
 *
 * Leave any unknown field as an empty string ('') or empty array ([]).
 * Every component checks these values before rendering — empty fields are
 * omitted cleanly and never produce placeholder text or empty boxes.
 *
 * Checklist of fields to supply:
 *  1. siteUrl                    — Production domain, e.g. 'https://ganeshaudit.in'
 *  2. credentials.qualification  — e.g. 'Chartered Accountant' or degree/qualification
 *  3. credentials.membership     — Professional body membership (no unverified numbers)
 *  4. credentials.location       — City and state, e.g. 'Coimbatore, Tamil Nadu'
 *  5. contact.phone              — Display phone, e.g. '+91 98765 43210'
 *  6. contact.phoneHref          — Dial URI, e.g. 'tel:+919876543210'
 *  7. contact.whatsappNumber     — Country code + digits without '+', e.g. '919876543210'
 *  8. contact.email              — Office email, e.g. 'office@example.com'
 *  9. contact.address            — Full street address, city, PIN
 * 10. contact.officeHours        — e.g. 'Monday – Saturday, 9:30 AM – 6:00 PM'
 * 11. contact.replyTimeNote      — e.g. 'We reply within one working day.' (only if true)
 * 12. contact.mapExternalUrl     — Google Maps link
 * 13. contact.mapEmbedUrl        — Google Maps iframe embed URL
 * 14. social.linkedin            — Full LinkedIn URL
 * 15. social.instagram           — Full Instagram URL
 * 16. stats.auditsCompleted      — Verified count string, e.g. '450+'
 * 17. stats.studentsAndStaff     — Verified count string, e.g. '1,800+'
 * 18. stats.corporateTeams       — Verified count string, e.g. '35+'
 * 19. academyBatch.nextBatchDate — Upcoming cohort date, e.g. 'Starts 12 January'
 * 20. academyBatch.proFee        — Fee string for Professional track (optional)
 * 21. academyBatch.collegeFee    — Fee string for College track (optional)
 * 22. academyBatch.corporateFee  — Fee note for Corporate training (optional)
 * 23. faculty                    — Array of { name, role, experience, bio, photoKey }
 * 24. testimonials.clients       — Array of { quote, name, role }
 * 25. testimonials.students      — Array of { quote, name, role }
 * 26. clientele                  — Array of { name, sector, summary, logoKey }
 * 27. activities                 — Array of { title, year, summary, photoKey }
 */

const PRACTICE_START_YEAR = 2014;
const CURRENT_YEAR = new Date().getFullYear();
const YEARS_IN_PRACTICE = Math.max(12, CURRENT_YEAR - PRACTICE_START_YEAR);

export const siteConfig = {
  siteUrl: '',
  practiceStartYear: PRACTICE_START_YEAR,
  yearsInPractice: YEARS_IN_PRACTICE,
  yearsDisplay: `${YEARS_IN_PRACTICE}+`,

  credentials: {
    qualification: '',
    membership: '',
    location: '',
  },

  contact: {
    phone: '',
    phoneHref: '',
    whatsappNumber: '',
    email: '',
    address: '',
    officeHours: '',
    replyTimeNote: '',
    mapExternalUrl: '',
    mapEmbedUrl: '',
  },

  social: {
    linkedin: '',
    instagram: '',
  },

  stats: {
    auditsCompleted: '',
    studentsAndStaff: '',
    corporateTeams: '',
  },

  academyBatch: {
    nextBatchDate: '',
    proFee: '',
    collegeFee: '',
    corporateFee: '',
  },

  faculty: [],

  testimonials: {
    clients: [],
    students: [],
  },

  clientele: [],

  activities: [],
};
