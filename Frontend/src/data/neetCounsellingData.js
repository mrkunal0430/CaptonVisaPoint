// NEET UG counselling guide shown on /mbbs/india.
// Rules and fees follow the MCC NEET UG 2026 Information Bulletin (mcc.nic.in).
// MCC revises them every year, so re-check this file when a new bulletin is out,
// then run `pnpm run counselling-pdf` to rebuild the download.

export const COUNSELLING_YEAR = "2026";

export const PDF_PATH = "/downloads/neet-ug-counselling-guide.pdf";

export const INTRO =
  "A good NEET score gets you into counselling. What you do there decides your college. Here is how the process works, what it costs, and where students lose money.";

export const authorities = [
  {
    title: "MCC (national counselling)",
    intro:
      "The Medical Counselling Committee works under the Directorate General of Health Services (DGHS). It fills:",
    points: [
      "15% All India Quota (AIQ) seats in government medical and dental colleges",
      "All MBBS seats in AIIMS and JIPMER (Puducherry and Karaikal)",
      "Central universities, including BHU, AMU and Delhi University",
      "All seats in deemed universities",
      "VMMC, ABVIMS and ESIC Dental in Delhi, both the 15% and the 85% share",
      "Insured Persons (IP) quota seats in ESIC colleges",
    ],
  },
  {
    title: "Your state's counselling authority",
    intro:
      "Every state runs its own counselling, with its own website, dates and merit list. It fills:",
    points: [
      "The remaining 85% of seats in state government colleges",
      "Seats in the state's private medical colleges",
    ],
    note: "Domicile rules, fees and deposits differ from state to state, so read your own state's notice before you register.",
  },
  {
    title: "AFMC, Pune",
    intro:
      "You register for the Armed Forces Medical College on the MCC website. MCC then passes the list to AFMC, which runs its own selection.",
    points: [],
  },
];

export const reservation = [
  { category: "OBC (Non-Creamy Layer, Central List)", share: "27%" },
  { category: "SC", share: "15%" },
  { category: "EWS", share: "10%" },
  { category: "ST", share: "7.5%" },
  { category: "PwD", share: "5% within each category" },
];

export const percentiles = [
  { category: "General / EWS", percentile: "50th" },
  { category: "General with disability (PwD)", percentile: "45th" },
  { category: "OBC, SC and ST, including PwD", percentile: "40th" },
];

export const steps = [
  {
    title: "Register on the MCC website",
    desc: "Go to mcc.nic.in and sign up with your NEET roll number and application number. Use the same mobile number and email you gave NTA, because the OTPs go there. Register only once. A second application can get you debarred.",
  },
  {
    title: "Check your details",
    desc: "Your name, date of birth and category come across from your NTA form, and MCC will not edit them later. Spellings should match your certificates.",
  },
  {
    title: "Pay the fee and deposit",
    desc: "Pay online by card or net banking. Choice filling opens only after the payment goes through. Any refund returns to the same card or account, so use your own and keep it active.",
  },
  {
    title: "Fill your choices",
    desc: "List colleges and courses in the order you actually want them. There is no limit on the number of choices. Check each college's fees and bond before you add it.",
  },
  {
    title: "Lock and print",
    desc: "Lock your list before the deadline and keep a printout. If you forget, the system locks whatever you saved. Once locked, not even MCC can change it.",
  },
  {
    title: "Check your allotment",
    desc: "Results come out round by round on the MCC website. If you get a seat, download the allotment letter and upload your scanned documents. You upload them once for all rounds.",
  },
  {
    title: "Freeze or float",
    desc: "Happy with the seat? Choose Freeze, then visit the college with your originals and pay the admission fee. Hoping for better? Choose Float, and the college checks your documents online while you wait for the next round.",
  },
];

export const fees = [
  {
    quota: "AIQ, AIIMS, JIPMER and central universities (General / EWS)",
    registration: "₹1,000",
    deposit: "₹10,000",
    total: "₹11,000",
  },
  {
    quota: "AIQ, AIIMS, JIPMER and central universities (SC / ST / OBC / PwD)",
    registration: "₹500",
    deposit: "₹5,000",
    total: "₹5,500",
  },
  {
    quota: "Deemed universities (all categories)",
    registration: "₹5,000",
    deposit: "₹2,00,000",
    total: "₹2,05,000",
  },
  {
    quota: "Both government and deemed",
    registration: "₹5,000",
    deposit: "₹2,00,000",
    total: "₹2,05,000",
  },
];

export const depositRules = [
  {
    title: "When you get it back",
    desc: "MCC refunds the deposit after all rounds are over, to the account you paid from. You don't have to apply for it.",
  },
  {
    title: "When you lose it",
    desc: "You lose it if you are allotted a seat in Round 2 or later and don't join. The same happens if your admission is cancelled over wrong information or missing documents.",
  },
];

export const rounds = [
  {
    round: "Round 1",
    leave: "Yes, free exit",
    deposit: "Safe",
    next: "You can go to Round 2, or ask for an upgrade.",
  },
  {
    round: "Round 2",
    leave: "Yes, but at a cost",
    deposit: "Lost if you don't join, or join and then resign",
    next: "You can ask for an upgrade to Round 3. If you gave up your seat, you must pay again to enter Round 3.",
  },
  {
    round: "Round 3",
    leave: "No resignation after joining",
    deposit: "Lost if you don't join",
    next: "If you don't join, you are out of further rounds.",
  },
  {
    round: "Stray Vacancy Round",
    leave: "No, you must join",
    deposit: "Lost if you don't join",
    next: "Needs fresh registration. Closed to anyone already holding a seat, or who skipped a Round 3 seat.",
  },
];

export const originals = [
  "Allotment letter from MCC",
  "NEET UG admit card",
  "NEET UG result or rank letter",
  "Class 10 certificate (plus a birth certificate if it doesn't show your date of birth)",
  "Class 12 certificate and marks sheet",
  "Eight passport-size photos, same as on your application form",
  "Photo ID: Aadhaar, PAN, driving licence or passport",
];

export const categoryCertificates = [
  {
    title: "SC / ST",
    desc: "In the standard format, in English or Hindi, with your sub-caste clearly mentioned. If yours is in a regional language, carry an attested translation.",
  },
  {
    title: "OBC-NCL",
    desc: "Your sub-caste must match the Central List of OBCs. A state list alone won't do for AIQ seats.",
  },
  {
    title: "EWS",
    desc: "In the format printed in the MCC bulletin.",
  },
  {
    title: "PwD",
    desc: "An eligibility certificate from a medical assessment board designated by MCC.",
  },
];

export const faqs = [
  {
    question: "What does 'free exit' mean in Round 1?",
    answer:
      "If you don't like the seat you get in Round 1, you can simply not join. You keep your security deposit and can still take part in Round 2.",
  },
  {
    question: "Can I leave a seat I joined in Round 2?",
    answer:
      "Yes, but you lose your security deposit if you resign. If you only want a better seat, choose the upgrade option for Round 3 instead. You keep your Round 2 seat unless you are upgraded. After you join in Round 3, you cannot resign.",
  },
  {
    question: "Do I have to register again for Round 2?",
    answer:
      "No, not if you registered in Round 1. But you must fill fresh choices, because your Round 1 list is not carried forward.",
  },
  {
    question: "Do vacant AIQ seats go back to the states after Round 2?",
    answer:
      "Not any more. Since a Supreme Court order in December 2021, MCC runs four AIQ rounds and no seats are returned to the states after Round 2. Vacant seats move into Round 3 and then the Stray Vacancy Round.",
  },
  {
    question: "If I am upgraded, can I go back to my old seat?",
    answer:
      "No. Your earlier seat is cancelled automatically and goes to someone else. For the next round, list only colleges you would prefer over the seat you already have.",
  },
];
