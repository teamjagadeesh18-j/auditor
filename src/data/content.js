const bundledPhotos = import.meta.glob('../assets/images/*.webp', {
  eager: true,
  import: 'default',
});

function photoSrc(filename) {
  return bundledPhotos[`../assets/images/${filename}`] || '';
}

export const content = {
  brand: {
    name: 'Ganesh',
    tagline: 'Audit · Advisory · Academy',
    academyName: 'LK Education Academy',
    disclaimer:
      'Information on this website is general and does not constitute professional advice.',
    copyright: '© 2026 Ganesh & LK Education Academy. All rights reserved.',
  },

  whoIWorkWith: [
    {
      title: 'Owner-managed and family businesses',
      detail: 'Statutory and tax audits, ledger clean-ups, and clear year-end schedules for proprietors and partners.',
    },
    {
      title: 'Manufacturing and trading companies',
      detail: 'Stock verification, input tax credit checks, and monthly GST return reconciliations.',
    },
    {
      title: 'Service firms and growing enterprises',
      detail: 'Internal control reviews, receivables tracking, TDS checks, and pre-audit preparation.',
    },
    {
      title: 'Students and corporate accounts teams',
      detail: 'Practical accounting, Tally, and audit-file training at LK Education Academy.',
    },
  ],

  servicesOverview: [
    {
      id: 'statutory-audit',
      meta: 'Assurance',
      tone: 'gold',
      title: 'Audit & Assurance',
      description:
        'Statutory and internal audits backed by tidy working papers, voucher checks, and clear notes for management.',
    },
    {
      id: 'gst-compliance',
      meta: 'Direct & Indirect Tax',
      tone: 'sage',
      title: 'Tax & GST Compliance',
      description:
        'Tax audit schedules, monthly GST return matching, input credit checks, and structured replies to notices.',
    },
    {
      id: 'staff-training',
      meta: 'Advisory & Teams',
      tone: 'copper',
      title: 'Advisory & Staff Training',
      description:
        'Month-end closing routines, internal control fixes, and practical workshops for company accounts staff.',
    },
  ],

  // Home hero logo-chip marquee. Each { label, icon }; icon is a key in the
  // HeroMarquee icon map (ledger, calculator, invoice, magnifier, book, grid,
  // people, cap, compass). Remove anything not offered; an empty array hides it.
  heroMarquee: [
    { label: 'Statutory Audit', icon: 'ledger' },
    { label: 'Tax Audit', icon: 'calculator' },
    { label: 'GST & Compliance', icon: 'invoice' },
    { label: 'Internal Audit', icon: 'magnifier' },
    { label: 'Tally', icon: 'book' },
    { label: 'Excel', icon: 'grid' },
    { label: 'Staff Training', icon: 'people' },
    { label: 'College Programmes', icon: 'cap' },
    { label: 'Advisory', icon: 'compass' },
  ],

  photoMarquee: {
    showHeading: true,
    rowOne: [
      {
        src: photoSrc('hero-bootcamp-lecture-auditorium-640.webp'),
        alt: 'Speaker addressing students in a lecture hall during a training session',
        width: 640,
        height: 336,
      },
      {
        src: photoSrc('certificate-distribution-640.webp'),
        alt: 'Certificate being presented on stage during a student training programme',
        width: 640,
        height: 341,
      },
      {
        src: photoSrc('hero-bootcamp-speaker-session-640.webp'),
        alt: 'Instructor speaking at a podium to students seated in a seminar hall',
        width: 640,
        height: 336,
      },
      {
        src: photoSrc('felicitation-ceremony-640.webp'),
        alt: 'Guest speaker being felicitated on stage with faculty members applauding',
        width: 640,
        height: 325,
      },
    ].filter((item) => Boolean(item.src)),
    rowTwo: [
      {
        src: photoSrc('hero-bootcamp-audience-hall-640.webp'),
        alt: 'Speaker at the podium with panel members and seated students in the auditorium',
        width: 640,
        height: 336,
      },
      {
        src: photoSrc('faculty-leadership-team-640.webp'),
        alt: 'Faculty members and guest speaker honoured on stage during a training event',
        width: 640,
        height: 330,
      },
      {
        src: photoSrc('hero-bootcamp-interactive-seminar-640.webp'),
        alt: 'Student speaking from the seminar podium while faculty and peers listen',
        width: 640,
        height: 336,
      },
    ].filter((item) => Boolean(item.src)),
  },

  engagementSteps: [
    {
      num: '01',
      title: 'Discuss',
      detail: 'Review your business model, entity structure, and filing timelines in an initial call.',
    },
    {
      num: '02',
      title: 'Review',
      detail: 'Examine trial balances, primary vouchers, bank statements, and tax reconciliations.',
    },
    {
      num: '03',
      title: 'Report',
      detail: 'Deliver signed schedules alongside plain-language notes on controls and adjustments.',
    },
    {
      num: '04',
      title: 'Follow up',
      detail: 'Check closure of open points across quarters so the next year-end stays calm.',
    },
  ],

  // Populate with anonymised { sector, situation, action, outcome } objects once verified
  selectedEngagements: [],

  homeFaq: [
    {
      question: 'When is the best time to speak with an auditor before year-end?',
      answer:
        'Starting a review in the third quarter gives your accounts team time to clear bank differences, match tax ledgers, and update asset records before books close.',
    },
    {
      question: 'Do you work with businesses whose books need cleaning up first?',
      answer:
        'Yes. Many engagements begin by clearing suspense balances, matching portal tax statements to purchase registers, and setting a monthly closing checklist.',
    },
    {
      question: 'What is the difference between a statutory audit and an internal audit?',
      answer:
        'A statutory audit tests whether annual financial statements show a true and fair view. An internal audit checks daily controls such as billing, stock movement, and approvals during the year.',
    },
    {
      question: 'Who attends classes at LK Education Academy?',
      answer:
        'The academy teaches three groups: professional accounting students, commerce college students preparing for placements, and corporate accounts staff sent by their employers.',
    },
    {
      question: 'Can you train our company accounts team on our own workflow?',
      answer:
        'Yes. Corporate workshops use your chart of accounts, billing process, GST matching, and month-end closing steps, either at your office or live online.',
    },
  ],

  servicesDetailed: [
    {
      id: 'statutory-audit',
      num: '01',
      title: 'Statutory Audit',
      summary:
        'Independent examination of annual financial statements with disciplined working papers and clear communication with directors.',
      whoFor: 'Private companies, partnerships, and institutions requiring annual financial statement assurance.',
      whatICheck: [
        'Opening balances tied back to signed prior-year statements',
        'Revenue cut-offs, primary purchase vouchers, and expense classifications',
        'Fixed asset additions, disposals, and physical verification records',
        'Bank balances, loan schedules, and party confirmation summaries',
      ],
      whatYouReceive: [
        'Independent audit report and verified financial statement schedules',
        'Summary of closing adjustments discussed with your accounts team',
        'Plain-English management note highlighting control improvements',
      ],
      documentsChecklist: [
        'Finalised trial balance and general ledger export',
        'All bank statements and reconciliation statements for the year',
        'Fixed asset register and closing inventory sheets',
        'Copies of major agreements, loan sanctions, and prior audit reports',
      ],
    },
    {
      id: 'tax-audit',
      num: '02',
      title: 'Tax Audit',
      summary:
        'Structured verification of books against tax reporting schedules, deduction records, and compliance trackers.',
      whoFor: 'Businesses and professionals subject to tax audit review or seeking thorough pre-filing verification.',
      whatICheck: [
        'Alignment between books of account, turnover summaries, and indirect tax filings',
        'Withholding tax deductions, payment challans, and return reconciliations',
        'Expense allowability rules, cash payment controls, and related-party entries',
        'Loan acceptances, repayments, and statutory dues paid before filing',
      ],
      whatYouReceive: [
        'Verified tax audit schedules reconciled to the financial statements',
        'Exception log of ledger items requiring corrective classification',
        'Practical checklist to prevent recurring compliance gaps next year',
      ],
      documentsChecklist: [
        'Audited or draft financial statements with grouping schedules',
        'Annual and monthly GST and withholding tax return copies',
        'Statutory payment receipts and challans',
        'Related-party ledger extracts and loan confirmations',
      ],
    },
    {
      id: 'internal-audit',
      num: '03',
      title: 'Internal Audit & Controls',
      summary:
        'Periodic operational reviews designed to catch billing leaks, stock discrepancies, and approval gaps early.',
      whoFor: 'Growing manufacturers, distributors, and multi-branch businesses strengthening internal discipline.',
      whatICheck: [
        'Purchase-to-pay approvals, vendor onboarding, and duplicate bill controls',
        'Inventory inward/outward records vs physical stock counts',
        'Receivables ageing, credit limits, and discount authorisations',
        'Petty cash handling, bank signatory controls, and suspense accounts',
      ],
      whatYouReceive: [
        'Risk-ranked observation report with practical remedies',
        'Walkthrough session with department heads and accounts staff',
        'Follow-up tracker to verify closure in the next cycle',
      ],
      documentsChecklist: [
        'Current standard operating procedures and approval matrices',
        'Stock movement registers and warehouse count sheets',
        'Customer and vendor ageing reports',
        'Sample purchase orders, goods receipt notes, and sales invoices',
      ],
    },
    {
      id: 'gst-compliance',
      num: '04',
      title: 'GST & Ongoing Compliance',
      summary:
        'Consistent monthly return preparation, input credit matching, annual reconciliations, and notice replies.',
      whoFor: 'Trading, manufacturing, and service businesses seeking predictable monthly tax compliance.',
      whatICheck: [
        'Outward sales registers matched to e-invoices and e-way bills',
        'Purchase register credits matched against portal auto-drafted statements',
        'Credit notes, debit notes, advances, and reverse-charge obligations',
        'Electronic credit and cash ledger balances reconciled to book ledgers',
      ],
      whatYouReceive: [
        'Timely return preparation and monthly mismatch tracker for vendor follow-up',
        'Annual return reconciliation between audited books and filed returns',
        'Drafted responses and working papers for departmental queries',
      ],
      documentsChecklist: [
        'Monthly sales, purchase, debit-note, and credit-note registers',
        'E-way bill and e-invoice summaries where applicable',
        'Import/export documentation if engaged in cross-border trade',
        'Any prior departmental notices or correspondence',
      ],
    },
    {
      id: 'advisory',
      num: '05',
      title: 'Accounting & Business Advisory',
      summary:
        'Practical guidance on chart-of-accounts design, month-end closing routines, and financial clarity for owners.',
      whoFor: 'Founders, partners, and family enterprises upgrading from informal bookkeeping to structured reporting.',
      whatICheck: [
        'Chart-of-accounts structure and cost-centre visibility',
        'Month-end closing bottlenecks and unadjusted clearing accounts',
        'Working-capital cycle across receivables, inventory, and payables',
        'Readiness of financial records for bank renewals or external audits',
      ],
      whatYouReceive: [
        'Restructured ledger grouping and monthly closing calendar',
        'Clean management reporting template tailored to your business',
        'Clear action plan for your internal accounts executive',
      ],
      documentsChecklist: [
        'Existing accounting software backup or trial balance export',
        'Current MIS spreadsheets used by management',
        'Summary of banking facilities and reporting covenants',
      ],
    },
    {
      id: 'staff-training',
      num: '06',
      title: 'Corporate & Firm Staff Training',
      summary:
        'Hands-on workshops conducted for company finance departments and accounting firm teams.',
      whoFor: 'Companies and firms wanting faster, cleaner bookkeeping, GST reconciliations, and audit preparation from existing staff.',
      whatICheck: [
        'Common voucher, narration, and ledger-classification mistakes in your team',
        'Gaps in Tally Prime, Excel reconciliation, and portal matching skills',
        'Handover friction between your accounts desk and external auditors',
      ],
      whatYouReceive: [
        '2-to-5-day practical workshop delivered on-site or live online',
        'Customised closing and reconciliation checklists for your staff',
        'Post-workshop review session to check adoption on live books',
      ],
      documentsChecklist: [
        'List of participating accounts staff and their current roles',
        'Sample non-sensitive ledger scenarios or recurring error areas',
        'Preferred dates and mode (on-site office or live online)',
      ],
    },
  ],

  about: {
    story: [
      'I started my independent audit and compliance practice in 2014. From the first engagement, my focus has been simple: check the primary records carefully, keep tidy working papers, and explain findings to business owners in plain language.',
      'Across more than twelve years of reviewing client books, I kept seeing the same gap on the other side of the table. Bright commerce graduates and junior accounts executives knew exam definitions, yet struggled when handed an unadjusted trial balance, a bank difference, or a GST mismatch.',
      'I founded LK Education Academy to close that gap. Teaching students and company staff keeps my explanations clear, while active audit practice ensures every classroom session reflects how real ledgers behave.',
    ],
    principles: [
      {
        title: 'Verify',
        detail: 'Trace numbers back to primary vouchers, bank statements, and portal records rather than relying on summaries.',
      },
      {
        title: 'Explain',
        detail: 'Translate technical audit and tax observations into clear steps directors and accounts staff can act on.',
      },
      {
        title: 'Teach',
        detail: 'Build lasting capability inside student cohorts and client finance teams so errors do not repeat.',
      },
    ],
    timeline: [
      {
        year: '2014',
        title: 'Independent audit practice established',
        detail: 'Began statutory audit, tax review, and compliance engagements for regional businesses.',
      },
      {
        year: '2017',
        title: 'Indirect tax & GST advisory',
        detail: 'Supported clients through GST transition, monthly reconciliation routines, and return filings.',
      },
      {
        year: '2020',
        title: 'Founded LK Education Academy',
        detail: 'Launched practical lab-based training for accounting and audit students.',
      },
      {
        year: '2023',
        title: 'Expanded to college & corporate training',
        detail: 'Added placement-readiness programmes for colleges and tailored workshops for company finance teams.',
      },
    ],
    howIWorkWithClients: [
      {
        title: 'Clear written document lists',
        detail: 'Every engagement starts with a structured checklist so your team is never guessing what to send next.',
      },
      {
        title: 'Direct practitioner review',
        detail: 'I stay involved in the working papers and review meetings myself rather than handing off only a final report.',
      },
      {
        title: 'Year-round approachability',
        detail: 'Clients can clarify classification or compliance doubts when transactions happen, not nine months later.',
      },
    ],
  },

  academy: {
    tracks: [
      {
        id: 'professional',
        num: '01',
        title: 'Professional Students',
        whoFor: 'Commerce graduates, article trainees, and junior audit or tax assistants.',
        topics: [
          'Reading trial balances critically and spotting classification errors',
          'Preparing statutory and tax audit working-paper files',
          'Monthly GST return workflows and input credit reconciliations',
          'Withholding tax schedules, bank reconciliations, and ledger scrutiny',
        ],
        duration: '12 weeks (weekend & weekday cohorts)',
        mode: 'Offline classroom & live online',
        feeKey: 'proFee',
      },
      {
        id: 'college',
        num: '02',
        title: 'College Students',
        whoFor: 'Undergraduate and postgraduate commerce students preparing for internships and finance placements.',
        topics: [
          'Practical voucher entry and ledger grouping in Tally Prime',
          'Excel lookups, pivot summaries, and ageing schedules',
          'Foundational GST and bank reconciliation exercises',
          'Technical accounting interview practice and resume review',
        ],
        duration: '8 weeks',
        mode: 'Offline classroom & hybrid',
        feeKey: 'collegeFee',
      },
      {
        id: 'corporate',
        num: '03',
        title: 'Corporate & Firm Staff Training',
        whoFor: 'In-house company accounts teams and junior staff at accounting practices.',
        topics: [
          'Chart-of-accounts discipline, narrations, and voucher documentation',
          'Month-end closing calendars and clearing suspense balances',
          'Preventing recurring GST input credit and withholding tax mismatches',
          'Preparing clean quarterly schedules ahead of statutory audits',
        ],
        duration: '2 to 5 days (customised to team needs)',
        mode: 'On-site at your office or live online',
        feeKey: 'corporateFee',
      },
    ],

    // Populate with verified student outcomes/stories once available
    results: [],

    faq: [
      {
        question: 'Do students need prior software experience before joining?',
        answer:
          'No. College and foundation cohorts start from basic voucher logic and build up progressively to Tally Prime, Excel schedules, and return workflows.',
      },
      {
        question: 'How is this different from exam-coaching classes?',
        answer:
          'Exam coaching focuses on syllabus questions. Our sessions focus on practical execution—working with sample invoices, bank statements, and trial balances the way an accounts desk operates.',
      },
      {
        question: 'Are classes available online for learners outside the city?',
        answer:
          'Yes. Professional and corporate batches are available in live interactive online sessions as well as in-person classroom cohorts.',
      },
      {
        question: 'How do companies arrange a staff training workshop?',
        answer:
          'Share your team size and topic areas through the enquiry form. We hold a brief scoping call to align the examples and checklists with your industry.',
      },
    ],
  },

  contactNextSteps: [
    {
      num: '01',
      title: 'Enquiry review',
      detail: 'Ganesh reviews your message to understand whether it concerns an audit engagement or an Academy cohort.',
    },
    {
      num: '02',
      title: 'Introductory conversation',
      detail: 'A short call or meeting to clarify timelines, entity details, or training requirements.',
    },
    {
      num: '03',
      title: 'Clear scope & next steps',
      detail: 'You receive a straightforward checklist, schedule, or batch plan before any work begins.',
    },
  ],

  // Add downloadable PDF entries once real PDFs are placed in public/downloads/
  // Example: { title: 'Year-End Audit Readiness Checklist', description: '...', filename: 'audit-checklist.pdf', category: 'Audit' }
  resourcesPdfs: [],

  auditSelfCheck: {
    disclaimer: 'This is a general self-check, not an audit opinion.',
    questions: [
      'Are all bank accounts reconciled against bank statements every month?',
      'Is every purchase and expense entry backed by a filed invoice or primary voucher?',
      'Are sales registers reconciled monthly with outward tax returns?',
      'Are supplier input tax credits matched regularly against portal statements?',
      'Do you maintain an updated register of fixed assets with bills and locations?',
      'Are physical inventory counts conducted periodically and compared with book stock?',
      'Are customer and vendor balances reviewed quarterly for old or disputed items?',
      'Are suspense, clearing, and staff-advance ledgers cleared before each quarter closes?',
      'Are withholding taxes deducted and deposited consistently on applicable payments?',
      'Were all closing audit adjustments from the previous year recorded in your accounting software?',
    ],
    tiers: {
      high: {
        title: 'Well prepared',
        summary:
          'Your core accounting habits are in good shape. An early pre-audit review of schedules and cut-offs should keep your annual audit smooth and predictable.',
      },
      mid: {
        title: 'Some gaps to tighten',
        summary:
          'Several foundational controls are working, but a few un-reconciled areas could cause delays at year-end. Addressing those open items over the next month will save significant effort later.',
      },
      low: {
        title: 'Needs structured attention',
        summary:
          'Multiple monthly controls appear incomplete. Setting up a structured reconciliation routine—or training your accounts staff—before audit season begins is strongly recommended.',
      },
    },
  },
};

