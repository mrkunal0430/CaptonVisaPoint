import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiCheck,
  FiChevronDown,
  FiBookOpen,
  FiUsers,
  FiAward,
  FiPhone,
} from "react-icons/fi";
import SEO from "../components/SEO";
import EngineeringJobsForm from "../components/forms/EngineeringJobsForm";

/* ─── shared micro-components ──────────────────────────────────────────────── */

const Eyebrow = ({ children, dark = false }) => (
  <span
    className={`inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase px-4 py-[6px] rounded-full mb-4 border ${
      dark
        ? "text-amber-400 bg-amber-500/[0.13] border-amber-400/30"
        : "text-amber-600 bg-amber-50 border-amber-500/30"
    }`}
  >
    {children}
  </span>
);

const SectionHead = ({ eyebrow, dark, title, accent, lede }) => (
  <div className="text-center mb-12">
    {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
    <h2
      className={`text-[clamp(28px,4vw,46px)] font-extrabold leading-[1.08] tracking-[-0.03em] mb-4 ${
        dark ? "text-white" : "text-slate-900"
      }`}
    >
      {title}{" "}
      {accent && (
        <span className="bg-gradient-to-r from-amber-500 to-orange-400 bg-clip-text text-transparent">
          {accent}
        </span>
      )}
    </h2>
    {lede && (
      <p
        className={`text-[clamp(15px,1.5vw,18px)] leading-relaxed max-w-[60ch] mx-auto ${
          dark ? "text-white/70" : "text-slate-500"
        }`}
      >
        {lede}
      </p>
    )}
  </div>
);

/* ─── data ──────────────────────────────────────────────────────────────────── */

const stats = [
  { value: "5,000+", label: "Students counselled", bar: "bg-blue-700" },
  { value: "98%", label: "Admission success rate", bar: "bg-amber-500" },
  { value: "200+", label: "Partner colleges", bar: "bg-orange-500" },
  { value: "15+", label: "Years of expertise", bar: "bg-slate-800" },
];

const branches = [
  {
    icon: "💻",
    name: "Computer Science & Engineering",
    short: "CSE",
    desc: "AI, ML, Data Science, Cybersecurity, Cloud Computing",
    avgPackage: "₹8–40 LPA",
    scope: "Very High",
    color: "blue",
  },
  {
    icon: "⚙️",
    name: "Mechanical Engineering",
    short: "ME",
    desc: "Design, Manufacturing, Automotive, Aerospace, Robotics",
    avgPackage: "₹5–18 LPA",
    scope: "High",
    color: "orange",
  },
  {
    icon: "⚡",
    name: "Electrical Engineering",
    short: "EEE",
    desc: "Power Systems, Electronics, VLSI, Signal Processing",
    avgPackage: "₹5–20 LPA",
    scope: "High",
    color: "yellow",
  },
  {
    icon: "🏗️",
    name: "Civil Engineering",
    short: "CE",
    desc: "Infrastructure, Structural, Environmental, Construction Mgmt",
    avgPackage: "₹4–15 LPA",
    scope: "Steady",
    color: "green",
  },
  {
    icon: "🔬",
    name: "Electronics & Communication",
    short: "ECE",
    desc: "Embedded Systems, IoT, Telecom, VLSI, RF Engineering",
    avgPackage: "₹5–22 LPA",
    scope: "High",
    color: "purple",
  },
  {
    icon: "🧪",
    name: "Chemical Engineering",
    short: "CHE",
    desc: "Petroleum, Pharmaceutical, Materials Science, Process Engg",
    avgPackage: "₹5–16 LPA",
    scope: "Moderate",
    color: "red",
  },
  {
    icon: "🤖",
    name: "Artificial Intelligence & ML",
    short: "AI/ML",
    desc: "Deep Learning, NLP, Computer Vision, Data Engineering",
    avgPackage: "₹10–50 LPA",
    scope: "Explosive",
    color: "indigo",
  },
  {
    icon: "🛰️",
    name: "Aerospace Engineering",
    short: "AE",
    desc: "Aircraft Design, Propulsion, Avionics, Space Technology",
    avgPackage: "₹6–20 LPA",
    scope: "Growing",
    color: "sky",
  },
];

const scopeColors = {
  "Very High": "text-blue-700 bg-blue-50 border-blue-200",
  High: "text-green-700 bg-green-50 border-green-200",
  Steady: "text-amber-700 bg-amber-50 border-amber-200",
  Moderate: "text-orange-700 bg-orange-50 border-orange-200",
  Explosive: "text-purple-700 bg-purple-50 border-purple-200",
  Growing: "text-sky-700 bg-sky-50 border-sky-200",
};

const topColleges = [
  {
    rank: 1,
    name: "IIT Bombay",
    location: "Mumbai, Maharashtra",
    nirfRank: 3,
    jeeAdvCutoff: "Top 100",
    avgPackage: "₹22 LPA",
    highestPackage: "₹3.67 CR",
    seats: "~900",
    type: "IIT",
    established: 1958,
    notable: "Oldest IIT in western India, top placements",
  },
  {
    rank: 2,
    name: "IIT Delhi",
    location: "New Delhi",
    nirfRank: 2,
    jeeAdvCutoff: "Top 200",
    avgPackage: "₹21 LPA",
    highestPackage: "₹2.50 CR",
    seats: "~880",
    type: "IIT",
    established: 1961,
    notable: "Prime location, strongest industry ties",
  },
  {
    rank: 3,
    name: "IIT Madras",
    location: "Chennai, Tamil Nadu",
    nirfRank: 1,
    jeeAdvCutoff: "Top 100",
    avgPackage: "₹20 LPA",
    highestPackage: "₹1.20 CR",
    seats: "~850",
    type: "IIT",
    established: 1959,
    notable: "NIRF Rank #1, best research output",
  },
  {
    rank: 4,
    name: "IIT Kanpur",
    location: "Kanpur, Uttar Pradesh",
    nirfRank: 4,
    jeeAdvCutoff: "Top 250",
    avgPackage: "₹19 LPA",
    highestPackage: "₹1.42 CR",
    seats: "~830",
    type: "IIT",
    established: 1959,
    notable: "Pioneered CS education in India",
  },
  {
    rank: 5,
    name: "BITS Pilani",
    location: "Pilani, Rajasthan",
    nirfRank: 26,
    jeeAdvCutoff: "BITSAT 320+",
    avgPackage: "₹15 LPA",
    highestPackage: "₹1.50 CR",
    seats: "~2,000",
    type: "Deemed",
    established: 1964,
    notable: "Best private engineering — flexible dual degrees",
  },
  {
    rank: 6,
    name: "NIT Trichy",
    location: "Tiruchirappalli, Tamil Nadu",
    nirfRank: 9,
    jeeAdvCutoff: "JEE Main 97%ile+",
    avgPackage: "₹11 LPA",
    highestPackage: "₹64 LPA",
    seats: "~960",
    type: "NIT",
    established: 1964,
    notable: "Best NIT, strong campus placements",
  },
  {
    rank: 7,
    name: "VIT Vellore",
    location: "Vellore, Tamil Nadu",
    nirfRank: 11,
    jeeAdvCutoff: "VITEEE / JEE Main",
    avgPackage: "₹8 LPA",
    highestPackage: "₹44 LPA",
    seats: "~5,000",
    type: "Private",
    established: 1984,
    notable: "Largest private engineering intake, global MoUs",
  },
  {
    rank: 8,
    name: "SRM Institute",
    location: "Chennai, Tamil Nadu",
    nirfRank: 34,
    jeeAdvCutoff: "SRMJEEE / JEE Main",
    avgPackage: "₹6 LPA",
    highestPackage: "₹40 LPA",
    seats: "~7,000",
    type: "Private",
    established: 1985,
    notable: "Massive intake, good industry connections",
  },
];

const typeColors = {
  IIT: "bg-blue-900 text-white",
  NIT: "bg-green-800 text-white",
  Deemed: "bg-purple-800 text-white",
  Private: "bg-orange-700 text-white",
};

const entranceExams = [
  {
    exam: "JEE Main",
    full: "Joint Entrance Exam – Main",
    conducted: "NTA",
    attempts: "2 per year (Jan & Apr)",
    syllabus: "Physics, Chemistry, Mathematics (Class 11–12)",
    totalMarks: "300",
    mode: "CBT (Online)",
    forColleges: "NITs, IIITs, GFTIs, State Colleges",
    cutoff: "Percentile-based (75–99.99%ile)",
    registration: "₹650–₹1,300",
    icon: "📐",
    color: "blue",
  },
  {
    exam: "JEE Advanced",
    full: "Joint Entrance Exam – Advanced",
    conducted: "IITs (Rotating)",
    attempts: "2 (must clear JEE Main first)",
    syllabus: "PCM — deeper than Main, problem-solving focus",
    totalMarks: "360",
    mode: "CBT (Online)",
    forColleges: "23 IITs only",
    cutoff: "Rank-based (Top 2,50,000 from Main)",
    registration: "₹1,400–₹2,800",
    icon: "🏛️",
    color: "indigo",
  },
  {
    exam: "BITSAT",
    full: "BITS Admission Test",
    conducted: "BITS Pilani",
    attempts: "Once per year (May–Jun)",
    syllabus: "PCM + English + Logical Reasoning",
    totalMarks: "390",
    mode: "CBT (Online)",
    forColleges: "BITS Pilani, Goa, Hyderabad",
    cutoff: "320+ for CSE Pilani",
    registration: "₹3,400",
    icon: "🎯",
    color: "purple",
  },
  {
    exam: "VITEEE",
    full: "VIT Engineering Entrance Exam",
    conducted: "VIT University",
    attempts: "Once per year (Apr–May)",
    syllabus: "PCM/PCB + Aptitude + English",
    totalMarks: "125",
    mode: "CBT (Online)",
    forColleges: "VIT Vellore, Chennai, Bhopal, AP",
    cutoff: "Rank 1–50,000 for top branches",
    registration: "₹1,250",
    icon: "🖥️",
    color: "green",
  },
  {
    exam: "MHT CET",
    full: "Maharashtra Common Entrance Test",
    conducted: "State CET Cell, Maharashtra",
    attempts: "Once per year (Apr–May)",
    syllabus: "PCM (based on Class 12 syllabus)",
    totalMarks: "200",
    mode: "CBT (Online)",
    forColleges: "Maharashtra state colleges, COEP, VJTI",
    cutoff: "Percentile 90–99.99%ile",
    registration: "₹800",
    icon: "🗺️",
    color: "orange",
  },
  {
    exam: "COMEDK UGET",
    full: "Consortium of Medical & Engineering Colleges Karnataka",
    conducted: "COMEDK",
    attempts: "Once per year (May)",
    syllabus: "Physics, Chemistry, Mathematics",
    totalMarks: "180",
    mode: "CBT (Online)",
    forColleges: "160+ Karnataka private colleges",
    cutoff: "Rank-based",
    registration: "₹1,800",
    icon: "📚",
    color: "red",
  },
];

const examColors = {
  blue: "border-blue-200 bg-blue-50",
  indigo: "border-indigo-200 bg-indigo-50",
  purple: "border-purple-200 bg-purple-50",
  green: "border-green-200 bg-green-50",
  orange: "border-orange-200 bg-orange-50",
  red: "border-red-200 bg-red-50",
};

const examAccents = {
  blue: "text-blue-700",
  indigo: "text-indigo-700",
  purple: "text-purple-700",
  green: "text-green-700",
  orange: "text-orange-700",
  red: "text-red-700",
};

const feeStructure = [
  {
    type: "IITs",
    annual: "₹2.2 – ₹2.5 Lakh",
    total4yr: "₹8.8 – ₹10 Lakh",
    hostel: "₹75,000/year",
    scholarship: "Full SC/ST/EWS fee waiver",
    note: "Most affordable for rank holders",
  },
  {
    type: "NITs",
    annual: "₹1.2 – ₹1.5 Lakh (Home State) / ₹1.6–2 Lakh (Other State)",
    total4yr: "₹5 – ₹8 Lakh",
    hostel: "₹50,000–₹80,000/year",
    scholarship: "Merit + Need-based available",
    note: "Highly affordable with great ROI",
  },
  {
    type: "BITS Pilani",
    annual: "₹5.5 – ₹6.2 Lakh",
    total4yr: "₹22 – ₹25 Lakh",
    hostel: "₹1.2 Lakh/year",
    scholarship: "Merit scholarships available",
    note: "Premium private, high placement",
  },
  {
    type: "VIT / SRM (Top Private)",
    annual: "₹2 – ₹3.5 Lakh",
    total4yr: "₹8 – ₹14 Lakh",
    hostel: "₹90,000–₹1.5 Lakh/year",
    scholarship: "Performance based",
    note: "Large intake, good for CSE/ECE",
  },
  {
    type: "State Govt Colleges",
    annual: "₹30,000 – ₹1 Lakh",
    total4yr: "₹1.2 – ₹4 Lakh",
    hostel: "₹30,000–₹50,000/year",
    scholarship: "State + Central schemes",
    note: "Best value — varies widely by state",
  },
  {
    type: "Average Private Colleges",
    annual: "₹1 – ₹2.5 Lakh",
    total4yr: "₹4 – ₹10 Lakh",
    hostel: "₹60,000–₹1 Lakh/year",
    scholarship: "Limited",
    note: "Research placement track record carefully",
  },
];

const eligibility = [
  {
    icon: "📋",
    title: "Minimum Qualification",
    points: [
      "10+2 passed or appearing from recognised board",
      "Physics & Mathematics as compulsory subjects",
      "Chemistry / Biotechnology / Biology / Technical Vocational as 3rd subject",
      "Minimum 75% aggregate (65% for SC/ST)",
    ],
  },
  {
    icon: "🎂",
    title: "Age Criteria",
    points: [
      "General: Born on or after 1st Oct 2002 (for JEE 2026)",
      "SC/ST/PwD: 5-year relaxation",
      "No upper age limit for most state exams",
      "Check each exam notification for the exact cutoff",
    ],
  },
  {
    icon: "🔁",
    title: "Number of Attempts",
    points: [
      "JEE Main: Maximum 3 consecutive years from passing 12th",
      "JEE Advanced: Maximum 2 attempts in 2 consecutive years",
      "BITSAT: Only 1 attempt per year",
      "State exams: Varies — typically unlimited attempts",
    ],
  },
  {
    icon: "📊",
    title: "Subject-wise Marks",
    points: [
      "Physics: Strong fundamentals (Mechanics, Electrodynamics, Optics)",
      "Chemistry: Organic, Inorganic & Physical",
      "Mathematics: Calculus, Algebra, Coordinate Geometry, Trigonometry",
      "Class 12 board marks count for JEE Main eligibility",
    ],
  },
];

const counsellingProcess = [
  {
    step: "01",
    title: "Profile Assessment",
    desc: "We evaluate your 10+2 marks, entrance exam rank, category, preferred branch, budget, and target college tier to map your realistic options.",
    icon: <FiUsers className="text-blue-600 text-xl" />,
  },
  {
    step: "02",
    title: "College Shortlisting",
    desc: "Based on your JEE/State exam rank and preferences, we shortlist 8–12 colleges across IITs, NITs, private and state colleges with honest chance percentages.",
    icon: <FiBookOpen className="text-blue-600 text-xl" />,
  },
  {
    step: "03",
    title: "Seat Matrix Analysis",
    desc: "We study opening/closing ranks from previous years, category-wise seats, and home-state vs other-state seats to find optimal choices for every round.",
    icon: <FiAward className="text-blue-600 text-xl" />,
  },
  {
    step: "04",
    title: "JoSAA / CSAB Guidance",
    desc: "Step-by-step guidance through JoSAA rounds (6 rounds), CSAB special rounds, and state counselling (MHT CET, KCET, etc.) for maximum seat security.",
    icon: <FiCheck className="text-blue-600 text-xl" />,
  },
  {
    step: "05",
    title: "Document Verification",
    desc: "Checklist-driven document preparation — category certificate, domicile, migration, medical certificate, gap certificate — so no reporting day surprises.",
    icon: <FiBookOpen className="text-blue-600 text-xl" />,
  },
  {
    step: "06",
    title: "Post-Admission Support",
    desc: "Branch change strategy, back-out options, hostel guidance, and academic support connections in the first semester so you start strong.",
    icon: <FiPhone className="text-blue-600 text-xl" />,
  },
];

const scholarships = [
  {
    name: "Central Sector Scholarship",
    by: "Ministry of Education",
    amount: "₹10,000–₹20,000/year",
    eligibility: "Top 20% in 12th board + family income < ₹8 LPA",
    type: "Central Govt",
  },
  {
    name: "AICTE Pragati Scholarship",
    by: "AICTE",
    amount: "₹30,000/year",
    eligibility: "Girl students in technical education, income < ₹8 LPA",
    type: "Central Govt",
  },
  {
    name: "Post Matric SC/ST Scholarship",
    by: "State + Central Govt",
    amount: "Full fee + maintenance allowance",
    eligibility: "SC/ST category students in AICTE-approved colleges",
    type: "Category",
  },
  {
    name: "HDFC Badhte Qadam",
    by: "HDFC Bank",
    amount: "₹75,000/year",
    eligibility: "Family income < ₹5 LPA, good academics",
    type: "Private",
  },
  {
    name: "Reliance Foundation Scholarship",
    by: "Reliance Foundation",
    amount: "₹4 Lakh (full course)",
    eligibility: "Undergraduate STEM students, merit-cum-means",
    type: "Private",
  },
  {
    name: "Merit-Cum-Means (IITs/NITs)",
    by: "Institute",
    amount: "Full/partial tuition waiver",
    eligibility: "Family income < ₹5 LPA, in-institute merit",
    type: "Institute",
  },
];

const whyUs = [
  {
    icon: "🎯",
    title: "Rank-specific shortlisting",
    desc: "We build your college list around your actual rank and category — not generic advice. Every shortlist is backed by 3 years of opening and closing rank data.",
  },
  {
    icon: "📊",
    title: "Round-by-round JoSAA strategy",
    desc: "Most students lose seats by filling choices wrong. Our counsellors sit with you through every JoSAA round to maximise your options at each stage.",
  },
  {
    icon: "🏦",
    title: "Budget-matching college options",
    desc: "From near-zero government seats to premium private colleges — we find the right college at the right cost for every family's financial situation.",
  },
  {
    icon: "📁",
    title: "Zero document surprises",
    desc: "Category, domicile, income, migration — every document is checked weeks before reporting day so you never lose a seat over a missing certificate.",
  },
  {
    icon: "🔄",
    title: "Branch-change roadmap",
    desc: "If you want to switch from ME to CSE in year 2, we lay out exactly what CGPA you need and which colleges allow it — before you even join.",
  },
  {
    icon: "🤝",
    title: "One counsellor, start to finish",
    desc: "The expert who assessed your profile guides you through shortlisting, counselling, and document submission. No handoffs to juniors.",
  },
];

const faqs = [
  {
    q: "What is the minimum percentage needed for engineering admission?",
    a: "For JEE Main, you need minimum 75% aggregate in PCM in 12th (65% for SC/ST/PwD). For most private colleges and state exams, the minimum is 45–60% in PCM. Check the specific exam notification for the exact cutoff each year.",
  },
  {
    q: "What is the difference between JEE Main and JEE Advanced?",
    a: "JEE Main qualifies you for NITs, IIITs and state colleges. JEE Advanced (attempted after qualifying JEE Main) is the gateway exclusively to the 23 IITs. JEE Advanced is significantly harder and tests deeper problem-solving. You can attempt JEE Main up to 3 years; JEE Advanced a maximum of 2 times.",
  },
  {
    q: "How many rounds does JoSAA counselling have?",
    a: "JoSAA typically runs 6 rounds for IITs, NITs, IIITs and GFTIs. After JoSAA, CSAB conducts 2 Special Rounds for remaining vacant seats in NITs. State counsellings (MHT CET, KCET, etc.) run separately and may have 3–5 rounds.",
  },
  {
    q: "Can I get a good engineering college without JEE?",
    a: "Yes. BITSAT for BITS Pilani, VITEEE for VIT, SRMJEEE for SRM, state-level exams like MHT CET, KCET, OJEE and many private college entrance exams don't require JEE. Many excellent colleges accept 12th marks directly or via their own tests.",
  },
  {
    q: "Which engineering branch has the best placement scope?",
    a: "CSE (Computer Science) consistently has the highest packages — average ₹8–15 LPA at good colleges, with top offers at ₹40–50 LPA at IITs. AI/ML is close behind. ECE and EEE have strong placements in product companies. Civil and Mechanical have steady demand in core and government sectors.",
  },
  {
    q: "Is there a fee waiver for SC/ST students at IITs?",
    a: "Yes. SC and ST students at IITs pay zero tuition fee. At NITs, SC/ST students from economically weaker backgrounds also get full or partial fee waivers under government scholarship schemes. Post-Matric scholarship covers maintenance allowance on top of this.",
  },
  {
    q: "What documents are needed for JoSAA counselling?",
    a: "You need: 10th marksheet, 12th marksheet & certificate, JEE scorecard, Category certificate (if applicable), PwD certificate (if applicable), Domicile certificate, Passport-size photos, ID proof (Aadhaar), and a Medical fitness certificate. Our team prepares a full checklist with you.",
  },
  {
    q: "How can Capton Visa Point help with engineering admissions?",
    a: "We provide rank-based college shortlisting with opening/closing rank data, step-by-step JoSAA / state counselling guidance, document preparation support, branch-change strategy, and scholarship identification — all with a single dedicated counsellor from start to seat-allotment.",
  },
];

/* ─── component ──────────────────────────────────────────────────────────────── */

const EngineeringIndia = () => {
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeExam, setActiveExam] = useState(0);
  const formRef = useRef(null);

  const scrollToForm = () =>
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="bg-white text-slate-900">
      <SEO
        title="Engineering Admissions in India | IIT, NIT, BITS, Private Colleges | Capton Visa Point"
        description="Expert engineering college admission guidance in India — JEE Main, JEE Advanced, BITSAT, JoSAA counselling, top IIT/NIT shortlisting, fees, scholarships and branch selection. Free profile evaluation."
        keywords="engineering admissions India, JEE Main counselling, JEE Advanced guidance, IIT admission, NIT admission, JoSAA counselling help, engineering college fees India, best engineering colleges India, BITS Pilani admission, engineering branch selection"
        canonicalPath="/engineering"
      />

      <style>{`
        @keyframes floatUp { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        .float-anim { animation: floatUp 4s ease-in-out infinite; }
        .float-anim-2 { animation: floatUp 5s ease-in-out infinite 1s; }
        .float-anim-3 { animation: floatUp 4.5s ease-in-out infinite 2s; }
        .cvp-dots { background-image: radial-gradient(rgba(255,255,255,.14) 1px, transparent 1px); background-size: 26px 26px; }
        .stripe-bg { background-image: repeating-linear-gradient(-45deg, transparent, transparent 4px, rgba(255,255,255,.04) 4px, rgba(255,255,255,.04) 8px); }
      `}</style>

      {/* ══════════ HERO ══════════ */}
      <section
        className="relative overflow-hidden text-white"
        style={{
          background:
            "linear-gradient(145deg,#0c1a4b 0%,#0F172A 55%,#020617 100%)",
        }}
      >
        {/* dot grid overlay */}
        <div className="absolute inset-0 cvp-dots opacity-60" />
        {/* amber glow */}
        <div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle,rgba(251,146,60,.22),transparent 65%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle,rgba(59,130,246,.18),transparent 65%)",
          }}
        />

        <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left — copy */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              <Eyebrow dark>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                Engineering Admissions in India
              </Eyebrow>

              <h1 className="text-[clamp(34px,5vw,62px)] font-extrabold leading-[1.04] tracking-[-0.04em] mb-6">
                Your IIT, NIT&nbsp;&amp;&nbsp;Top&nbsp;College{" "}
                <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                  Admission Expert
                </span>
              </h1>
              <p className="text-[clamp(16px,1.8vw,19px)] leading-[1.65] text-white/75 mb-8 max-w-[50ch]">
                From JEE rank to final seat — we guide you through shortlisting,
                JoSAA counselling, fees, scholarships, and documents. One
                counsellor. Zero confusion.
              </p>

              {/* trust pills */}
              <div className="flex flex-wrap gap-3 mb-8">
                {[
                  "✓ Free Profile Evaluation",
                  "✓ JEE Main & Advanced Guidance",
                  "✓ JoSAA Round Strategy",
                  "✓ State Counselling Help",
                ].map((t) => (
                  <span
                    key={t}
                    className="text-[13px] font-semibold text-white/80 bg-white/[0.08] border border-white/[0.14] px-3 py-1.5 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={scrollToForm}
                  className="inline-flex items-center gap-2 px-8 py-[17px] rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 text-slate-900 font-bold text-[16px] tracking-tight shadow-[0_8px_28px_rgba(251,146,60,.40)] hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(251,146,60,.50)] transition-all"
                >
                  Get Free Counselling
                  <FiArrowRight />
                </button>
                <a
                  href="https://wa.me/919914773125?text=Hi, I need engineering admission counselling in India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-[17px] rounded-xl border-[1.5px] border-white/20 bg-white/[0.07] text-white font-bold text-[16px] hover:bg-white/[0.14] hover:border-white/40 transition-all"
                >
                  WhatsApp Us
                </a>
              </div>
            </motion.div>

            {/* Right — hero image with floating stat cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative hidden lg:block"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,.55)] border border-white/10">
                <img
                  src="/engineering/hero-bg.jpg"
                  alt="IIT campus — engineering admissions"
                  className="w-full h-[420px] object-cover object-center"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.parentNode.style.background =
                      "linear-gradient(135deg,#1e3a8a,#1e40af)";
                    e.target.parentNode.style.minHeight = "420px";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
              </div>

              {/* Floating stat cards */}
              <div className="absolute -top-5 -left-8 float-anim">
                <div className="bg-white rounded-2xl shadow-xl px-5 py-3 flex items-center gap-3">
                  <span className="text-2xl">🏛️</span>
                  <div>
                    <p className="text-xs text-slate-400 font-semibold">
                      NIRF #1
                    </p>
                    <p className="text-sm font-extrabold text-slate-800">
                      IIT Madras
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 -right-6 float-anim-2">
                <div className="bg-white rounded-2xl shadow-xl px-5 py-3 flex items-center gap-3">
                  <span className="text-2xl">🎓</span>
                  <div>
                    <p className="text-xs text-slate-400 font-semibold">
                      Success Rate
                    </p>
                    <p className="text-sm font-extrabold text-slate-800">
                      98% Admissions
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute top-1/2 -right-10 -translate-y-1/2 float-anim-3">
                <div className="bg-gradient-to-br from-blue-700 to-blue-800 text-white rounded-2xl shadow-xl px-5 py-3">
                  <p className="text-xs text-blue-200 font-semibold">
                    Avg Package
                  </p>
                  <p className="text-sm font-extrabold">₹22 LPA @ IITs</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-14 pt-8 border-t border-white/[0.12]">
            {stats.map((s) => (
              <div
                key={s.label}
                className="relative overflow-hidden bg-white/[0.06] border border-white/[0.1] rounded-2xl py-5 pl-5 pr-4"
              >
                <span
                  className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl ${s.bar}`}
                />
                <p className="text-[clamp(24px,3vw,34px)] font-extrabold tracking-tight text-white">
                  {s.value}
                </p>
                <p className="text-[13px] text-white/60 font-medium mt-0.5">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ ELIGIBILITY ══════════ */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <SectionHead
            eyebrow="Eligibility Criteria"
            title="Who Can Apply for"
            accent="B.Tech / B.E. Admissions?"
            lede="A clear breakdown of marks, age limits, attempts, and subject requirements — so you know exactly where you stand."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {eligibility.map((el, i) => (
              <motion.div
                key={el.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <div className="text-3xl mb-4">{el.icon}</div>
                <h3 className="text-[16px] font-extrabold text-slate-900 mb-3 tracking-tight">
                  {el.title}
                </h3>
                <ul className="space-y-2">
                  {el.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-[13.5px] text-slate-600 leading-snug"
                    >
                      <span className="mt-[3px] w-4 h-4 shrink-0 rounded-full bg-blue-100 text-blue-700 grid place-items-center text-[9px] font-extrabold">
                        ✓
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ ENTRANCE EXAMS ══════════ */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <SectionHead
            eyebrow="Entrance Examinations"
            title="Every Exam You Need"
            accent="to Know About"
            lede="JEE to state CETs — a complete breakdown of eligibility, syllabus, cutoffs and colleges for each major engineering entrance exam."
          />

          {/* Exam tab switcher */}
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {entranceExams.map((ex, i) => (
              <button
                key={ex.exam}
                onClick={() => setActiveExam(i)}
                className={`px-4 py-2 rounded-xl text-[13px] font-bold transition-all border ${
                  activeExam === i
                    ? "bg-blue-800 text-white border-blue-800 shadow-lg"
                    : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
                }`}
              >
                {ex.exam}
              </button>
            ))}
          </div>

          {/* Active exam detail card */}
          {entranceExams.map((ex, i) =>
            activeExam === i ? (
              <motion.div
                key={ex.exam}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-3xl border-2 p-6 sm:p-10 ${examColors[ex.color]}`}
              >
                <div className="grid lg:grid-cols-[1fr_1fr] gap-8">
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <span className="text-4xl">{ex.icon}</span>
                      <div>
                        <h3
                          className={`text-[22px] font-extrabold tracking-tight ${examAccents[ex.color]}`}
                        >
                          {ex.exam}
                        </h3>
                        <p className="text-slate-500 text-sm">{ex.full}</p>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {[
                        { label: "Conducted By", value: ex.conducted },
                        { label: "Attempts", value: ex.attempts },
                        { label: "Total Marks", value: ex.totalMarks },
                        { label: "Mode", value: ex.mode },
                        { label: "Registration Fee", value: ex.registration },
                        { label: "Cutoff", value: ex.cutoff },
                      ].map(({ label, value }) => (
                        <div
                          key={label}
                          className="bg-white rounded-xl p-3 border border-slate-200"
                        >
                          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
                            {label}
                          </p>
                          <p className="text-[14px] font-bold text-slate-800">
                            {value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white rounded-xl p-4 border border-slate-200">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Syllabus
                      </p>
                      <p className="text-[14px] text-slate-700 leading-relaxed">
                        {ex.syllabus}
                      </p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-slate-200">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        Colleges Through This Exam
                      </p>
                      <p className="text-[14px] text-slate-700 leading-relaxed">
                        {ex.forColleges}
                      </p>
                    </div>
                    <button
                      onClick={scrollToForm}
                      className={`w-full py-3.5 rounded-xl font-bold text-sm text-white transition-all hover:-translate-y-0.5 ${
                        ex.color === "blue"
                          ? "bg-blue-800"
                          : ex.color === "indigo"
                            ? "bg-indigo-800"
                            : ex.color === "purple"
                              ? "bg-purple-800"
                              : ex.color === "green"
                                ? "bg-green-800"
                                : ex.color === "orange"
                                  ? "bg-orange-700"
                                  : "bg-red-800"
                      }`}
                    >
                      Get Guidance for {ex.exam} →
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : null,
          )}
        </div>
      </section>

      {/* ══════════ TOP COLLEGES ══════════ */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <SectionHead
            eyebrow="Top Engineering Colleges"
            title="India's Best Engineering"
            accent="Institutions"
            lede="Ranked by NIRF, placement track record, and academic excellence — with real cutoffs, fees, and average packages."
          />

          {/* Campus life image */}
          <div className="relative rounded-3xl overflow-hidden mb-10 shadow-xl">
            <img
              src="/engineering/iit-building.jpg"
              alt="IIT campus — premier engineering institution"
              className="w-full h-48 sm:h-64 object-cover object-center"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-transparent flex items-center px-8 sm:px-14">
              <div className="text-white max-w-lg">
                <p className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-2">
                  Ranked #1 by NIRF
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                  IIT Madras — The Gold Standard
                </h3>
                <p className="text-white/70 text-sm mt-2">
                  ₹20 LPA avg package · ₹1.2 CR highest offer · Est. 1959
                </p>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl shadow-lg border border-slate-200">
            <table className="w-full text-sm min-w-[800px]">
              <thead>
                <tr className="bg-gradient-to-r from-slate-900 to-blue-900 text-white">
                  <th className="px-5 py-4 text-left font-bold text-xs uppercase tracking-wide">
                    #
                  </th>
                  <th className="px-5 py-4 text-left font-bold text-xs uppercase tracking-wide">
                    College
                  </th>
                  <th className="px-5 py-4 text-left font-bold text-xs uppercase tracking-wide">
                    Type
                  </th>
                  <th className="px-5 py-4 text-left font-bold text-xs uppercase tracking-wide">
                    NIRF
                  </th>
                  <th className="px-5 py-4 text-left font-bold text-xs uppercase tracking-wide">
                    Cutoff
                  </th>
                  <th className="px-5 py-4 text-left font-bold text-xs uppercase tracking-wide">
                    Avg. Package
                  </th>
                  <th className="px-5 py-4 text-left font-bold text-xs uppercase tracking-wide">
                    Highest Pkg
                  </th>
                  <th className="px-5 py-4 text-left font-bold text-xs uppercase tracking-wide">
                    Seats ~
                  </th>
                </tr>
              </thead>
              <tbody>
                {topColleges.map((col, i) => (
                  <tr
                    key={col.name}
                    className={`border-t border-slate-100 transition-colors hover:bg-blue-50/50 ${i % 2 === 0 ? "bg-white" : "bg-slate-50/60"}`}
                  >
                    <td className="px-5 py-4">
                      <span className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 font-bold text-xs grid place-items-center">
                        {col.rank}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-extrabold text-slate-900 text-[14px]">
                        {col.name}
                      </p>
                      <p className="text-slate-400 text-[11px] flex items-center gap-1 mt-0.5">
                        📍 {col.location}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${typeColors[col.type]}`}
                      >
                        {col.type}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-bold text-slate-700">
                      #{col.nirfRank}
                    </td>
                    <td className="px-5 py-4 text-slate-600 text-[13px]">
                      {col.jeeAdvCutoff}
                    </td>
                    <td className="px-5 py-4">
                      <span className="font-bold text-green-700">
                        {col.avgPackage}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="font-bold text-blue-700">
                        {col.highestPackage}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{col.seats}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-center text-xs text-slate-400 mt-3">
            * Data based on 2023–24 placement reports and official NIRF
            rankings. Packages vary by branch.
          </p>
        </div>
      </section>

      {/* ══════════ BRANCHES ══════════ */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <SectionHead
            eyebrow="Engineering Branches"
            title="Choose the Right"
            accent="Branch for You"
            lede="Scope, average packages, and career trajectories for every major engineering discipline available in India."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {branches.map((br, i) => (
              <motion.div
                key={br.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all"
              >
                <div className="bg-gradient-to-br from-slate-900 to-blue-950 p-5 text-white">
                  <div className="text-3xl mb-3">{br.icon}</div>
                  <h3 className="font-extrabold text-[14px] leading-snug">
                    {br.name}
                  </h3>
                  <p className="text-[10px] text-blue-300 font-bold mt-0.5 uppercase tracking-wider">
                    {br.short}
                  </p>
                </div>
                <div className="p-4 space-y-3">
                  <p className="text-[12.5px] text-slate-500 leading-snug">
                    {br.desc}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                        Avg Package
                      </p>
                      <p className="text-[14px] font-extrabold text-green-700">
                        {br.avgPackage}
                      </p>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${scopeColors[br.scope]}`}
                    >
                      {br.scope} Scope
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ FEE STRUCTURE ══════════ */}
      <section
        className="relative py-16 sm:py-24 text-white overflow-hidden"
        style={{
          background: "linear-gradient(150deg,#172554 0%,#0F172A 100%)",
        }}
      >
        <div className="absolute inset-0 cvp-dots opacity-40" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8">
          <SectionHead
            eyebrow="Fee Structure"
            dark
            title="Engineering College"
            accent="Fees in India"
            lede="A realistic breakdown of annual tuition, hostel charges, and scholarship availability across every college tier."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {feeStructure.map((f, i) => (
              <motion.div
                key={f.type}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-white/[0.07] border border-white/[0.12] rounded-2xl p-6 hover:bg-white/[0.11] transition-all"
              >
                <h3 className="text-[15px] font-extrabold text-white mb-4 pb-3 border-b border-white/10">
                  {f.type}
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-[9px] uppercase tracking-wider font-bold text-white/40 mb-0.5">
                      Annual Tuition
                    </p>
                    <p className="text-[15px] font-bold text-amber-400">
                      {f.annual}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-wider font-bold text-white/40 mb-0.5">
                      4-Year Total
                    </p>
                    <p className="text-[14px] font-bold text-white">
                      {f.total4yr}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-wider font-bold text-white/40 mb-0.5">
                      Hostel
                    </p>
                    <p className="text-[13px] text-white/70">{f.hostel}</p>
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-wider font-bold text-white/40 mb-0.5">
                      Scholarship
                    </p>
                    <p className="text-[13px] text-white/70">{f.scholarship}</p>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10">
                  <p className="text-[11px] text-blue-300 font-semibold">
                    💡 {f.note}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ COUNSELLING PROCESS ══════════ */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <SectionHead
            eyebrow="Our Process"
            title="How We Guide You"
            accent="Step by Step"
            lede="From your first call to final seat-allotment confirmation — every step mapped out and executed with you."
          />

          <div className="relative max-w-3xl mx-auto">
            {/* vertical spine */}
            <div className="hidden md:block absolute left-[27px] top-8 bottom-8 w-0.5 bg-gradient-to-b from-blue-700 via-blue-300 to-blue-100" />

            <div className="space-y-5">
              {counsellingProcess.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex gap-5 items-start"
                >
                  {/* step circle */}
                  <div className="relative z-10 flex-shrink-0 w-14 h-14 rounded-full bg-blue-700 text-white flex flex-col items-center justify-center shadow-lg shadow-blue-700/30">
                    <span className="text-[9px] font-extrabold uppercase tracking-wide opacity-70">
                      Step
                    </span>
                    <span className="text-[17px] font-extrabold leading-none">
                      {step.step}
                    </span>
                  </div>
                  {/* card */}
                  <div className="flex-1 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all">
                    <div className="flex items-center gap-2 mb-2">
                      {step.icon}
                      <h3 className="font-extrabold text-slate-900 text-[15px]">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-[14px] text-slate-500 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA under process */}
          <div className="mt-12 text-center">
            <button
              onClick={scrollToForm}
              className="inline-flex items-center gap-2 px-8 py-[17px] rounded-xl bg-blue-800 text-white font-bold text-[16px] shadow-lg shadow-blue-800/30 hover:-translate-y-0.5 hover:shadow-xl transition-all"
            >
              Start My Counselling Now <FiArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* ══════════ SCHOLARSHIPS ══════════ */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <SectionHead
            eyebrow="Scholarships & Aid"
            title="Don't Let Money Stop"
            accent="Your Dream"
            lede="Government, category-based, and private scholarships that can cut your engineering cost dramatically — some to zero."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {scholarships.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                      s.type === "Central Govt"
                        ? "bg-blue-100 text-blue-700"
                        : s.type === "Category"
                          ? "bg-purple-100 text-purple-700"
                          : s.type === "Institute"
                            ? "bg-green-100 text-green-700"
                            : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {s.type}
                  </span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-[15px] mb-1">
                  {s.name}
                </h3>
                <p className="text-[11px] text-slate-400 font-semibold mb-3">
                  By {s.by}
                </p>
                <div className="bg-green-50 border border-green-200 rounded-xl px-3 py-2 mb-3">
                  <p className="text-[10px] text-green-600 font-bold uppercase tracking-wide">
                    Amount
                  </p>
                  <p className="text-[14px] font-extrabold text-green-800">
                    {s.amount}
                  </p>
                </div>
                <p className="text-[12.5px] text-slate-500 leading-snug">
                  <span className="font-bold text-slate-600">Eligibility:</span>{" "}
                  {s.eligibility}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ WHY US ══════════ */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-center">
            {/* Left image block */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/engineering/campus-life.jpg"
                  alt="Engineering students in India — lab and campus life"
                  className="w-full h-80 sm:h-96 object-cover object-center"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.parentNode.style.background =
                      "linear-gradient(135deg,#1e3a8a,#1e40af)";
                    e.target.parentNode.style.minHeight = "360px";
                  }}
                />
              </div>
              {/* overlay card */}
              <div className="absolute -bottom-6 -right-4 bg-white rounded-2xl shadow-xl p-5 max-w-[200px] border border-slate-100">
                <p className="text-[11px] text-slate-400 font-bold uppercase mb-1">
                  Students Helped
                </p>
                <p className="text-3xl font-extrabold text-blue-800">5,000+</p>
                <p className="text-[12px] text-slate-500 mt-0.5">
                  Got their dream seat with us
                </p>
              </div>
            </div>

            {/* Right content */}
            <div>
              <Eyebrow>Why Capton Visa Point</Eyebrow>
              <h2 className="text-[clamp(26px,3.5vw,42px)] font-extrabold leading-[1.1] tracking-tight text-slate-900 mb-4">
                Guidance built around{" "}
                <span className="text-blue-700">your rank</span>,{" "}
                <span className="text-amber-600">your budget</span>,{" "}
                <span className="text-green-700">your career</span>.
              </h2>
              <p className="text-[15px] text-slate-500 leading-relaxed mb-8">
                Not a generic counsellor. A specialist who understands JoSAA
                seat matrices, state counselling rounds, and every scholarship
                you qualify for.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {whyUs.map((w, i) => (
                  <motion.div
                    key={w.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="flex gap-3"
                  >
                    <div className="text-2xl shrink-0 mt-0.5">{w.icon}</div>
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-[14px] mb-0.5">
                        {w.title}
                      </h3>
                      <p className="text-[12.5px] text-slate-500 leading-snug">
                        {w.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ FAQ ══════════ */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[900px] mx-auto px-5 sm:px-8">
          <SectionHead
            eyebrow="Questions"
            title="Before You Call"
            accent="Us"
            lede="The most common questions from students and parents about engineering admissions in India — answered honestly."
          />
          <div className="space-y-2.5">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  activeFaq === i
                    ? "border-blue-600 shadow-[0_2px_12px_rgba(37,99,235,.12)]"
                    : "border-slate-200 bg-white"
                }`}
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full flex items-start justify-between px-5 py-[18px] text-left"
                  aria-expanded={activeFaq === i}
                >
                  <span className="font-bold text-slate-900 text-[15.5px] tracking-tight pr-4 leading-snug">
                    {faq.q}
                  </span>
                  <span className="text-[22px] text-amber-500 font-light shrink-0 leading-none mt-0.5">
                    {activeFaq === i ? "−" : "+"}
                  </span>
                </button>
                {activeFaq === i && (
                  <div className="px-5 pb-5 text-[14.5px] text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ FINAL CTA ══════════ */}
      <section
        className="relative overflow-hidden py-16 sm:py-24 text-white text-center"
        style={{
          background: "linear-gradient(150deg,#1e3a8a 0%,#0F172A 100%)",
        }}
      >
        <div className="absolute inset-0 cvp-dots opacity-50" />
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[500px] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle,rgba(251,146,60,.18),transparent 60%)",
          }}
        />
        <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8">
          <Eyebrow dark>Limited Seats — Book Now</Eyebrow>
          <h2 className="text-[clamp(28px,4.5vw,54px)] font-extrabold leading-[1.05] tracking-[-0.04em] mb-5">
            Your IIT / NIT Seat is{" "}
            <span className="text-amber-400">One Call Away.</span>
          </h2>
          <p className="text-[clamp(15px,1.6vw,18px)] text-white/70 max-w-[48ch] mx-auto mb-10 leading-relaxed">
            Free profile evaluation, JEE rank analysis, JoSAA choice-filling
            support, and scholarship identification — all in one session.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={scrollToForm}
              className="inline-flex items-center gap-2 px-8 py-[17px] rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 text-slate-900 font-bold text-[16px] shadow-[0_8px_28px_rgba(251,146,60,.40)] hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(251,146,60,.50)] transition-all"
            >
              Get Free Counselling <FiArrowRight />
            </button>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-[17px] rounded-xl border-[1.5px] border-white/20 bg-white/[0.07] text-white font-bold text-[16px] hover:bg-white/[0.14] hover:border-white/40 transition-all"
            >
              Talk to a Counsellor
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════ FORM ══════════ */}
      <EngineeringJobsForm ref={formRef} />
    </div>
  );
};

export default EngineeringIndia;
