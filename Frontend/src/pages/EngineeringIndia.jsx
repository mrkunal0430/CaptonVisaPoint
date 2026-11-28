import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiCheck,
  FiChevronDown,
  FiMapPin,
  FiTrendingUp,
  FiAward,
  FiBookOpen,
  FiUsers,
  FiPhone,
  FiStar,
  FiShield,
  FiZap,
} from "react-icons/fi";
import SEO from "../components/SEO";
import EngineeringJobsForm from "../components/forms/EngineeringJobsForm";
import { colleges } from "../data/engineeringCollegesData";

/* ─── Micro-components ──────────────────────────────────────────────────────── */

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
        className={`text-[clamp(15px,1.5vw,18px)] leading-relaxed max-w-[62ch] mx-auto ${
          dark ? "text-white/70" : "text-slate-500"
        }`}
      >
        {lede}
      </p>
    )}
  </div>
);

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const stagger = {
  show: { transition: { staggerChildren: 0.1 } },
};

/* ─── Static data ───────────────────────────────────────────────────────────── */

const stats = [
  { value: "5,000+", label: "Students Counselled", icon: FiUsers },
  { value: "98%", label: "Admission Success Rate", icon: FiAward },
  { value: `${colleges.length}`, label: "Partner Colleges", icon: FiBookOpen },
  { value: "15+", label: "Years of Expertise", icon: FiStar },
];

const entranceExams = [
  {
    name: "BITSAT",
    full: "Birla Institute of Technology and Science Admission Test",
    for: "BITS Pilani (Pilani / Goa / Hyderabad)",
    when: "May – June",
    cutoff: "280+ for CSE Pilani",
    color: "blue",
    icon: "🎯",
  },
  {
    name: "VITEEE",
    full: "VIT Engineering Entrance Examination",
    for: "VIT Vellore, Chennai, AP, Bhopal",
    when: "April – May",
    cutoff: "Top 20,000 for Cat-1 fees",
    color: "purple",
    icon: "⚡",
  },
  {
    name: "MET",
    full: "Manipal Entrance Test",
    for: "MIT Manipal, Jaipur, Bengaluru",
    when: "April – May",
    cutoff: "JEE Main also accepted",
    color: "orange",
    icon: "🏆",
  },
  {
    name: "SRMJEEE",
    full: "SRM Joint Engineering Entrance Exam",
    for: "SRM Chennai, Delhi-NCR, AP",
    when: "April – May",
    cutoff: "60% PCM in 12th min.",
    color: "red",
    icon: "🔬",
  },
  {
    name: "CUCET",
    full: "Chandigarh University Common Entrance Test",
    for: "Chandigarh University, Mohali",
    when: "March – May",
    cutoff: "Up to 100% scholarship possible",
    color: "sky",
    icon: "🌟",
  },
  {
    name: "LPUNEST",
    full: "LPU National Entrance & Scholarship Test",
    for: "Lovely Professional University",
    when: "Year-round",
    cutoff: "JEE Main also accepted",
    color: "indigo",
    icon: "💡",
  },
];

const whyPrivate = [
  {
    icon: FiShield,
    title: "No JoSAA Stress",
    desc: "Skip the anxiety of JEE Advanced and JoSAA counselling. Private college admissions are streamlined, transparent, and far less competitive.",
  },
  {
    icon: FiZap,
    title: "Management Quota Options",
    desc: "Even if exam scores aren't perfect, management and NRI quota seats ensure a path to premium private engineering education.",
  },
  {
    icon: FiTrendingUp,
    title: "Industry-Integrated Learning",
    desc: "Colleges like VIT, SRM, and LPU have labs from Amazon, Microsoft, Samsung, and IBM directly on campus — real skills from Day 1.",
  },
  {
    icon: FiAward,
    title: "NAAC A++ Accredited",
    desc: "VIT and MIT Manipal hold NAAC A++ — the highest accreditation in India. These are genuinely world-class institutions.",
  },
  {
    icon: FiUsers,
    title: "Global Placements",
    desc: "Top packages at BITS Pilani (₹70+ LPA), Thapar (₹50 LPA), MIT Manipal (₹54 LPA) — private college placements rival NITs.",
  },
  {
    icon: FiBookOpen,
    title: "Flexible Branches & Specialisations",
    desc: "CSE with AI/ML, Cybersecurity, Data Science, IoT — private colleges offer modern specialisations that government colleges rarely do.",
  },
];

const howWeHelp = [
  { step: "01", title: "Profile Evaluation", desc: "We assess your 12th marks, JEE score (if any), and preferences to map the best-fit colleges and branches." },
  { step: "02", title: "Exam Strategy", desc: "Get targeted coaching guidance for BITSAT, VITEEE, MET, SRMJEEE or any exam — we've cracked them all." },
  { step: "03", title: "College Shortlisting", desc: "We shortlist 3–5 colleges based on your budget, branch preference, and package expectations." },
  { step: "04", title: "Counselling & Forms", desc: "Expert support during choice filling, preference ordering, and fee category selection to maximise your chances." },
  { step: "05", title: "Scholarship Guidance", desc: "We identify every scholarship you qualify for — CUCET, LPUNEST, and college-specific waivers can cut fees by 50–100%." },
  { step: "06", title: "Admission & Beyond", desc: "From offer letter to hostel allocation and fee payment — we stay with you until you're settled on campus." },
];

const faqs = [
  {
    q: "Can I get into BITS Pilani through management quota?",
    a: "No — BITS Pilani has zero management quota. Admission is 100% merit-based via BITSAT. However, top board rank holders (Rank 1 in state/central boards) get direct admission.",
  },
  {
    q: "Which private college gives the best placements?",
    a: "BITS Pilani leads with an average package of ₹17 LPA and highest of ₹70+ LPA. Thapar (₹12 LPA avg) and MIT Manipal (₹10 LPA avg) also have excellent placement records. VIT places 5,000+ students annually with packages up to ₹88 LPA.",
  },
  {
    q: "Is JEE Main mandatory for private colleges?",
    a: "No. Each college has its own entrance exam (BITSAT, VITEEE, MET, SRMJEEE, CUCET, LPUNEST). However, most accept JEE Main scores as an alternative, and Thapar specifically uses JEE Main scores.",
  },
  {
    q: "What is management quota and how does it work?",
    a: "Management quota seats (typically 15–25% of total) are filled by the college management independent of entrance exam counselling. Fees are higher (usually 1.5x–2x regular fees). We help you secure management quota seats at VIT, SRM, Manipal, Amity, and LPU.",
  },
  {
    q: "Can scholarships reduce private college fees significantly?",
    a: "Yes! Chandigarh University's CUCET and LPU's LPUNEST can waive 100% fees for top scorers. VIT's VITEEE category system can cut fees from about ₹5L to under ₹2L a year. We ensure you appear for the right exams to maximise scholarship value.",
  },
  {
    q: "Which private engineering college is best for CSE/AI?",
    a: "BITS Pilani if you can crack BITSAT (best brand). VIT Vellore for NAAC A++ + highest placement volume. MIT Manipal for NIRF rank + coastal campus life. Thapar for North India's best private CSE. All have dedicated AI/ML specialisations.",
  },
];

const colorMap = {
  blue: { badge: "bg-blue-700", border: "border-blue-200", text: "text-blue-700", light: "bg-blue-50" },
  purple: { badge: "bg-purple-700", border: "border-purple-200", text: "text-purple-700", light: "bg-purple-50" },
  orange: { badge: "bg-orange-600", border: "border-orange-200", text: "text-orange-600", light: "bg-orange-50" },
  red: { badge: "bg-red-700", border: "border-red-200", text: "text-red-700", light: "bg-red-50" },
  green: { badge: "bg-green-700", border: "border-green-200", text: "text-green-700", light: "bg-green-50" },
  sky: { badge: "bg-sky-700", border: "border-sky-200", text: "text-sky-700", light: "bg-sky-50" },
  indigo: { badge: "bg-indigo-700", border: "border-indigo-200", text: "text-indigo-700", light: "bg-indigo-50" },
  amber: { badge: "bg-amber-600", border: "border-amber-200", text: "text-amber-700", light: "bg-amber-50" },
};

const examColorMap = {
  blue: "bg-blue-100 text-blue-800 border-blue-200",
  purple: "bg-purple-100 text-purple-800 border-purple-200",
  orange: "bg-orange-100 text-orange-800 border-orange-200",
  red: "bg-red-100 text-red-800 border-red-200",
  sky: "bg-sky-100 text-sky-800 border-sky-200",
  indigo: "bg-indigo-100 text-indigo-800 border-indigo-200",
};

/* ─── Main Component ─────────────────────────────────────────────────────────── */

export default function EngineeringIndia() {
  const formRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(null);

  const scrollToForm = () =>
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <>
      <SEO
        title="Private Engineering Colleges in India — Admissions | Capton Visa Point"
        description="Get expert admission guidance for BITS Pilani, VIT, MIT Manipal, SRM, Thapar, RVCE, MS Ramaiah, PES, Dayananda Sagar, Shiv Nadar, MIT-WPU, DY Patil, Chandigarh University, LPU & Amity. Capton Visa Point helps you secure your seat in India's top private engineering colleges."
      />

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* HERO SECTION */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <section className="relative isolate overflow-hidden bg-slate-950">
        {/* Campus photo + navy wash */}
        <img
          src="/engineering/hero-bg.webp"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-blue-950/90 to-blue-950/40" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-slate-950/90 to-transparent" />
        <div className="absolute -top-40 -right-24 -z-10 h-[420px] w-[420px] rounded-full bg-amber-500/20 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-40 sm:pt-20 sm:pb-44 lg:pt-24 lg:pb-48">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-10 sm:gap-12 lg:gap-14 items-center">
            {/* Left — text */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={stagger}
              className="min-w-0 text-center lg:text-left"
            >
              <motion.div variants={fadeUp}>
                <Eyebrow dark>Engineering Admissions in India</Eyebrow>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="text-[clamp(34px,5vw,64px)] font-extrabold text-white leading-[1.05] tracking-[-0.03em] mb-6"
              >
                India's Best{" "}
                <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                  Private Engineering
                </span>{" "}
                Colleges — Your Seat, Secured
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-[clamp(16px,1.6vw,20px)] text-white/80 leading-relaxed mb-8 max-w-[52ch] mx-auto lg:mx-0"
              >
                From BITS Pilani and VIT Vellore to MIT Manipal and Thapar — Capton Visa Point guides students to India's top private engineering colleges with proven admission expertise.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8"
              >
                <button
                  onClick={scrollToForm}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-900 font-bold px-7 py-3.5 rounded-xl text-base shadow-[0_12px_30px_-8px_rgba(245,158,11,0.7)] transition-all hover:-translate-y-0.5"
                >
                  Get Free Counselling <FiArrowRight />
                </button>
                <a
                  href="tel:+919914773125"
                  className="inline-flex items-center gap-2 bg-white/10 border border-white/25 hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded-xl text-base transition-all backdrop-blur-md"
                >
                  <FiPhone /> Call Now
                </a>
              </motion.div>

              {/* Entrance exams we guide students for */}
              <motion.div
                variants={fadeUp}
                className="flex flex-wrap items-center gap-2 justify-center lg:justify-start"
              >
                <span className="text-xs font-medium text-white/60 mr-1">Exams we guide for:</span>
                {["BITSAT", "VITEEE", "MET", "COMEDK", "MHT CET", "JEE Main"].map((exam) => (
                  <span
                    key={exam}
                    className="text-xs font-semibold text-white bg-white/10 border border-white/15 px-3 py-1.5 rounded-full backdrop-blur-sm"
                  >
                    {exam}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            {/* Right — top colleges card with real campus photos */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative mx-auto w-full min-w-0 max-w-md lg:max-w-none"
            >
              <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-amber-400/30 via-transparent to-blue-500/30 blur-2xl" />
              <div className="rounded-3xl border border-white/15 bg-white/10 p-4 sm:p-5 backdrop-blur-xl shadow-2xl">
                <div className="flex items-center justify-between px-1 pb-3">
                  <p className="text-sm font-semibold text-white">Top colleges we admit to</p>
                  <span className="text-[11px] font-semibold text-amber-300">Avg package</span>
                </div>
                <ul className="space-y-2.5">
                  {colleges.filter((c) => c.image).slice(0, 4).map((college) => (
                    <li key={college.id}>
                      <Link
                        to={`/engineering/${college.id}`}
                        className="group flex items-center gap-3 rounded-2xl bg-white/95 p-2.5 pr-4 shadow-sm transition-all hover:bg-white hover:-translate-y-0.5"
                      >
                        <img
                          src={college.image}
                          alt=""
                          className="h-14 w-20 shrink-0 rounded-xl object-cover"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-bold text-slate-900">
                            {college.name}
                          </span>
                          <span className="flex items-center gap-1 truncate text-xs text-slate-500">
                            <FiMapPin className="shrink-0" /> {college.location}
                          </span>
                        </span>
                        <span className="shrink-0 text-right">
                          <span className="block text-base font-extrabold text-blue-900">
                            {college.avgPackage}
                          </span>
                          <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                            NIRF #{college.nirfRank}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() =>
                    document
                      .getElementById("colleges")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-white/90 hover:text-white"
                >
                  See all colleges <FiArrowRight />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats band (overlaps the hero) */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 sm:-mt-28">
        <div className="grid grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-3xl bg-white shadow-[0_25px_60px_-25px_rgba(15,23,42,0.45)] ring-1 ring-slate-200">
          {stats.map(({ value, label, icon: Icon }, i) => (
            <div
              key={label}
              className={`flex items-center gap-3 sm:gap-4 p-4 sm:p-7 border-slate-200 ${
                i % 2 === 1 ? "border-l" : ""
              } ${i === 2 ? "lg:border-l" : ""} ${i >= 2 ? "max-lg:border-t" : ""}`}
            >
              <span className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-md">
                <Icon size={22} />
              </span>
              <span>
                <span className="block text-xl min-[400px]:text-2xl sm:text-3xl font-extrabold text-slate-900 leading-none">
                  {value}
                </span>
                <span className="mt-1 block text-xs sm:text-sm text-slate-500">{label}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* COLLEGES GRID */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <section id="colleges" className="py-24 bg-white scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <SectionHead
              eyebrow="Our Partner Colleges"
              title="Top Private Engineering"
              accent="Colleges in India"
              lede="We exclusively partner with India's finest private engineering institutions — no government colleges, no JoSAA, just personalised admissions to the best private campuses."
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {colleges.map((college) => {
              const theme = colorMap[college.color] || colorMap.blue;
              return (
                <motion.div key={college.id} variants={fadeUp}>
                  <Link
                    to={`/engineering/${college.id}`}
                    className="group block bg-white border border-slate-200 hover:border-slate-300 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 h-full"
                  >
                    {/* College Image */}
                    <div className="relative h-44 overflow-hidden">
                      {/* Placeholder shown when there is no photo (or it fails to load) */}
                      <div
                        className="absolute inset-0 flex flex-col items-center justify-center gap-1"
                        style={{
                          background: `linear-gradient(135deg, ${college.accentColor}22, ${college.accentColor}55)`,
                        }}
                      >
                        <span className="text-3xl font-extrabold" style={{ color: college.accentColor }}>
                          {college.shortName}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">{college.location}</span>
                      </div>
                      {college.image && (
                        <img
                          src={college.image}
                          alt={college.name}
                          loading="lazy"
                          decoding="async"
                          className="relative w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      )}
                      {/* NAAC badge */}
                      <div className="absolute top-3 left-3">
                        <span className={`text-[10px] font-bold text-white px-2.5 py-1 rounded-full ${theme.badge}`}>
                          NAAC {college.naacGrade}
                        </span>
                      </div>
                      {/* NIRF rank */}
                      <div className="absolute top-3 right-3">
                        <span className="text-[10px] font-bold text-white bg-slate-800/80 backdrop-blur-sm px-2.5 py-1 rounded-full">
                          NIRF #{college.nirfRank}
                        </span>
                      </div>
                    </div>

                    {/* Card body */}
                    <div className="p-5">
                      <h3 className="font-extrabold text-slate-900 text-[15px] leading-tight mb-1 group-hover:text-amber-600 transition-colors">
                        {college.name}
                      </h3>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mb-4">
                        <FiMapPin size={10} /> {college.location}
                      </p>

                      {/* Stats row */}
                      <div className="grid grid-cols-2 gap-2 mb-4">
                        <div className={`${theme.light} ${theme.border} border rounded-lg p-2 text-center`}>
                          <div className={`text-sm font-extrabold ${theme.text}`}>{college.avgPackage}</div>
                          <div className="text-[10px] text-slate-500">Avg Package</div>
                        </div>
                        <div className={`${theme.light} ${theme.border} border rounded-lg p-2 text-center`}>
                          <div className={`text-sm font-extrabold ${theme.text}`}>{college.highestPackage}</div>
                          <div className="text-[10px] text-slate-500">Highest Pkg</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                          {college.entranceExam}
                        </span>
                        <span className={`text-[11px] font-bold ${theme.text} flex items-center gap-1 group-hover:gap-2 transition-all`}>
                          View Details <FiArrowRight size={11} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* WHY PRIVATE COLLEGES */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `radial-gradient(circle, #f59e0b 1px, transparent 1px)`,
            backgroundSize: "28px 28px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <SectionHead
              eyebrow="Why Private Engineering"
              dark
              title="6 Reasons Why Private Colleges"
              accent="Are the Smart Choice"
              lede="Think IIT is the only path to a great engineering career? Think again. India's top private colleges offer world-class education, stellar placements, and far more flexibility."
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {whyPrivate.map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className="bg-white/[0.06] hover:bg-white/10 border border-white/10 hover:border-amber-500/30 rounded-2xl p-6 transition-all"
              >
                <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="text-amber-400" size={22} />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* ENTRANCE EXAMS */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <SectionHead
              eyebrow="Entrance Exams"
              title="Which Exam Do You"
              accent="Need to Crack?"
              lede="Every top private engineering college has its own entrance test. Here's your complete exam map — no JEE Advanced required."
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {entranceExams.map((exam) => {
              const cls = examColorMap[exam.color] || examColorMap.blue;
              return (
                <motion.div
                  key={exam.name}
                  variants={fadeUp}
                  className="bg-white border border-slate-200 hover:border-amber-300 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{exam.icon}</span>
                    <div>
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${cls}`}>
                        {exam.name}
                      </span>
                      <p className="text-[11px] text-slate-400 mt-1 font-medium">{exam.full}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex gap-2 text-sm">
                      <span className="text-slate-400 w-16 shrink-0">For:</span>
                      <span className="text-slate-700 font-medium">{exam.for}</span>
                    </div>
                    <div className="flex gap-2 text-sm">
                      <span className="text-slate-400 w-16 shrink-0">When:</span>
                      <span className="text-slate-700 font-medium">{exam.when}</span>
                    </div>
                    <div className="flex gap-2 text-sm">
                      <span className="text-slate-400 w-16 shrink-0">Cutoff:</span>
                      <span className="text-amber-700 font-semibold">{exam.cutoff}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center text-slate-500 text-sm mt-8"
          >
            💡 Not sure which exam to target? Our counsellors will map the best exams for your profile —{" "}
            <button onClick={scrollToForm} className="text-amber-600 font-semibold hover:underline">
              get a free session →
            </button>
          </motion.p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* FEES OVERVIEW */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <SectionHead
              eyebrow="Fees Overview"
              title="Yearly Fees at Our"
              accent="Partner Colleges"
              lede="Approximate yearly tuition for 2025-26, before scholarships. Hostel is extra; open any college for the full fee breakdown."
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="grid grid-cols-[1fr_auto] sm:grid-cols-4 gap-3 bg-slate-800 text-white text-xs font-bold px-4 sm:px-6 py-3 tracking-wide uppercase">
                <span>College</span>
                <span className="text-right sm:text-left">Tuition / Year</span>
                <span className="hidden sm:block">Entrance Exam</span>
                <span className="hidden sm:block">Highlight</span>
              </div>
              {colleges.map((college, i) => (
                <motion.div
                  key={college.id}
                  variants={fadeUp}
                  className={`grid grid-cols-[1fr_auto] sm:grid-cols-4 gap-3 items-center px-4 sm:px-6 py-3.5 sm:py-4 text-sm border-b border-slate-100 last:border-0 ${
                    i % 2 === 0 ? "bg-white" : "bg-slate-50/60"
                  }`}
                >
                  <span className="min-w-0">
                    <Link
                      to={`/engineering/${college.id}`}
                      className="inline-flex items-center font-semibold text-slate-900 hover:text-blue-700"
                    >
                      {college.name}
                    </Link>
                    {/* On phones the exam sits under the name instead of in its own column */}
                    <span className="block text-xs text-slate-500 sm:hidden">{college.entranceExam}</span>
                  </span>
                  <span className="font-bold text-amber-700 text-right sm:text-left whitespace-nowrap">
                    {college.annualFees.replace("Lakh/yr", "L")}
                  </span>
                  <span className="hidden sm:block text-slate-600">{college.entranceExam}</span>
                  <span className="hidden sm:inline-flex">
                    <span className="text-[11px] bg-amber-50 border border-amber-200 text-amber-700 font-semibold px-2.5 py-1 rounded-full">
                      {college.highlights[0]}
                    </span>
                  </span>
                </motion.div>
              ))}
            </div>
            <p className="text-center text-xs text-slate-400 mt-4">
              Fees change every year and vary by branch and admission quota. CU and LPU offer up to 100% scholarships via CUCET / LPUNEST.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* HOW WE HELP */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <SectionHead
              eyebrow="Our Process"
              title="How Capton Visa Point Secures"
              accent="Your Admission"
              lede="We've successfully counselled 5,000+ students into India's top private engineering colleges. Here's our proven 6-step process."
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {howWeHelp.map(({ step, title, desc }) => (
              <motion.div
                key={step}
                variants={fadeUp}
                className="relative bg-gradient-to-br from-slate-50 to-white border border-slate-200 hover:border-amber-300 rounded-2xl p-6 hover:shadow-lg transition-all"
              >
                <div className="text-[52px] font-extrabold text-amber-500/15 leading-none absolute top-4 right-5 select-none">
                  {step}
                </div>
                <div className="w-10 h-10 bg-amber-500 text-white text-sm font-bold rounded-xl flex items-center justify-center mb-4">
                  {step}
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mt-12"
          >
            <button
              onClick={scrollToForm}
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-8 py-4 rounded-xl text-base shadow-lg shadow-amber-500/30 transition-all"
            >
              Start Your Counselling <FiArrowRight />
            </button>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* QUICK COMPARE BANNER */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-gradient-to-r from-amber-500 to-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-2 text-center lg:text-left">
              <h2 className="text-[clamp(26px,3.5vw,42px)] font-extrabold text-white leading-tight mb-4">
                Not Sure Which College Is Right for You?
              </h2>
              <p className="text-white/85 text-lg leading-relaxed">
                Our counsellors analyse your 12th marks, budget, branch preference, and career goals to recommend the exact college and quota that maximises your chances. Free, no-obligation consultation.
              </p>
            </div>
            <div className="text-center lg:text-right flex flex-col sm:flex-row lg:flex-col gap-4 justify-center lg:justify-end">
              <button
                onClick={scrollToForm}
                className="inline-flex items-center justify-center gap-2 bg-white text-amber-700 hover:bg-amber-50 font-bold px-7 py-4 rounded-xl text-base shadow-lg transition-all"
              >
                Book Free Session <FiArrowRight />
              </button>
              <a
                href="https://wa.me/919914773125?text=Hi%2C%20I%20need%20guidance%20for%20engineering%20admissions%20in%20private%20colleges."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/40 hover:border-white text-white font-bold px-7 py-4 rounded-xl text-base transition-all"
              >
                💬 WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* FAQ */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <SectionHead
              eyebrow="FAQ"
              title="Frequently Asked"
              accent="Questions"
              lede="Everything you need to know about private engineering college admissions in India."
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="space-y-3"
          >
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
              >
                <button
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-slate-900 text-[15px] leading-snug">{faq.q}</span>
                  <FiChevronDown
                    className={`shrink-0 text-amber-500 transition-transform duration-300 ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                    size={20}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-4">
                    {faq.a}
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* LEAD FORM */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      <section id="enquiry-form" className="py-24 bg-slate-900 relative overflow-hidden" ref={formRef}>
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `radial-gradient(circle, #f59e0b 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left — info */}
            <div>
              <Eyebrow dark>Free Counselling Session</Eyebrow>
              <h2 className="text-[clamp(28px,4vw,46px)] font-extrabold text-white leading-tight mb-6">
                Secure Your Seat in India's{" "}
                <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                  Top Private College
                </span>
              </h2>
              <p className="text-white/70 text-lg leading-relaxed mb-8">
                Share your details and our expert counsellors will get back to you within 2 hours with a personalised college shortlist, fees breakdown, and admission roadmap.
              </p>

              <div className="space-y-4">
                {[
                  "Personalised college shortlist based on your profile",
                  "Entrance exam strategy & preparation tips",
                  "Management quota & scholarship guidance",
                  "Step-by-step admission process support",
                  "Zero counselling fee — absolutely free",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <FiCheck size={12} className="text-white font-bold" />
                    </div>
                    <span className="text-white/80 text-[15px]">{item}</span>
                  </div>
                ))}
              </div>

              {/* Contact cards */}
              <div className="mt-10 grid grid-cols-2 gap-4">
                <a
                  href="tel:+919914773125"
                  className="flex items-center gap-3 bg-white/[0.07] hover:bg-white/10 border border-white/10 rounded-xl p-4 transition-all"
                >
                  <FiPhone className="text-amber-400" size={20} />
                  <div>
                    <div className="text-white font-semibold text-sm">Call Us</div>
                    <div className="text-white/50 text-xs">+91 99147 73125</div>
                  </div>
                </a>
                <a
                  href="https://wa.me/919914773125"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-white/[0.07] hover:bg-white/10 border border-white/10 rounded-xl p-4 transition-all"
                >
                  <span className="text-xl">💬</span>
                  <div>
                    <div className="text-white font-semibold text-sm">WhatsApp</div>
                    <div className="text-white/50 text-xs">Quick response</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Right — form */}
            <div className="bg-white rounded-3xl p-8 shadow-2xl">
              <h3 className="text-xl font-bold text-slate-900 mb-6">
                Get Your Free Counselling
              </h3>
              <EngineeringJobsForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
