// Visa services data — structure modelled on the Y-Axis visa landing page.
// Used by the Navbar "Visa" mega menu and the /visa landing page.

export const visaCountries = {
  usa: { name: "USA", flagCode: "us" },
  uk: { name: "United Kingdom", flagCode: "gb" },
  canada: { name: "Canada", flagCode: "ca" },
  australia: { name: "Australia", flagCode: "au" },
  germany: { name: "Germany", flagCode: "de" },
  schengen: { name: "Schengen / Europe", flagCode: "eu" },
  dubai: { name: "Dubai (UAE)", flagCode: "ae" },
  ireland: { name: "Ireland", flagCode: "ie" },
  "new-zealand": { name: "New Zealand", flagCode: "nz" },
};

export const visaTypes = [
  {
    id: "student",
    name: "Student Visa",
    short: "Student",
    formValue: "Study Visa",
    description:
      "Admission-to-visa support for universities in top study destinations, including SOP, financials and interview preparation.",
    gradient: "from-teal-500 to-teal-600",
    countries: ["uk", "usa", "canada", "australia", "germany", "schengen"],
  },
  {
    id: "work",
    name: "Work Visa",
    short: "Work",
    formValue: "Work Visa",
    description:
      "Employer-sponsored and skilled work permits, job seeker routes and documentation for a smooth move abroad.",
    gradient: "from-blue-600 to-blue-800",
    countries: ["germany", "canada", "australia", "uk", "usa", "dubai", "ireland"],
  },
  {
    id: "visit",
    name: "Visit / Tourist Visa",
    short: "Visit",
    formValue: "Visit / Travel Visa",
    description:
      "Tourist and family-visit visas with a complete document checklist, itinerary and appointment booking.",
    gradient: "from-amber-500 to-orange-600",
    countries: ["usa", "uk", "canada", "australia", "schengen", "dubai"],
  },
  {
    id: "business",
    name: "Business Visa",
    short: "Business",
    formValue: "Business Visa",
    description:
      "Short-term business visas for meetings, conferences and trade fairs, with invitation letter guidance.",
    gradient: "from-violet-600 to-violet-700",
    countries: ["usa", "uk", "canada", "australia", "germany"],
  },
  {
    id: "dependent",
    name: "Dependent Visa",
    short: "Dependent",
    formValue: "Dependent Visa",
    description:
      "Join your spouse, parent or child abroad. We prepare relationship proofs and sponsor documents.",
    gradient: "from-rose-500 to-rose-600",
    countries: ["canada", "australia", "uk", "usa", "germany"],
  },
  {
    id: "pr",
    name: "PR Visa",
    short: "PR",
    formValue: "PR Visa",
    description:
      "Permanent residency pathways with points assessment, Express Entry / skilled migration profile and filing.",
    gradient: "from-green-500 to-green-600",
    countries: ["canada", "australia", "new-zealand", "germany"],
  },
];

// Navbar mega-menu columns, generated from visaTypes
export const visaMenuColumns = visaTypes.map((type) => ({
  title: type.name,
  path: `/visa?type=${type.id}`,
  items: type.countries.slice(0, 5).map((slug) => ({
    name: visaCountries[slug].name,
    path: `/visa?type=${type.id}&country=${slug}`,
    flagCode: visaCountries[slug].flagCode,
  })),
}));

// "Big 5" destination cards
export const bigFiveVisas = [
  {
    slug: "usa",
    name: "USA",
    image: "/capitals/us.webp",
    tagline: "B1/B2, F1 Student, H1B & more",
  },
  {
    slug: "canada",
    name: "Canada",
    image: "/capitals/ca.webp",
    tagline: "Visitor, Study Permit, Work Permit & PR",
  },
  {
    slug: "uk",
    name: "United Kingdom",
    image: "/capitals/gb.webp",
    tagline: "Standard Visitor, Student & Skilled Worker",
  },
  {
    slug: "australia",
    name: "Australia",
    image: "/capitals/au.webp",
    tagline: "Visitor, Student, Skilled & PR",
  },
  {
    slug: "schengen",
    name: "Schengen",
    image: "/capitals/it.webp",
    tagline: "Tourist & business visas for 29 countries",
  },
];

export const visaWhyChooseUs = [
  {
    title: "Expert Visa Counsellors",
    desc: "Experienced counsellors who know the latest rules of every embassy.",
  },
  {
    title: "Error-Free Documentation",
    desc: "Every document is checked line by line to avoid costly refusals.",
  },
  {
    title: "Proven Process",
    desc: "A step-by-step workflow refined over thousands of applications.",
  },
  {
    title: "Real-Time Guidance",
    desc: "Updates on WhatsApp at every step, from filing to decision.",
  },
];

export const visaServices = [
  {
    title: "Visa Consultation",
    desc: "Profile evaluation and the right visa route for your goal.",
  },
  {
    title: "Visa Review",
    desc: "Already prepared your file? We review it before you submit.",
  },
  {
    title: "Application Assistance",
    desc: "Form filling, fee payment and appointment booking.",
  },
  {
    title: "Interview Preparation",
    desc: "Mock interviews and common questions for embassy interviews.",
  },
  {
    title: "Submission Support",
    desc: "Biometrics, VFS submission and tracking until the decision.",
  },
];

export const visaProcess = [
  { step: "01", title: "Free Consultation", desc: "Share your profile and travel goal." },
  { step: "02", title: "Documentation", desc: "We prepare a tailored document checklist." },
  { step: "03", title: "Application Filing", desc: "Forms, fees and appointment booked." },
  { step: "04", title: "Interview & Biometrics", desc: "Mock interview and submission support." },
  { step: "05", title: "Visa Decision", desc: "Tracking until your passport is back." },
];

// Same figures used elsewhere on the site (WelcomeEnquiryPopup, Home)
export const visaStats = [
  { value: "4000+", label: "Students Placed" },
  { value: "98%", label: "Visa Success Rate" },
  { value: "70+", label: "Partner Universities" },
  { value: "10+", label: "Years of Experience" },
];

// Contact form dropdowns
export const visaFormCountries = [
  "USA",
  "United Kingdom",
  "Canada",
  "Australia",
  "Schengen / Europe",
  "Germany",
  "Dubai (UAE)",
  "Ireland",
  "New Zealand",
  "Other",
];

export const visaFormCategories = [
  "Visit / Travel Visa",
  "Business Visa",
  "Dependent Visa",
  "PR Visa",
  "Study Visa",
  "Investor Visa",
  "Work Visa",
  "Other",
];
