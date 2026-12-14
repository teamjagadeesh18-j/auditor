// All articles are placeholders. Ganesh must review every figure, due date and rule before publishing, as tax and GST rules change.

export function formatArticleDate(isoDate) {
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export const ARTICLE_CATEGORIES = [
  'All',
  'Audit & Assurance',
  'Tax & GST',
  'Compliance',
  'Accounting & Tally',
  'Career & Training',
];

export const articles = [
  {
    slug: 'what-an-auditor-actually-checks-in-the-first-week',
    title: 'What an auditor actually checks in the first week',
    category: 'Audit & Assurance',
    excerpt:
      'Before testing individual invoices, an audit team looks at opening balances, bank reconciliations, and how your ledger is organised.',
    date: '2026-10-18',
    readMinutes: 5,
    tone: 'green',
    author: 'Ganesh',
    needsReview: true,
    body: [
      {
        type: 'p',
        text: 'Most business owners assume an audit begins with someone asking for a stack of purchase bills. In practice, the first week is spent verifying whether the trial balance itself ties back cleanly to the previous signed statements.',
      },
      {
        type: 'h2',
        text: 'Opening balances and prior adjustments',
      },
      {
        type: 'p',
        text: 'If last year’s closing entries were passed after the audit sign-off, opening balances will not match. Checking this on day one prevents days of confusion later.',
      },
      {
        type: 'list',
        items: [
          'Signed prior-year financial statements and grouping schedules',
          'Year-end bank statements and reconciliation statements for every account',
          'Updated fixed asset register with additions and disposals',
          'Party-wise receivable and payable ageing summaries',
        ],
      },
      {
        type: 'quote',
        text: 'A clean first week usually predicts a calm audit; most delays come from missing schedules, not complex transactions.',
      },
      {
        type: 'p',
        text: 'Keeping these four schedules ready before the team arrives turns an annual interruption into a straightforward review.',
      },
    ],
  },
  {
    slug: 'five-signs-your-books-are-not-audit-ready',
    title: 'Five signs your books are not audit-ready',
    category: 'Audit & Assurance',
    excerpt:
      'Suspense balances, unadjusted advances, and unfiled monthly reconciliations quietly slow down year-end reporting.',
    date: '2026-10-12',
    readMinutes: 4,
    tone: 'neutral',
    author: 'Ganesh',
    needsReview: true,
    body: [
      {
        type: 'p',
        text: 'Books rarely fall behind because of one large mistake. They drift out of shape through dozens of small entries parked temporarily and forgotten until March.',
      },
      {
        type: 'h2',
        text: 'Early warning signals on a trial balance',
      },
      {
        type: 'list',
        items: [
          'Suspense or clearing accounts carrying balances across multiple months',
          'Negative cash or inventory balances on any date during the year',
          'Old staff advances or vendor deposits with no supporting settlement',
          'Bank balances in the software that differ from the bank statement',
          'GST and TDS ledgers that have never been matched to portal returns',
        ],
      },
      {
        type: 'p',
        text: 'Reviewing these five lines once a quarter takes less than an hour and keeps your year-end closing predictable.',
      },
    ],
  },
  {
    slug: 'statutory-audit-vs-internal-audit',
    title: 'Statutory audit vs internal audit: which does your business need',
    category: 'Audit & Assurance',
    excerpt:
      'One is a legal requirement focused on financial statements; the other protects day-to-day cash, stock, and process controls.',
    date: '2026-10-03',
    readMinutes: 5,
    tone: 'brass',
    author: 'Ganesh',
    needsReview: true,
    body: [
      {
        type: 'p',
        text: 'Growing businesses often ask why an internal review is needed when they already undergo a statutory audit every year. The two engagements answer very different questions.',
      },
      {
        type: 'h2',
        text: 'Reporting compliance vs operational control',
      },
      {
        type: 'p',
        text: 'A statutory audit tests whether the year-end financial statements present a true and fair view. An internal audit looks inside monthly operations—approvals, stock movement, discount policies, and vendor onboarding.',
      },
      {
        type: 'quote',
        text: 'Statutory audit tells stakeholders where the business stood; internal audit helps owners catch leaks while the year is still in progress.',
      },
      {
        type: 'p',
        text: 'Even a quarterly internal check often pays for itself by tightening billing, inventory counts, and credit control.',
      },
    ],
  },
  {
    slug: 'month-end-gst-reconciliation-checklist',
    title: 'A month-end GST reconciliation checklist',
    category: 'Tax & GST',
    excerpt:
      'A practical five-step routine to keep purchase registers, portal statements, and output tax ledgers aligned every month.',
    date: '2026-09-25',
    readMinutes: 5,
    tone: 'green',
    author: 'Ganesh',
    needsReview: true,
    body: [
      {
        type: 'p',
        text: 'Waiting until the annual return to reconcile GST figures turns small clerical differences into expensive notices. A short monthly checklist avoids that backlog.',
      },
      {
        type: 'h2',
        text: 'Five checks before closing the month',
      },
      {
        type: 'list',
        items: [
          'Match sales register totals against outward return summaries',
          'Reconcile eligible purchase credits against portal auto-drafted statements',
          'Verify credit notes and debit notes are recorded in the correct period',
          'Check reverse-charge liabilities on applicable expense heads',
          'Ensure electronic cash and credit ledger balances agree with your books',
        ],
      },
      {
        type: 'p',
        text: 'When every month closes cleanly, the annual reconciliation becomes a simple summary rather than an investigation.',
      },
    ],
  },
  {
    slug: 'common-reasons-for-input-tax-credit-mismatches',
    title: 'Common reasons for input tax credit mismatches',
    category: 'Tax & GST',
    excerpt:
      'Timing differences, wrong GSTIN entries, and unrecorded credit notes account for most portal-vs-book gaps.',
    date: '2026-09-17',
    readMinutes: 4,
    tone: 'brass',
    author: 'Ganesh',
    needsReview: true,
    body: [
      {
        type: 'p',
        text: 'When your purchase register and the portal statement disagree, the cause is usually one of a few repeatable patterns rather than a system error.',
      },
      {
        type: 'h2',
        text: 'Where mismatches typically originate',
      },
      {
        type: 'p',
        text: 'Suppliers sometimes upload an invoice in the following filing cycle, or enter an incorrect state or tax split. In other cases, the buyer’s team records a bill without noticing a later supplier credit note.',
      },
      {
        type: 'list',
        items: [
          'Supplier filing delays across month-end cut-offs',
          'Ineligible credits booked under general expense ledgers',
          'Missing or unacknowledged supplier debit and credit notes',
          'Invoice numbers entered with extra spaces or prefixes',
        ],
      },
      {
        type: 'p',
        text: 'Flagging unmatched invoices within the same month gives your vendor team time to follow up while the transaction is still fresh.',
      },
    ],
  },
  {
    slug: 'tax-audit-basics-for-small-businesses',
    title: 'Tax audit basics for small businesses',
    category: 'Tax & GST',
    excerpt:
      'What a tax audit covers, why cash and TDS records matter, and how early preparation avoids last-minute rush.',
    date: '2026-09-08',
    readMinutes: 5,
    tone: 'neutral',
    author: 'Ganesh',
    needsReview: true,
    body: [
      {
        type: 'p',
        text: 'For many small and mid-sized firms, tax audit season feels stressful only because supporting schedules are gathered at the very end.',
      },
      {
        type: 'h2',
        text: 'What reviewers look at closely',
      },
      {
        type: 'p',
        text: 'Beyond profit and loss totals, a tax audit examines TDS deductions and deposits, cash payment limits, statutory dues paid before filing, and related-party transactions.',
      },
      {
        type: 'quote',
        text: 'Clean TDS and statutory payment trackers remove half the friction of a tax audit before it even begins.',
      },
      {
        type: 'p',
        text: 'Sharing a draft trial balance with your auditor a few months before year-end leaves room to correct classifications calmly.',
      },
    ],
  },
  {
    slug: 'yearly-compliance-calendar-for-small-companies',
    title: 'A yearly compliance calendar for small companies',
    category: 'Compliance',
    excerpt:
      'Organising monthly tax filings, quarterly reviews, and annual corporate records into one predictable rhythm.',
    date: '2026-08-29',
    readMinutes: 4,
    tone: 'green',
    author: 'Ganesh',
    needsReview: true,
    body: [
      {
        type: 'p',
        text: 'Compliance rarely fails because directors intend to skip a filing; it slips when responsibilities are scattered across emails and spreadsheets.',
      },
      {
        type: 'h2',
        text: 'Separating monthly, quarterly, and annual tasks',
      },
      {
        type: 'list',
        items: [
          'Monthly: GST returns, TDS deposits, payroll statutory deductions, and bank reconciliations',
          'Quarterly: TDS returns, advance tax estimates, and trial balance hygiene checks',
          'Annual: Statutory audit, tax filings, board resolutions, and corporate annual forms',
        ],
      },
      {
        type: 'p',
        text: 'Assigning one clear owner and one backup for each cadence keeps penalties off the ledger.',
      },
    ],
  },
  {
    slug: 'documents-to-keep-ready-for-any-inspection',
    title: 'Documents to keep ready for any inspection',
    category: 'Compliance',
    excerpt:
      'A structured digital and physical folder system ensures your team can produce records in minutes, not days.',
    date: '2026-08-19',
    readMinutes: 4,
    tone: 'neutral',
    author: 'Ganesh',
    needsReview: true,
    body: [
      {
        type: 'p',
        text: 'Whether a request comes from a statutory auditor, a bank, or a tax department, scrambling for old PDFs creates unnecessary stress.',
      },
      {
        type: 'h2',
        text: 'The core permanent and annual folders',
      },
      {
        type: 'list',
        items: [
          'Registration certificates, partnership deeds, or incorporation records',
          'Signed financial statements, audit reports, and tax acknowledgements',
          'Rent agreements, major vendor contracts, and bank sanction letters',
          'Month-wise purchase, sales, and e-way bill archives',
        ],
      },
      {
        type: 'p',
        text: 'Naming files consistently by financial year and month is a small habit that saves hours every quarter.',
      },
    ],
  },
  {
    slug: 'bank-reconciliation-where-differences-hide',
    title: 'Bank reconciliation: where the differences usually hide',
    category: 'Accounting & Tally',
    excerpt:
      'Unrecorded bank charges, auto-debits, and wrong-date cheque entries are the most common culprits behind BRS gaps.',
    date: '2026-08-10',
    readMinutes: 4,
    tone: 'brass',
    author: 'Ganesh',
    needsReview: true,
    body: [
      {
        type: 'p',
        text: 'A bank reconciliation statement is one of the simplest controls in accounting, yet it is often left incomplete when accounts teams get busy.',
      },
      {
        type: 'h2',
        text: 'Four places to check first',
      },
      {
        type: 'list',
        items: [
          'Small bank SMS, gateway, and NEFT charges not booked in the ledger',
          'Customer UPI or NEFT receipts sitting in suspense without party mapping',
          'Stale cheques issued months ago that were never presented',
          'Duplicate entries posted during manual statement imports',
        ],
      },
      {
        type: 'p',
        text: 'Reconciling weekly—especially for high-volume current accounts—prevents small discrepancies from compounding.',
      },
    ],
  },
  {
    slug: 'tally-shortcuts-that-save-an-hour-a-day',
    title: 'Tally shortcuts that save an hour a day',
    category: 'Accounting & Tally',
    excerpt:
      'Keyboard-first voucher entry, quick ledger toggles, and date-range habits that speed up daily accounting work.',
    date: '2026-08-01',
    readMinutes: 4,
    tone: 'green',
    author: 'Ganesh',
    needsReview: true,
    body: [
      {
        type: 'p',
        text: 'Accountants who rely on the mouse for every voucher spend far longer on routine entry than those who learn a handful of core keyboard habits.',
      },
      {
        type: 'h2',
        text: 'Habits we teach in our practical labs',
      },
      {
        type: 'p',
        text: 'Using period toggles, quick voucher duplication, and instant ledger drill-downs lets an accounts executive verify entries without losing screen context.',
      },
      {
        type: 'quote',
        text: 'Speed in accounting software should never mean rushing; it comes from fewer wasted clicks and cleaner review habits.',
      },
      {
        type: 'p',
        text: 'Combining keyboard fluency with disciplined narration standards makes every ledger easier to audit.',
      },
    ],
  },
  {
    slug: 'what-recruiters-look-for-in-a-commerce-graduate',
    title: 'What recruiters look for in a commerce graduate',
    category: 'Career & Training',
    excerpt:
      'Marks open the door, but practical comfort with ledgers, GST matching, and clear communication wins the offer.',
    date: '2026-07-22',
    readMinutes: 5,
    tone: 'neutral',
    author: 'Ganesh',
    needsReview: true,
    body: [
      {
        type: 'p',
        text: 'When accounting firms and company finance managers interview fresh graduates, they already know the candidate passed university exams. What they want to find out is how quickly the candidate can handle real work.',
      },
      {
        type: 'h2',
        text: 'Three practical signals interviewers notice',
      },
      {
        type: 'list',
        items: [
          'Ability to explain a journal entry and its balance-sheet impact clearly',
          'Comfort with bank reconciliations, Excel lookups, and basic Tally workflows',
          'Careful attention to invoice details like dates, GST numbers, and totals',
        ],
      },
      {
        type: 'p',
        text: 'Building these habits before your first interview sets you apart from candidates who only memorised definitions.',
      },
    ],
  },
  {
    slug: 'why-practical-lab-training-beats-theory-alone',
    title: 'Why practical lab training beats theory alone',
    category: 'Career & Training',
    excerpt:
      'Working on real vouchers, reconciliation sheets, and mock audits turns classroom knowledge into workplace confidence.',
    date: '2026-07-12',
    readMinutes: 4,
    tone: 'brass',
    author: 'Ganesh',
    needsReview: true,
    body: [
      {
        type: 'p',
        text: 'In a textbook, every trial balance tallies neatly and every invoice has clean round numbers. At a real office desk, invoices arrive late, descriptions are vague, and totals rarely match on the first pass.',
      },
      {
        type: 'h2',
        text: 'Learning by doing the actual work',
      },
      {
        type: 'p',
        text: 'At LK Education Academy, students spend their lab hours reconciling messy statements, preparing audit schedules, and spotting errors intentionally placed in sample files.',
      },
      {
        type: 'p',
        text: 'By the time they step into an accounting firm or corporate team, the software and the workflow already feel familiar.',
      },
    ],
  },
];
