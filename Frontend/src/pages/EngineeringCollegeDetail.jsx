import { useRef } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowRight,
  FiMapPin,
  FiCheck,
  FiAward,
  FiUsers,
  FiBookOpen,
  FiDollarSign,
  FiStar,
  FiPhone,
} from "react-icons/fi";
import SEO from "../components/SEO";
import EngineeringJobsForm from "../components/forms/EngineeringJobsForm";
import { collegeById, colleges, colorThemes } from "../data/engineeringCollegesData";

/* ── micro pieces ── */
const Dot = () => <span className="w-1.5 h-1.5 rounded-full bg-current opacity-50 inline-block" />;

const EngineeringCollegeDetail = () => {
  const { collegeId } = useParams();
  const formRef = useRef(null);
  const college = collegeById[collegeId];

  if (!college) return <Navigate to="/engineering" replace />;

  const theme = colorThemes[college.color] || colorThemes.blue;
  const scrollToForm = () =>
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const otherColleges = colleges.filter((c) => c.id !== college.id).slice(0, 4);

  return (
    <div className="bg-white text-slate-900">
      <SEO
        title={`${college.name} Engineering Admission 2025 | Fees, Cutoff, Placements | Capton Visa Point`}
        description={`${college.name} B.Tech admission guide — fees ${college.annualFees}, entrance exam ${college.entranceExam}, average package ${college.avgPackage}, top recruiters, branch-wise seats and eligibility. Free counselling.`}
        keywords={`${college.name} admission, ${college.shortName} fees, ${college.shortName} placements, ${college.entranceExam} counselling, ${college.name} cutoff, private engineering college India`}
        canonicalPath={`/engineering/${college.id}`}
      />

      <style>{`
        .cvp-dots { background-image: radial-gradient(rgba(255,255,255,.12) 1px, transparent 1px); background-size: 26px 26px; }
        @keyframes floatUp { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        .float { animation: floatUp 4s ease-in-out infinite; }
      `}</style>

      {/* ── Breadcrumb ── */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-1 flex flex-wrap items-center gap-x-2 text-sm text-slate-500">
          <Link to="/" className="inline-flex items-center hover:text-blue-700 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/engineering" className="inline-flex items-center hover:text-blue-700 transition-colors">Engineering</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">{college.shortName}</span>
        </div>
      </div>

      {/* ── Hero ── */}
      <section
        className={`relative overflow-hidden text-white bg-gradient-to-br ${theme.bg}`}
        style={{ minHeight: 460 }}
      >
        <div className="absolute inset-0 cvp-dots opacity-50" />
        <div
          className="absolute -top-32 -right-32 w-[500px] h-[500px] pointer-events-none opacity-20"
          style={{ background: `radial-gradient(circle, ${college.accentColor}, transparent 65%)` }}
        />

        {/* Hero image: shown at full strength; a dark gradient on the left keeps the text readable */}
        <div className="absolute inset-0">
          {college.image && (
            <img
              src={college.image}
              alt={college.name}
              fetchPriority="high"
              className="w-full h-full object-cover object-center"
              onError={(e) => { e.target.style.display = "none"; }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <Link
            to="/engineering"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm font-semibold mb-8 transition-colors"
          >
            <FiArrowLeft size={14} /> Back to All Colleges
          </Link>

          <div className="grid lg:grid-cols-[1fr_380px] gap-10 lg:gap-14 items-start">
            {/* Left */}
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${theme.badge}`}>
                  {college.type}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 border border-white/20">
                  NAAC {college.naacGrade}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300">
                  NIRF #{college.nirfRank}
                </span>
              </div>

              <h1 className="text-[clamp(32px,5vw,56px)] font-extrabold leading-[1.04] tracking-[-0.04em] mb-3">
                {college.name}
              </h1>
              <p className="text-[17px] text-white/60 font-semibold italic mb-6">{college.tagline}</p>

              <div className="flex items-center gap-2 text-white/70 text-[14px] mb-6">
                <FiMapPin size={14} className="shrink-0" />
                <span>{college.location} · Est. {college.established}</span>
              </div>

              {/* Quick stat pills */}
              <div className="flex flex-wrap gap-3">
                {[
                  { icon: "🎓", label: "Entrance", value: college.entranceExam },
                  { icon: "💼", label: "Avg Package", value: college.avgPackage },
                  { icon: "🏆", label: "Highest", value: college.highestPackage },
                  { icon: "📊", label: "Placement Rate", value: college.placementRate },
                ]
                  // Hide figures we don't have verified data for
                  .filter((s) => s.value && s.value !== "—")
                  .map((s) => (
                  <div key={s.label} className="bg-white/10 border border-white/15 rounded-xl px-4 py-2.5 backdrop-blur-sm">
                    <p className="text-[9px] text-white/50 font-bold uppercase tracking-wider">{s.icon} {s.label}</p>
                    <p className="text-[14px] font-extrabold text-white">{s.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — CTA card */}
            <div className="bg-white text-slate-900 rounded-3xl shadow-2xl p-6 sm:p-7">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">Free Counselling</p>
              <h3 className="text-[20px] font-extrabold text-slate-900 mb-1">
                Get Admission to {college.shortName}
              </h3>
              <p className="text-[13.5px] text-slate-500 mb-5">
                Our counsellors will guide you through {college.entranceExam}, choice filling, fees, and scholarships.
              </p>
              <div className="space-y-3 mb-5">
                {[
                  `${college.entranceExam} prep strategy`,
                  "Branch & campus choice guidance",
                  "Fee & scholarship mapping",
                  "Document checklist",
                ].map((t) => (
                  <div key={t} className="flex items-center gap-2.5 text-[13.5px] text-slate-700 font-medium">
                    <span className="w-5 h-5 rounded-full bg-green-100 text-green-700 grid place-items-center text-[9px] font-extrabold shrink-0">✓</span>
                    {t}
                  </div>
                ))}
              </div>
              <button
                onClick={scrollToForm}
                className={`w-full py-4 rounded-xl text-white font-bold text-[15px] transition-all hover:-translate-y-0.5 shadow-lg ${theme.btn}`}
              >
                Get Free Counselling →
              </button>
              <a
                href="https://wa.me/919914773125"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-3 py-3.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold text-[14px] transition-all flex items-center justify-center gap-2"
              >
                <FiPhone size={14} /> WhatsApp for Quick Help
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14 items-center">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-amber-600 flex items-center gap-2 mb-3">
                <span className="w-6 h-[2px] bg-amber-500 rounded" /> About the Institution
              </p>
              <h2 className="text-[clamp(26px,3.5vw,38px)] font-extrabold leading-[1.1] tracking-tight text-slate-900 mb-5">
                Why {college.shortName} is a Top Choice
              </h2>
              <p className="text-[15.5px] text-slate-600 leading-relaxed mb-6">{college.about}</p>
              <ul className="space-y-3">
                {college.whyChoose.map((w) => (
                  <li key={w} className="flex items-start gap-3 text-[14.5px] text-slate-700">
                    <span className={`mt-[2px] w-5 h-5 rounded-full grid place-items-center text-[9px] font-extrabold shrink-0 ${theme.badge} text-white`}>✓</span>
                    {w}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                {college.image ? (
                  <img
                    src={college.image}
                    alt={`${college.name} campus`}
                    className="w-full h-72 sm:h-80 object-cover object-center"
                    onError={(e) => {
                      e.target.parentNode.className = `rounded-3xl bg-gradient-to-br ${theme.bg} h-72 sm:h-80 flex items-center justify-center`;
                      e.target.style.display = "none";
                    }}
                  />
                ) : (
                  <div className={`h-72 sm:h-80 bg-gradient-to-br ${theme.bg} flex flex-col items-center justify-center gap-2 text-white`}>
                    <span className="text-5xl font-extrabold">{college.shortName}</span>
                    <span className="text-sm text-white/80">{college.location}</span>
                  </div>
                )}
                {/* Creative Commons licences require crediting the photographer */}
                {college.imageCredit && (
                  <a
                    href={college.imageCredit.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-2 right-2 max-w-[90%] truncate rounded-md bg-black/45 px-2 py-0.5 text-[10px] text-white/85 hover:text-white"
                  >
                    {college.imageCredit.representative && "Representative image · "}Photo: {college.imageCredit.author} · {college.imageCredit.license}
                  </a>
                )}
              </div>
              <div className={`absolute -bottom-5 -left-5 ${theme.btn} text-white rounded-2xl shadow-xl p-4 float`}>
                <p className="text-[9px] font-bold uppercase tracking-wider opacity-70">Est.</p>
                <p className="text-2xl font-extrabold">{college.established}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Fees ── */}
      <section className="py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="text-center mb-10">
            <p className="text-[11px] font-bold uppercase tracking-widest text-amber-600 flex items-center justify-center gap-2 mb-2">
              <span className="w-6 h-[2px] bg-amber-500 rounded" /> Fee Structure <span className="w-6 h-[2px] bg-amber-500 rounded" />
            </p>
            <h2 className="text-[clamp(26px,3.5vw,40px)] font-extrabold tracking-tight">
              Complete Cost Breakdown
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
            {[
              { icon: "📚", label: "Annual Tuition", value: college.annualFees, note: "Per academic year" },
              { icon: "🏠", label: "Hostel Charges", value: college.hostel, note: "Per academic year" },
              { icon: "💰", label: "Total (4 Years)", value: college.totalFees4yr, note: "Tuition only" },
              { icon: "🎟️", label: "Entrance Exam", value: college.entranceExam, note: "Merit-based entry" },
            ].map((f) => (
              <div key={f.label} className={`rounded-2xl border p-5 ${theme.light}`}>
                <div className="text-2xl mb-2">{f.icon}</div>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">{f.label}</p>
                <p className="text-[16px] font-extrabold text-slate-900">{f.value}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{f.note}</p>
              </div>
            ))}
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-[14px] text-amber-800 flex items-start gap-3">
            <span className="text-xl shrink-0">💡</span>
            <div>
              <strong>Scholarship Note:</strong> {college.name} offers merit-based scholarships that can significantly reduce total fees. Contact our counsellor to find out the scholarship you qualify for based on your {college.entranceExam} score and 12th marks.
            </div>
          </div>
        </div>
      </section>

      {/* ── Branches ── */}
      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="text-center mb-10">
            <p className="text-[11px] font-bold uppercase tracking-widest text-amber-600 flex items-center justify-center gap-2 mb-2">
              <span className="w-6 h-[2px] bg-amber-500 rounded" /> Branch-Wise Details <span className="w-6 h-[2px] bg-amber-500 rounded" />
            </p>
            <h2 className="text-[clamp(26px,3.5vw,40px)] font-extrabold tracking-tight">
              Available Branches at {college.shortName}
            </h2>
          </div>
          <div className="overflow-x-auto rounded-2xl shadow border border-slate-200">
            <table className="w-full text-sm sm:min-w-[600px]">
              <thead>
                <tr className={`bg-gradient-to-r ${theme.bg} text-white`}>
                  <th className="px-3 sm:px-5 py-4 text-left text-[11px] font-bold uppercase tracking-wide">Branch</th>
                  <th className="px-3 sm:px-5 py-4 text-left text-[11px] font-bold uppercase tracking-wide">Code</th>
                  <th className="hidden sm:table-cell px-5 py-4 text-left text-[11px] font-bold uppercase tracking-wide">Seats/Year</th>
                  <th className="hidden sm:table-cell px-5 py-4 text-left text-[11px] font-bold uppercase tracking-wide">Avg Package</th>
                  <th className="px-3 sm:px-5 py-4 text-left text-[11px] font-bold uppercase tracking-wide">Action</th>
                </tr>
              </thead>
              <tbody>
                {college.branches.map((br, i) => (
                  <tr
                    key={br.code}
                    className={`border-t border-slate-100 hover:bg-blue-50/40 transition-colors ${i % 2 === 0 ? "bg-white" : "bg-slate-50/50"}`}
                  >
                    <td className="px-3 sm:px-5 py-4 font-extrabold text-slate-900 text-[13px] sm:text-[14px]">{br.name}</td>
                    <td className="px-3 sm:px-5 py-4">
                      <span className={`whitespace-nowrap text-[10px] font-bold px-2 py-1 rounded-md ${theme.badge} text-white`}>
                        {br.code}
                      </span>
                    </td>
                    <td className="hidden sm:table-cell px-5 py-4 text-slate-600">{br.seats ?? "—"}</td>
                    <td className="hidden sm:table-cell px-5 py-4 font-bold text-green-700">{br.avgPackage ?? "—"}</td>
                    <td className="px-3 sm:px-5 py-4">
                      <button
                        onClick={scrollToForm}
                        className={`whitespace-nowrap text-[11px] font-bold px-3 py-1.5 rounded-lg text-white transition-all hover:-translate-y-0.5 ${theme.btn}`}
                      >
                        Apply →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── Eligibility + Admission Process ── */}
      <section className="py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Eligibility */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-amber-600 flex items-center gap-2 mb-3">
                <span className="w-6 h-[2px] bg-amber-500 rounded" /> Eligibility Criteria
              </p>
              <h2 className="text-[clamp(22px,3vw,32px)] font-extrabold tracking-tight text-slate-900 mb-6">
                Who Can Apply?
              </h2>
              <div className="space-y-3">
                {college.eligibility.map((e) => (
                  <div
                    key={e}
                    className={`flex items-start gap-3 p-4 rounded-xl border ${theme.light}`}
                  >
                    <span className={`mt-[1px] w-5 h-5 rounded-full grid place-items-center text-[9px] font-extrabold shrink-0 ${theme.badge} text-white`}>
                      ✓
                    </span>
                    <span className="text-[14px] text-slate-700 leading-snug">{e}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Process */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-amber-600 flex items-center gap-2 mb-3">
                <span className="w-6 h-[2px] bg-amber-500 rounded" /> Admission Process
              </p>
              <h2 className="text-[clamp(22px,3vw,32px)] font-extrabold tracking-tight text-slate-900 mb-6">
                Step-by-Step Guide
              </h2>
              <div className="relative">
                <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-slate-200" />
                <div className="space-y-4">
                  {college.admissionProcess.map((step, i) => (
                    <div key={i} className="flex items-start gap-4 relative">
                      <div className={`relative z-10 w-8 h-8 rounded-full grid place-items-center text-[12px] font-extrabold text-white shrink-0 shadow-md ${theme.badge}`}>
                        {i + 1}
                      </div>
                      <div className="flex-1 bg-white rounded-xl border border-slate-200 px-4 py-3 shadow-sm">
                        <p className="text-[14px] text-slate-700 font-semibold leading-snug">{step}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Placements ── */}
      <section
        className={`py-14 sm:py-20 relative overflow-hidden text-white bg-gradient-to-br ${theme.bg}`}
      >
        <div className="absolute inset-0 cvp-dots opacity-40" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="text-center mb-10">
            <p className="text-[11px] font-bold uppercase tracking-widest text-amber-400 flex items-center justify-center gap-2 mb-2">
              <span className="w-6 h-[2px] bg-amber-400 rounded" /> Placements 2024 <span className="w-6 h-[2px] bg-amber-400 rounded" />
            </p>
            <h2 className="text-[clamp(26px,3.5vw,40px)] font-extrabold tracking-tight text-white">
              Career Outcomes at {college.shortName}
            </h2>
          </div>

          <div
            className={`grid gap-6 mb-10 ${
              college.placementRate && college.placementRate !== "—"
                ? "sm:grid-cols-3"
                : "sm:grid-cols-2 max-w-3xl mx-auto"
            }`}
          >
            {[
              { label: "Average Package", value: college.avgPackage, icon: "💼" },
              { label: "Highest Package", value: college.highestPackage, icon: "🏆" },
              { label: "Placement Rate", value: college.placementRate, icon: "📊" },
            ]
              .filter((s) => s.value && s.value !== "—")
              .map((s) => (
              <div key={s.label} className="bg-white/10 border border-white/15 rounded-2xl p-6 text-center backdrop-blur-sm">
                <div className="text-3xl mb-3">{s.icon}</div>
                <p className="text-[13px] text-white/60 font-semibold mb-1">{s.label}</p>
                <p className="text-[28px] font-extrabold text-amber-400">{s.value}</p>
              </div>
            ))}
          </div>

          <div>
            <p className="text-center text-[13px] text-white/50 font-bold uppercase tracking-wider mb-5">
              Top Recruiting Companies
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {college.topRecruiters.map((r) => (
                <span
                  key={r}
                  className="px-4 py-2 bg-white/10 border border-white/15 rounded-full text-[13px] font-bold text-white backdrop-blur-sm"
                >
                  {r}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Campuses ── */}
      {college.campuses.length > 1 && (
        <section className="py-14 sm:py-20 bg-slate-50">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="text-center mb-8">
              <h2 className="text-[clamp(22px,3vw,34px)] font-extrabold tracking-tight">
                {college.name} — Campus Locations
              </h2>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {college.campuses.map((c) => (
                <div
                  key={c}
                  className={`flex items-center gap-2.5 px-5 py-3 rounded-xl border font-bold text-[14px] ${theme.light} ${theme.accent}`}
                >
                  <FiMapPin size={14} />
                  {c}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Other Colleges ── */}
      <section className="py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-[clamp(20px,2.5vw,30px)] font-extrabold tracking-tight">
              Explore Other Colleges
            </h2>
            <Link
              to="/engineering"
              className="text-[13px] font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1 transition-colors"
            >
              View All <FiArrowRight size={13} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherColleges.map((oc) => {
              const ot = colorThemes[oc.color] || colorThemes.blue;
              return (
                <Link
                  key={oc.id}
                  to={`/engineering/${oc.id}`}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all"
                >
                  <div className={`h-32 bg-gradient-to-br ${ot.bg} relative overflow-hidden`}>
                    {oc.image && <img
                      src={oc.image}
                      alt={oc.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => { e.target.style.display = "none"; }}
                    />}
                    {/* Shade only the bottom, behind the college name */}
                    <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/75 to-transparent" />
                    <div className="absolute inset-0 flex items-end p-3">
                      <span className="text-white font-extrabold text-[13px] leading-tight">{oc.name}</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] text-slate-400 font-semibold flex items-center gap-1 mb-2">
                      <FiMapPin size={10} /> {oc.location}
                    </p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[9px] text-slate-400 uppercase font-bold">Avg Package</p>
                        <p className="text-[13px] font-extrabold text-green-700">{oc.avgPackage}</p>
                      </div>
                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg text-white ${ot.badge}`}>
                        View →
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section
        className={`relative overflow-hidden py-14 sm:py-20 text-white text-center bg-gradient-to-br ${theme.bg}`}
      >
        <div className="absolute inset-0 cvp-dots opacity-40" />
        <div className="relative z-10 max-w-[900px] mx-auto px-5 sm:px-8">
          <h2 className="text-[clamp(26px,4vw,46px)] font-extrabold leading-tight tracking-tight mb-4">
            Ready to Join {college.name}?
          </h2>
          <p className="text-white/70 text-[16px] mb-8 max-w-[46ch] mx-auto leading-relaxed">
            Our counsellors will map your {college.entranceExam} score, 12th marks, and budget
            to the best branch available — and guide you through every step.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={scrollToForm}
              className="inline-flex items-center gap-2 px-8 py-[16px] rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 text-slate-900 font-bold text-[15px] shadow-[0_8px_28px_rgba(251,146,60,.40)] hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(251,146,60,.50)] transition-all"
            >
              Get Free Counselling <FiArrowRight />
            </button>
            <Link
              to="/engineering"
              className="inline-flex items-center gap-2 px-8 py-[16px] rounded-xl border-[1.5px] border-white/20 bg-white/[0.07] text-white font-bold text-[15px] hover:bg-white/[0.14] hover:border-white/40 transition-all"
            >
              <FiArrowLeft size={14} /> All Colleges
            </Link>
          </div>
        </div>
      </section>

      {/* ── Form ── */}
      <EngineeringJobsForm ref={formRef} />
    </div>
  );
};

export default EngineeringCollegeDetail;
