import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiCheckCircle,
  FiStar,
  FiChevronDown,
  FiTool,
  FiAward,
  FiMapPin,
  FiClock,
  FiDollarSign,
  FiUsers,
  FiBookOpen,
  FiShield,
} from "react-icons/fi";
import SEO from "../components/SEO";
import EngineeringJobsForm from "../components/forms/EngineeringJobsForm";

// ─── Data ────────────────────────────────────────────────────────────────────

const engineeringBranches = [
  {
    icon: "🏗️",
    title: "Civil & Structural Engineering",
    countries: "UAE, Saudi Arabia, Qatar, Germany, Canada",
    salary: "₹80,000 – ₹4 Lakh/month",
    roles: [
      "Structural Engineer",
      "Site Engineer / Manager",
      "Quantity Surveyor",
      "HSE / Safety Officer",
      "Project Manager",
      "Design Engineer",
    ],
    eligibility: "B.E./B.Tech or Diploma in Civil Engineering",
    requirements: [
      "AutoCAD / Revit / STAAD.Pro",
      "NEBOSH / IOSH (for HSE roles)",
      "2–8 years site/design experience",
    ],
    demand: "Very High",
    demandColor: "text-red-600 bg-red-50",
  },
  {
    icon: "⚙️",
    title: "Mechanical Engineering",
    countries: "Germany, UAE, Saudi Arabia, Canada, Australia",
    salary: "₹90,000 – ₹5 Lakh/month",
    roles: [
      "Mechanical Design Engineer",
      "HVAC Engineer",
      "Production / Manufacturing Engineer",
      "Maintenance Engineer",
      "CNC / CAM Programmer",
      "Quality Control Engineer",
    ],
    eligibility: "B.E./B.Tech in Mechanical Engineering",
    requirements: [
      "SolidWorks / CATIA / AutoCAD",
      "GD&T knowledge",
      "2–10 years industry experience",
    ],
    demand: "High",
    demandColor: "text-orange-600 bg-orange-50",
  },
  {
    icon: "⚡",
    title: "Electrical & Electronics Engineering",
    countries: "Germany, UAE, Qatar, Saudi Arabia, Canada",
    salary: "₹70,000 – ₹3.5 Lakh/month",
    roles: [
      "Electrical Design Engineer",
      "PLC / SCADA Engineer",
      "Power Systems Engineer",
      "Instrumentation Engineer",
      "Solar / Renewable Energy Engineer",
      "E&I Technician",
    ],
    eligibility: "B.E./B.Tech in EEE / ECE / Electrical",
    requirements: [
      "IEC standards knowledge",
      "AutoCAD Electrical / ETAP",
      "1–5 years field experience",
    ],
    demand: "High",
    demandColor: "text-orange-600 bg-orange-50",
  },
  {
    icon: "💻",
    title: "Computer Science & IT Engineering",
    countries: "Germany, USA, Canada, UK, UAE, Netherlands",
    salary: "₹2 – ₹12 Lakh/month",
    roles: [
      "Software Engineer / Developer",
      "Full-Stack Developer",
      "Data Engineer / Scientist",
      "Cloud / DevOps Engineer",
      "Embedded Systems Engineer",
      "AI / ML Engineer",
    ],
    eligibility: "B.E./B.Tech / BCA / MCA in CS / IT",
    requirements: [
      "Proficiency in relevant programming stacks",
      "Cloud certifications (AWS/Azure/GCP)",
      "1–5 years project experience",
    ],
    demand: "Very High",
    demandColor: "text-red-600 bg-red-50",
  },
  {
    icon: "🧪",
    title: "Chemical & Process Engineering",
    countries: "UAE, Saudi Arabia, Qatar, Germany, Netherlands",
    salary: "₹1 – ₹6 Lakh/month",
    roles: [
      "Process Engineer",
      "Chemical Engineer",
      "Refinery Engineer",
      "R&D Engineer",
      "Environmental Engineer",
      "HSE Engineer",
    ],
    eligibility: "B.E./B.Tech in Chemical Engineering",
    requirements: [
      "HAZOP / HAZID knowledge",
      "Aspen Plus / HYSYS",
      "3–8 years plant experience",
    ],
    demand: "Medium-High",
    demandColor: "text-yellow-700 bg-yellow-50",
  },
  {
    icon: "✈️",
    title: "Aerospace & Marine Engineering",
    countries: "UAE, Germany, UK, Canada, Singapore",
    salary: "₹1.5 – ₹8 Lakh/month",
    roles: [
      "Aerospace Engineer",
      "Avionics Technician",
      "Marine Engineer",
      "MRO Engineer",
      "Structural Analysis Engineer",
    ],
    eligibility: "B.E./B.Tech in Aerospace / Marine / Mechanical",
    requirements: [
      "EASA / CAA certifications preferred",
      "CATIA / ANSYS / NASTRAN",
      "3–10 years experience",
    ],
    demand: "Medium",
    demandColor: "text-blue-700 bg-blue-50",
  },
];

const topDestinations = [
  {
    flag: "🇩🇪",
    country: "Germany",
    tagline: "Engineering Hub of Europe",
    highlights: [
      "Opportunity Card & skilled worker visa",
      "No income tax below €11,604 threshold",
      "PR after 2–4 years",
      "B1–B2 German preferred for most roles",
    ],
    avgSalary: "€45,000 – €80,000 / year",
    flagCode: "de",
  },
  {
    flag: "🇦🇪",
    country: "UAE (Dubai / Abu Dhabi)",
    tagline: "Tax-Free Engineering Salaries",
    highlights: [
      "Zero personal income tax",
      "Fast-track Golden Visa for experts",
      "Booming mega-project market",
      "English widely accepted",
    ],
    avgSalary: "AED 10,000 – 35,000 / month",
    flagCode: "ae",
  },
  {
    flag: "🇨🇦",
    country: "Canada",
    tagline: "PR Pathways for Engineers",
    highlights: [
      "Express Entry points boost",
      "P.Eng designation pathway",
      "PNP streams for engineers",
      "IELTS 6.0+ required",
    ],
    avgSalary: "CAD 70,000 – 110,000 / year",
    flagCode: "ca",
  },
  {
    flag: "🇶🇦",
    country: "Qatar",
    tagline: "Mega-Project Opportunities",
    highlights: [
      "Tax-free income",
      "FIFA World Cup legacy projects",
      "LNG & energy sector boom",
      "Family visa included",
    ],
    avgSalary: "QAR 12,000 – 30,000 / month",
    flagCode: "qa",
  },
  {
    flag: "🇦🇺",
    country: "Australia",
    tagline: "Skills Shortage Pathway",
    highlights: [
      "Engineers on critical skills list",
      "189 / 190 / 491 visa routes",
      "Engineers Australia assessment",
      "PR within 2 years",
    ],
    avgSalary: "AUD 80,000 – 130,000 / year",
    flagCode: "au",
  },
  {
    flag: "🇸🇦",
    country: "Saudi Arabia",
    tagline: "Vision 2030 Projects",
    highlights: [
      "NEOM & giga-project demand",
      "Tax-free income",
      "Housing + flights often included",
      "High demand for infra engineers",
    ],
    avgSalary: "SAR 10,000 – 30,000 / month",
    flagCode: "sa",
  },
];

const processSteps = [
  {
    icon: <FiUsers className="text-blue-600 text-2xl" />,
    title: "Free Profile Assessment",
    desc: "Our expert reviews your engineering background, qualifications, and experience to identify the best country-job matches.",
  },
  {
    icon: <FiMapPin className="text-blue-600 text-2xl" />,
    title: "Country & Role Selection",
    desc: "We shortlist countries and specific engineering roles that match your branch, skills, experience, and salary expectations.",
  },
  {
    icon: <FiBookOpen className="text-blue-600 text-2xl" />,
    title: "Resume & Profile Optimisation",
    desc: "ATS-optimised CV, LinkedIn profile polish, and cover letters tailored to international engineering employers.",
  },
  {
    icon: <FiAward className="text-blue-600 text-2xl" />,
    title: "Skills Gap & Certification Guidance",
    desc: "Identify missing certifications (PE, NEBOSH, language, etc.) and prepare you before applications go out.",
  },
  {
    icon: <FiArrowRight className="text-blue-600 text-2xl" />,
    title: "Job Applications & Interview Prep",
    desc: "We submit your profile to verified international employers and coach you for technical and HR interviews.",
  },
  {
    icon: <FiShield className="text-blue-600 text-2xl" />,
    title: "Visa Processing & Onboarding",
    desc: "End-to-end visa documentation, work permit filing, credential evaluation, and pre-departure briefing.",
  },
];

const skillsData = [
  { skill: "AutoCAD / Revit / Civil 3D", demand: 92 },
  { skill: "STAAD.Pro / ETABS / SAP2000", demand: 85 },
  { skill: "Python / MATLAB / R", demand: 88 },
  { skill: "HVAC Design / MEP", demand: 80 },
  { skill: "PLC / SCADA / DCS", demand: 78 },
  { skill: "AWS / Azure Cloud", demand: 90 },
  { skill: "NEBOSH / ISO 45001", demand: 75 },
  { skill: "BIM (Building Info. Modelling)", demand: 83 },
];

const eligibilityCards = [
  {
    icon: "🎓",
    title: "Degree Holders",
    desc: "B.E./B.Tech or M.E./M.Tech in any engineering discipline. Final-year students can apply in advance.",
  },
  {
    icon: "📋",
    title: "Diploma Engineers",
    desc: "Diploma in Engineering with 2+ years of hands-on experience. Gulf countries have high demand.",
  },
  {
    icon: "🔧",
    title: "Experienced Professionals",
    desc: "2–15 years in core engineering fields. Senior roles in design, project management, and consulting.",
  },
  {
    icon: "🌐",
    title: "Language Readiness",
    desc: "IELTS 6.0+ for English-speaking countries. A1/A2 German for Germany roles (we offer coaching).",
  },
];

const faqs = [
  {
    q: "Which engineering branches have the highest demand abroad?",
    a: "Civil, Mechanical, and Computer Science engineers are in the highest demand globally. UAE and Saudi Arabia need civil/structural engineers for mega-projects. Germany needs mechanical and software engineers. Canada and Australia prioritise civil and electrical engineers through skills shortage lists.",
  },
  {
    q: "Do I need a professional engineering license (PE/CEng) to work abroad?",
    a: "For design-signing authority, yes — countries like Canada (P.Eng), Australia (CPEng), and the UK (CEng) require professional registration. However, most engineering jobs (site, execution, design support) don't require a license. We guide you on the exact requirements for your target role and country.",
  },
  {
    q: "What is Germany's Opportunity Card for engineers?",
    a: "The Chancenkarte (Opportunity Card) lets engineers with a recognised degree, 3+ years of experience, and basic German (A1) enter Germany for up to 1 year to find a job — without a job offer first. It's ideal for mechanical, civil, and electrical engineers. We handle the entire application.",
  },
  {
    q: "How long does the entire process take?",
    a: "Typically 3–6 months: 1 month for CV/profile prep + applications, 1–2 months for interviews and job offer, 1–3 months for visa processing. Gulf countries (UAE, Qatar, Saudi) are faster (2–4 months). Canada and Australia may take 6–12 months.",
  },
  {
    q: "Can fresher engineers apply for jobs abroad?",
    a: "Yes, but mostly for Gulf countries (UAE, Saudi, Qatar) where freshers are placed in site/execution roles. Germany and Canada prefer 2+ years of experience. We assess your profile honestly and suggest the most realistic and fastest path.",
  },
  {
    q: "Do you assist with credential evaluation (e.g., WES for Canada)?",
    a: "Absolutely. We guide you through the WES assessment for Canada, Engineers Australia (EA) skills assessment, ECUK for the UK, and VDE/ECTS equivalency for Germany. Credential evaluation is part of our end-to-end visa package.",
  },
  {
    q: "Will my degree be recognised abroad?",
    a: "Indian engineering degrees (NITs, IITs, affiliated universities) are generally well-recognised. Some countries require a formal equivalency check. We have a database of recognised universities and guide non-recognised institutions on alternative pathways.",
  },
  {
    q: "What salary can I expect as an engineer abroad?",
    a: "It varies by country and experience: Germany €45K–€80K/year; UAE AED 10K–35K/month tax-free; Canada CAD 70K–110K/year; Saudi Arabia SAR 10K–30K/month + benefits. Senior engineers with 10+ years can earn significantly higher in all markets.",
  },
];

const stats = [
  { value: "500+", label: "Engineers Placed" },
  { value: "18+", label: "Countries" },
  { value: "95%", label: "Visa Success Rate" },
  { value: "24hrs", label: "Profile Review" },
];

// ─── Component ────────────────────────────────────────────────────────────────

const EngineeringJobsAbroad = () => {
  const [activeFaq, setActiveFaq] = useState(null);
  const formRef = useRef(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="bg-gradient-to-b from-white to-slate-50">
      <SEO
        title="Engineering Jobs Abroad | Civil, Mechanical, Electrical, CS Engineers | Capton Visa Point"
        description="Engineering jobs abroad for Indian engineers — Civil, Mechanical, Electrical, CS/IT, Chemical, Aerospace. Placements in Germany, UAE, Canada, Qatar, Australia & more. Free profile evaluation."
        keywords="engineering jobs abroad, civil engineering jobs Germany, mechanical engineer UAE, software engineer abroad, electrical engineer Canada, engineering visa, jobs for B.Tech engineers abroad"
        canonicalPath="/jobs-abroad/engineering"
      />

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-blue-950 text-white py-20 sm:py-28">
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-yellow-400 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute -bottom-24 left-1/3 w-96 h-96 bg-indigo-500 rounded-full blur-3xl animate-pulse delay-2000" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-yellow-400/20 backdrop-blur-md px-4 py-2 rounded-full mb-6 border border-yellow-400/30">
            <FiTool className="text-yellow-300" />
            <span className="text-sm font-semibold text-yellow-100">
              Civil · Mechanical · Electrical · CS & More
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Engineering Jobs{" "}
            <span className="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
              Abroad
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-blue-100 mb-8 leading-relaxed max-w-2xl">
            Qualified engineers in any discipline — Civil, Mechanical,
            Electrical, CS, Chemical — find high-paying, career-defining roles
            in Germany, UAE, Canada, Qatar, Australia & beyond. We handle
            everything from profile to visa.
          </p>

          {/* Stats bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10"
              >
                <p className="text-2xl sm:text-3xl font-extrabold text-yellow-300">
                  {s.value}
                </p>
                <p className="text-xs text-blue-200 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={scrollToForm}
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-2xl hover:scale-105 flex items-center gap-2"
            >
              Get Free Evaluation <FiArrowRight />
            </button>
            <a
              href="https://wa.me/919914773125?text=Hi, I'm interested in Engineering Jobs Abroad"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-slate-900 transition-all"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* ── Who Can Apply ── */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-4">
              Who Can{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-500">
                Apply?
              </span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              We work with engineering professionals at every stage — from
              diploma engineers to postgraduate specialists.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {eligibilityCards.map((card) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 text-center hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="text-4xl mb-3">{card.icon}</div>
                <h3 className="font-bold text-slate-800 mb-2">{card.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {card.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Skills In Demand ── */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 text-center mb-12">
            Skills{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-500">
              In Demand
            </span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {skillsData.map((s) => (
              <div
                key={s.skill}
                className="bg-white rounded-xl p-4 shadow-sm border border-slate-100"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-slate-700">
                    {s.skill}
                  </span>
                  <span className="text-xs font-bold text-blue-700">
                    {s.demand}%
                  </span>
                </div>
                <div className="w-full bg-blue-100 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-700 to-blue-500 h-2 rounded-full transition-all duration-700"
                    style={{ width: `${s.demand}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Engineering Branches ── */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-4">
              Engineering Disciplines We Place
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Detailed roles, eligibility requirements, salary ranges, and
              destination countries for every major engineering branch.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {engineeringBranches.map((branch) => (
              <motion.div
                key={branch.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-1"
              >
                {/* Card Header */}
                <div className="bg-gradient-to-r from-blue-800 to-blue-900 p-5 text-white">
                  <div className="text-3xl mb-2">{branch.icon}</div>
                  <h3 className="text-lg font-extrabold">{branch.title}</h3>
                  <p className="text-xs text-blue-200 mt-1 flex items-center gap-1">
                    <FiMapPin size={10} />
                    {branch.countries}
                  </p>
                  <span
                    className={`inline-block mt-2 text-xs px-2 py-0.5 rounded-full font-semibold ${branch.demandColor}`}
                  >
                    {branch.demand} Demand
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-5 space-y-4">
                  {/* Salary */}
                  <div className="bg-blue-50 rounded-lg p-3">
                    <p className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1">
                      <FiDollarSign size={10} /> Salary Range
                    </p>
                    <p className="text-blue-900 font-bold text-sm mt-0.5">
                      {branch.salary}
                    </p>
                  </div>

                  {/* Roles */}
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Job Roles
                    </p>
                    <ul className="space-y-1">
                      {branch.roles.map((r) => (
                        <li
                          key={r}
                          className="flex items-center gap-2 text-sm text-slate-600"
                        >
                          <FiCheckCircle
                            className="text-blue-600 shrink-0"
                            size={12}
                          />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Requirements */}
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Key Requirements
                    </p>
                    <ul className="space-y-1">
                      {branch.requirements.map((r) => (
                        <li
                          key={r}
                          className="flex items-center gap-2 text-xs text-slate-500"
                        >
                          <FiStar
                            className="text-yellow-500 shrink-0"
                            size={10}
                          />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Eligibility */}
                  <div className="text-xs text-blue-700 bg-blue-50 px-3 py-2 rounded-lg font-medium">
                    <strong>Eligibility:</strong> {branch.eligibility}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Top Destinations ── */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-blue-50 to-slate-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-4">
              Top Destinations for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-500">
                Engineers
              </span>
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Each country has unique visa pathways, salary packages, and
              long-term settlement opportunities for engineers.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {topDestinations.map((dest) => (
              <motion.div
                key={dest.country}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-md border border-slate-100 p-6 hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="flex items-center gap-3 mb-4">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={`https://flagcdn.com/${dest.flagCode}.svg`}
                    alt={dest.country}
                    className="w-10 h-7 object-cover rounded shadow-sm shrink-0"
                  />
                  <div>
                    <h3 className="font-extrabold text-slate-800">
                      {dest.country}
                    </h3>
                    <p className="text-xs text-blue-600 font-medium">
                      {dest.tagline}
                    </p>
                  </div>
                </div>
                <ul className="space-y-2 mb-4">
                  {dest.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-sm text-slate-600"
                    >
                      <FiCheckCircle
                        className="text-blue-500 shrink-0 mt-0.5"
                        size={13}
                      />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-3">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">
                    Avg. Engineering Salary
                  </p>
                  <p className="text-blue-900 font-bold text-sm mt-0.5">
                    {dest.avgSalary}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Process ── */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-4">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-500">
                Step-by-Step
              </span>{" "}
              Process
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              We manage your international engineering job search from
              start-to-visa — so you can focus on interview preparation.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Connecting line on md+ */}
              <div className="hidden md:block absolute left-6 top-8 bottom-8 w-0.5 bg-blue-100" />
              <div className="space-y-6">
                {processSteps.map((step, i) => (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex gap-5 relative"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-50 border-2 border-blue-200 flex items-center justify-center relative z-10">
                      {step.icon}
                    </div>
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                          Step {i + 1}
                        </span>
                        <h3 className="font-bold text-slate-800">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-sm text-slate-500 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Capton Visa Point ── */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-slate-900 to-blue-950 text-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              Why Choose{" "}
              <span className="text-yellow-400">Capton Visa Point</span>?
            </h2>
            <p className="text-blue-200 max-w-xl mx-auto">
              We are not a generic recruitment agency — we are engineering
              placement specialists with 10+ years of experience.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: "🏆",
                title: "Branch-Specific Expertise",
                desc: "Our consultants have engineering backgrounds and understand what international employers actually look for in civil, mechanical, electrical, and CS engineers.",
              },
              {
                icon: "🌍",
                title: "18+ Country Network",
                desc: "Direct tie-ups with employers and recruitment firms across Germany, UAE, Canada, Qatar, Australia, UK, Netherlands and more.",
              },
              {
                icon: "📄",
                title: "Credential Evaluation Support",
                desc: "WES (Canada), Engineers Australia, ECUK, VDE — we guide you through every foreign credential recognition process.",
              },
              {
                icon: "🎯",
                title: "End-to-End Visa Processing",
                desc: "From skill assessment to work permit filing to airport check-in — we are your single point of contact throughout.",
              },
              {
                icon: "🗣️",
                title: "Interview & Language Coaching",
                desc: "Technical interview prep, soft skills training, and IELTS/German language courses all under one roof.",
              },
              {
                icon: "🔒",
                title: "Transparent Fee Structure",
                desc: "No hidden charges. Our fee is discussed upfront. No payment until you have a genuine job offer in hand.",
              },
            ].map((card) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition-all"
              >
                <div className="text-3xl mb-3">{card.icon}</div>
                <h3 className="font-bold text-white mb-2">{card.title}</h3>
                <p className="text-sm text-blue-200 leading-relaxed">
                  {card.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Salary Comparison Table ── */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-4">
              Engineering Salary{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-500">
                Comparison
              </span>
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Approximate salary ranges for mid-level engineers (3–7 years exp.)
              across top destinations.
            </p>
          </div>
          <div className="max-w-4xl mx-auto overflow-x-auto rounded-2xl shadow-lg border border-slate-100">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gradient-to-r from-blue-800 to-blue-900 text-white">
                  <th className="px-5 py-4 text-left font-bold">Country</th>
                  <th className="px-5 py-4 text-left font-bold">
                    Civil / Structural
                  </th>
                  <th className="px-5 py-4 text-left font-bold">
                    Mechanical / EE
                  </th>
                  <th className="px-5 py-4 text-left font-bold">
                    CS / Software
                  </th>
                  <th className="px-5 py-4 text-left font-bold">Tax</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    country: "Germany 🇩🇪",
                    civil: "€45K–€65K/yr",
                    mech: "€48K–€70K/yr",
                    cs: "€50K–€85K/yr",
                    tax: "~35–42%",
                    alt: false,
                  },
                  {
                    country: "UAE 🇦🇪",
                    civil: "AED 12K–25K/mo",
                    mech: "AED 10K–22K/mo",
                    cs: "AED 15K–35K/mo",
                    tax: "0% (Tax-Free)",
                    alt: true,
                  },
                  {
                    country: "Canada 🇨🇦",
                    civil: "CAD 70K–95K/yr",
                    mech: "CAD 72K–100K/yr",
                    cs: "CAD 80K–120K/yr",
                    tax: "~20–33%",
                    alt: false,
                  },
                  {
                    country: "Qatar 🇶🇦",
                    civil: "QAR 12K–25K/mo",
                    mech: "QAR 10K–20K/mo",
                    cs: "QAR 12K–25K/mo",
                    tax: "0% (Tax-Free)",
                    alt: true,
                  },
                  {
                    country: "Australia 🇦🇺",
                    civil: "AUD 85K–115K/yr",
                    mech: "AUD 80K–110K/yr",
                    cs: "AUD 90K–135K/yr",
                    tax: "~19–32%",
                    alt: false,
                  },
                  {
                    country: "Saudi Arabia 🇸🇦",
                    civil: "SAR 10K–22K/mo",
                    mech: "SAR 9K–18K/mo",
                    cs: "SAR 12K–25K/mo",
                    tax: "0% (Tax-Free)",
                    alt: true,
                  },
                ].map((row) => (
                  <tr
                    key={row.country}
                    className={
                      row.alt ? "bg-blue-50" : "bg-white hover:bg-slate-50"
                    }
                  >
                    <td className="px-5 py-4 font-semibold text-slate-800">
                      {row.country}
                    </td>
                    <td className="px-5 py-4 text-slate-600">{row.civil}</td>
                    <td className="px-5 py-4 text-slate-600">{row.mech}</td>
                    <td className="px-5 py-4 text-slate-600">{row.cs}</td>
                    <td
                      className={`px-5 py-4 font-semibold text-xs ${
                        row.tax === "0% (Tax-Free)"
                          ? "text-green-700"
                          : "text-slate-600"
                      }`}
                    >
                      {row.tax}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-center text-xs text-slate-400 mt-3">
            * Approximate figures. Actual salaries vary by employer, role
            seniority, and location.
          </p>
        </div>
      </section>

      {/* ── FAQs ── */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 text-center mb-10">
            Frequently Asked{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-500">
              Questions
            </span>
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                  aria-expanded={activeFaq === i}
                >
                  <span className="font-bold text-slate-800 text-sm sm:text-base pr-4">
                    {faq.q}
                  </span>
                  <FiChevronDown
                    className={`text-slate-400 shrink-0 transition-transform duration-200 ${
                      activeFaq === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {activeFaq === i && (
                  <div className="px-5 pb-5 text-slate-600 text-sm leading-relaxed border-t border-slate-50 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-blue-800 to-blue-900">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-yellow-400/20 text-yellow-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 border border-yellow-400/30">
            <FiClock size={12} />
            Limited Seats — Apply Now
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Ready to Launch Your Engineering Career Abroad?
          </h2>
          <p className="text-blue-200 text-lg mb-8 max-w-2xl mx-auto">
            Free profile evaluation, job matching across 18+ countries, visa
            processing & credential guidance — all in one place.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={scrollToForm}
              className="bg-yellow-400 text-slate-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-300 transition-all shadow-xl hover:scale-105 flex items-center gap-2"
            >
              Apply Now <FiArrowRight />
            </button>
            <Link
              to="/contact"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-blue-900 transition-all"
            >
              Book Free Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* ── Application Form ── */}
      <EngineeringJobsForm ref={formRef} />
    </div>
  );
};

export default EngineeringJobsAbroad;
