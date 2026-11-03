import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import axios from "axios";
import {
  FiPlay,
  FiCheck,
  FiX,
  FiRotateCw,
  FiClock,
  FiAward,
  FiUsers,
  FiCalendar,
  FiLayers,
} from "react-icons/fi";
import {
  FaWhatsapp,
  FaUserGraduate,
  FaUserMd,
  FaUserNurse,
  FaHandHoldingMedical,
  FaHardHat,
  FaLaptopCode,
  FaBriefcase,
} from "react-icons/fa";
import SEO from "../components/SEO";
import { getTrackingData, trackFormSubmission } from "../utils/tracking";
import {
  germanVideos,
  demoClasses,
  germanPathways,
  coreSkills,
  germanLevels,
} from "../data/germanData";

/*
  Design tokens (German flag + site navy)
  ink #0E1B3D · paper #F7F8FB · gold #F2B705 · red #D7261E · slate #4A5470 · line #DCE1EA
  Display type: Barlow Condensed (a nod to German DIN signage lettering), body: Inter.
*/

const API_URL = import.meta.env.VITE_API_URL;
const WHATSAPP_URL =
  "https://wa.me/919914773125?text=Hello%20CaptonVisaPoint%2C%20I%20want%20to%20learn%20German.";
const DISPLAY_FONT_URL =
  "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800&display=swap";
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1920&q=75";
const GATE_IMAGE = "/capitals/de.webp";

const EMPTY_FORM = { name: "", city: "", phone: "", email: "" };

const display = { fontFamily: "'Barlow Condensed', 'Inter', sans-serif" };

// CEFR bands mapped onto the flag colours
const BANDS = {
  A: {
    label: "Basic user",
    range: "A1–A2",
    tile: "bg-gradient-to-br from-[#FFD23F] via-[#F7B500] to-[#E89B00] text-[#0E1B3D]",
    soft: "bg-[#0E1B3D]/10",
    on: "bg-[#0E1B3D]",
    off: "bg-[#0E1B3D]/15",
    bar: "bg-[#F2B705]",
  },
  B: {
    label: "Independent user",
    range: "B1–B2",
    tile: "bg-gradient-to-br from-[#F04A3E] via-[#D7261E] to-[#A5141A] text-white",
    soft: "bg-white/15",
    on: "bg-white",
    off: "bg-white/25",
    bar: "bg-[#D7261E]",
  },
  C: {
    label: "Proficient user",
    range: "C1–C2",
    tile: "bg-gradient-to-br from-[#25407F] via-[#14275A] to-[#0A1330] text-white",
    soft: "bg-white/10",
    on: "bg-[#F2B705]",
    off: "bg-white/20",
    bar: "bg-[#0E1B3D]",
  },
};

// Facts taken from the German course in coachingData.js
const HIGHLIGHTS = [
  { icon: FiLayers, value: "A1 to C1", label: "Every level, one institute", tint: "bg-black text-white" },
  { icon: FiAward, value: "Goethe & telc", label: "Exam preparation included", tint: "bg-[#D7261E] text-white" },
  { icon: FiUsers, value: "Max 12", label: "Students in each batch", tint: "bg-[#F2B705] text-[#0E1B3D]" },
  { icon: FiCalendar, value: "4 batches", label: "Morning, day, evening, weekend", tint: "bg-[#0E1B3D] text-white" },
];

const PROFESSIONS = [
  { icon: FaUserGraduate, label: "Students", tint: "bg-blue-50 text-blue-800 ring-blue-200" },
  { icon: FaUserMd, label: "Doctors", tint: "bg-rose-50 text-rose-700 ring-rose-200" },
  { icon: FaUserNurse, label: "Nurses", tint: "bg-teal-50 text-teal-700 ring-teal-200" },
  { icon: FaHandHoldingMedical, label: "Physiotherapists", tint: "bg-violet-50 text-violet-700 ring-violet-200" },
  { icon: FaHardHat, label: "Engineers", tint: "bg-amber-50 text-amber-800 ring-amber-200" },
  { icon: FaLaptopCode, label: "IT professionals", tint: "bg-sky-50 text-sky-700 ring-sky-200" },
  { icon: FaBriefcase, label: "MBA", tint: "bg-slate-100 text-slate-700 ring-slate-300" },
];

const SKILL_TINTS = [
  "from-[#F04A3E] to-[#B5161B]",
  "from-[#25407F] to-[#0E1B3D]",
  "from-[#FFD23F] to-[#E89B00]",
  "from-slate-700 to-black",
];

const scrollToEnquiry = () => {
  const form = document.getElementById("enquire");
  form?.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => form?.querySelector("input")?.focus({ preventScroll: true }), 600);
};

// Small German speech bubble used as decoration around the hero video
const Bubble = ({ children, className = "", tail = "left", float = 0, reduceMotion }) => (
  <motion.span
    aria-hidden="true"
    animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: float }}
    style={display}
    className={`absolute z-20 px-4 py-2 rounded-2xl text-lg sm:text-xl font-bold shadow-xl ${className}`}
  >
    {children}
    <span
      className={`absolute -bottom-1.5 w-3.5 h-3.5 rotate-45 bg-inherit ${
        tail === "left" ? "left-5" : "right-5"
      }`}
    />
  </motion.span>
);

// Poster + play button; loads the YouTube player only when clicked.
// Shows "coming soon" when no video ID is set in germanData.js.
const VideoCard = ({ videoId, poster, title, badge }) => {
  const [playing, setPlaying] = useState(false);

  if (videoId && playing) {
    return (
      <div className="relative w-full aspect-video overflow-hidden rounded-2xl bg-black shadow-2xl">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
    );
  }

  const image = videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : poster;

  return (
    <button
      type="button"
      onClick={() => videoId && setPlaying(true)}
      disabled={!videoId}
      aria-label={videoId ? `Play: ${title}` : `${title} (video coming soon)`}
      className="group relative block w-full aspect-video overflow-hidden rounded-2xl bg-[#0E1B3D] shadow-2xl ring-1 ring-white/10 enabled:cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F2B705]"
    >
      <img
        src={image}
        alt=""
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-[#0A1330]/90 via-[#0A1330]/30 to-[#0A1330]/10" />
      {badge && (
        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-[#0E1B3D] text-xs font-bold">
          {badge}
        </span>
      )}
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="relative flex items-center justify-center">
          <span className="absolute w-24 h-24 rounded-full bg-[#F2B705]/30 motion-safe:animate-ping" />
          <span className="relative w-[72px] h-[72px] rounded-full bg-[#F2B705] text-[#0E1B3D] flex items-center justify-center shadow-[0_10px_40px_rgba(242,183,5,0.55)] group-enabled:group-hover:scale-110 transition-transform">
            <FiPlay className="text-3xl ml-1" aria-hidden="true" />
          </span>
        </span>
      </span>
      {!videoId && (
        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/40 backdrop-blur text-white/90 text-xs font-medium whitespace-nowrap">
          Video coming soon
        </span>
      )}
    </button>
  );
};

// Flip tile: front shows the level and progress, back shows the syllabus
const LevelTile = ({ level, index, reduceMotion }) => {
  const [flipped, setFlipped] = useState(false);
  const band = BANDS[level.band];
  return (
    <div className="h-[19rem] sm:h-[22rem] [perspective:1400px]">
      <motion.button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        animate={{ rotateY: flipped ? 180 : 0 }}
        whileHover={reduceMotion || flipped ? undefined : { y: -6 }}
        transition={{ duration: reduceMotion ? 0 : 0.6, ease: [0.4, 0, 0.2, 1] }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full h-full text-left rounded-3xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F2B705]/70 focus-visible:ring-offset-2"
        aria-label={`${level.level} ${level.name}: ${flipped ? "hide" : "show"} syllabus`}
        aria-pressed={flipped}
      >
        {/* Front */}
        <div
          className={`absolute inset-0 overflow-hidden rounded-3xl p-7 flex flex-col shadow-[0_20px_50px_-20px_rgba(14,27,61,0.55)] ${band.tile}`}
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Oversized watermark letter */}
          <span
            style={display}
            className="pointer-events-none absolute -right-4 -bottom-10 text-[13rem] leading-none font-extrabold opacity-[0.12] select-none"
            aria-hidden="true"
          >
            {level.level}
          </span>

          <div className="flex items-start justify-between">
            <span style={display} className="text-[6.5rem] leading-[0.8] font-extrabold tracking-tight">
              {level.level}
            </span>
            {/* Progress staircase: how far along the A1 → C2 path this level is */}
            <span className="flex items-end gap-1 h-12" aria-hidden="true">
              {germanLevels.map((_, i) => (
                <span
                  key={i}
                  className={`w-2 rounded-sm ${i <= index ? band.on : band.off}`}
                  style={{ height: `${(i + 1) * 16}%` }}
                />
              ))}
            </span>
          </div>

          <span style={display} className="mt-5 text-3xl font-bold">
            {level.name}
          </span>
          <span className="mt-1.5 inline-flex items-center gap-1.5 text-sm opacity-85">
            <FiClock aria-hidden="true" /> {level.duration}
          </span>

          <span
            className={`relative mt-auto inline-flex items-center gap-2 self-start rounded-full px-4 py-2 text-sm font-semibold backdrop-blur ${band.soft}`}
          >
            <FiRotateCw aria-hidden="true" /> Tap for syllabus
          </span>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 overflow-hidden rounded-3xl bg-white flex flex-col shadow-[0_20px_50px_-20px_rgba(14,27,61,0.45)] ring-1 ring-[#DCE1EA]"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className={`px-7 py-4 flex items-center justify-between ${band.tile}`}>
            <span style={display} className="text-3xl font-bold">
              {level.level} {level.name}
            </span>
            <FiRotateCw aria-hidden="true" />
          </div>
          <ul className="px-7 py-5 space-y-2.5 text-[15px] text-[#4A5470]">
            {level.syllabus.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span className="mt-1 w-4 h-4 shrink-0 rounded-full bg-green-100 text-green-700 flex items-center justify-center">
                  <FiCheck className="text-[10px]" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </motion.button>
    </div>
  );
};

const GermanLanguage = () => {
  const reduceMotion = useReducedMotion();
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  // Load the display face for this page only
  useEffect(() => {
    if (document.getElementById("font-barlow-condensed")) return;
    const link = document.createElement("link");
    link.id = "font-barlow-condensed";
    link.rel = "stylesheet";
    link.href = DISPLAY_FONT_URL;
    document.head.appendChild(link);
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    const payload = {
      ...form,
      service: "Language Coaching",
      message: "[German Language Page]\nWants to learn German language",
      ...getTrackingData(),
    };

    try {
      const res = await axios.post(`${API_URL}/leads`, payload);
      if (res.data.success) {
        trackFormSubmission("Language Coaching", payload);
        setStatus({
          type: "success",
          message: "Details sent. Our German trainer will call you soon.",
        });
        setForm(EMPTY_FORM);
      }
    } catch (error) {
      console.error("German enquiry error:", error);
      setStatus({
        type: "error",
        message:
          error.response?.data?.message ||
          "Your details were not sent. Check your connection and try again, or message us on WhatsApp.",
      });
    } finally {
      setLoading(false);
    }
  };

  // Page-load sequence for the hero only
  const rise = (i) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.1 + i * 0.1, duration: 0.55, ease: "easeOut" },
        };

  // Inherit the sentence size; index.css forces 16px on tel/email inputs on mobile
  // (an iOS zoom fix that is not needed here, as these are larger than 16px)
  const blankStyle = { fontSize: "inherit" };

  const blank =
    "ml-2 mr-0.5 px-1 pb-0.5 bg-transparent border-b-[3px] border-[#F2B705] text-[#D7261E] font-semibold placeholder:text-[#4A5470]/40 placeholder:font-medium focus:outline-none focus:border-[#D7261E] focus:bg-[#FFF8E1] rounded-t transition-colors";

  return (
    <div className="bg-[#F7F8FB] text-[#0E1B3D] overflow-x-hidden">
      <SEO
        title="German Language Course (A1–C1)"
        description="Learn German from A1 to C1 with Capton Visa Point. Goethe & telc exam preparation, live classes, small batches and free demo class — for students, doctors, nurses, engineers and Ausbildung aspirants."
        keywords="German language course, learn German A1 C1, German classes near me, Goethe exam preparation, telc German exam, German A1 course, German B1 course, German B2 course, German for Ausbildung, German for nurses, German for doctors, German language institute India"
        canonicalPath="/german-language"
        image="/og/german-language.jpg"
      />

      {/* ===== Hero ===== */}
      <section className="relative isolate">
        <img fetchPriority="high"
          src={HERO_IMAGE}
          alt=""
          className="absolute inset-0 -z-20 w-full h-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0A1330]/95 via-[#0E1B3D]/85 to-[#0E1B3D]/55" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#0A1330]/80 to-transparent" />
        <div className="absolute -top-32 -right-32 -z-10 w-[480px] h-[480px] rounded-full bg-[#F2B705]/20 blur-3xl" />

        {/* Flag ribbon */}
        <div className="flex h-1.5" aria-hidden="true">
          <span className="flex-1 bg-black" />
          <span className="flex-1 bg-[#D7261E]" />
          <span className="flex-1 bg-[#F2B705]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-36 sm:pb-40">
          <motion.p
            {...rise(0)}
            className="inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-white/10 ring-1 ring-white/20 backdrop-blur text-white text-sm font-medium"
          >
            <span className="flex h-5 w-7 overflow-hidden rounded-full" aria-hidden="true">
              <span className="flex-1 bg-black" />
              <span className="flex-1 bg-[#D7261E]" />
              <span className="flex-1 bg-[#F2B705]" />
            </span>
            German language course from A1 to C1
          </motion.p>

          <motion.h1
            {...rise(1)}
            style={display}
            className="mt-6 max-w-4xl text-white text-[3.25rem] sm:text-7xl lg:text-[5.5rem] leading-[0.92] font-extrabold tracking-tight"
          >
            Speak German.
            <br />
            <span className="bg-gradient-to-r from-[#FFD23F] via-[#F7B500] to-[#FF8A3D] bg-clip-text text-transparent">
              Live your German dream.
            </span>
          </motion.h1>

          <motion.p {...rise(2)} className="mt-6 max-w-2xl text-lg sm:text-xl leading-8 text-white/80">
            Live classes with certified trainers, Goethe and telc exam
            preparation, and small batches for students, doctors, nurses and
            working professionals.
          </motion.p>

          <div className="mt-12 lg:mt-14 grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-14 items-center">
            {/* Video with German speech bubbles */}
            <motion.div {...rise(3)} className="relative mx-2 sm:mx-6 lg:mx-0">
              <Bubble reduceMotion={reduceMotion} className="-top-6 -left-2 sm:-left-6 bg-[#F2B705] text-[#0E1B3D]">
                Hallo!
              </Bubble>
              <Bubble reduceMotion={reduceMotion} float={1.2} tail="right" className="-top-5 right-4 sm:right-10 bg-[#D7261E] text-white">
                Wie geht&apos;s?
              </Bubble>
              <Bubble reduceMotion={reduceMotion} float={2.4} className="-bottom-5 left-8 sm:left-16 bg-white text-[#0E1B3D]">
                Ich spreche Deutsch
              </Bubble>
              <div className="rounded-[1.75rem] p-2 bg-white/10 ring-1 ring-white/20 backdrop-blur">
                <VideoCard
                  videoId={germanVideos.hero}
                  poster={GATE_IMAGE}
                  title="Learn German with Capton Visa Point"
                />
              </div>
            </motion.div>

            {/* Fill-in-the-blank enquiry card */}
            <motion.form
              {...rise(4)}
              id="enquire"
              onSubmit={handleSubmit}
              className="relative scroll-mt-32 rounded-[1.75rem] bg-white p-6 sm:p-9 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
            >
              <div className="absolute inset-x-8 -top-1.5 flex h-1.5 overflow-hidden rounded-full" aria-hidden="true">
                <span className="flex-1 bg-black" />
                <span className="flex-1 bg-[#D7261E]" />
                <span className="flex-1 bg-[#F2B705]" />
              </div>
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-lg font-semibold">Book your free demo class</h2>
                <span className="shrink-0 px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-semibold ring-1 ring-green-200">
                  Free
                </span>
              </div>
              <p className="mt-1 text-sm text-[#4A5470]">
                Fill in the blanks and our trainer will call you.
              </p>

              <div
                style={display}
                className="mt-6 text-[1.75rem] sm:text-[2.1rem] leading-[1.55] font-semibold tracking-tight"
              >
                <p>
                  I am
                  <input
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="your name"
                    aria-label="Your name"
                    autoComplete="name"
                    className={`${blank} w-[8.5ch]`}
                    style={blankStyle}
                  />
                  , I want to learn German.
                </p>
                <p>
                  I am from
                  <input
                    name="city"
                    required
                    value={form.city}
                    onChange={handleChange}
                    placeholder="your city"
                    aria-label="Your city"
                    autoComplete="address-level2"
                    className={`${blank} w-[8ch]`}
                    style={blankStyle}
                  />
                  .
                </p>
                <p>
                  Call me on
                  <input
                    name="phone"
                    type="tel"
                    required
                    pattern="[0-9+\s-]{10,15}"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="phone number"
                    aria-label="Your phone number"
                    autoComplete="tel"
                    className={`${blank} w-[11ch]`}
                    style={blankStyle}
                  />
                </p>
                <p>
                  or email
                  <input
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@email.com"
                    aria-label="Your email"
                    autoComplete="email"
                    className={`${blank} w-[13ch] sm:w-[15ch]`}
                    style={blankStyle}
                  />
                  .
                </p>
              </div>

              {status.message && (
                <p
                  role="status"
                  className={`mt-5 flex items-start gap-2 rounded-xl px-4 py-3 text-sm ${
                    status.type === "success"
                      ? "bg-green-50 text-green-800"
                      : "bg-red-50 text-[#B5161B]"
                  }`}
                >
                  {status.type === "success" ? (
                    <FiCheck className="mt-0.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <FiX className="mt-0.5 shrink-0" aria-hidden="true" />
                  )}
                  {status.message}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-7 w-full h-14 rounded-2xl bg-gradient-to-r from-[#FFD23F] via-[#F7B500] to-[#F2A900] text-[#0E1B3D] text-lg font-bold shadow-[0_12px_30px_-8px_rgba(242,169,0,0.7)] hover:brightness-105 active:translate-y-px disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0E1B3D]/30 transition"
              >
                {loading ? "Sending…" : "Send my details"}
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-[#4A5470] hover:text-green-700 transition-colors"
              >
                <FaWhatsapp className="text-lg text-green-600" aria-hidden="true" />
                Prefer WhatsApp? Message us directly
              </a>
            </motion.form>
          </div>
        </div>
      </section>

      {/* ===== Highlights band (overlaps hero) ===== */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 rounded-3xl bg-white shadow-[0_25px_60px_-25px_rgba(14,27,61,0.35)] ring-1 ring-[#DCE1EA] overflow-hidden">
          {HIGHLIGHTS.map((h, i) => (
            <div
              key={h.value}
              className={`flex items-center gap-4 p-5 sm:p-7 border-[#DCE1EA] ${
                i % 2 === 1 ? "border-l" : ""
              } ${i === 2 ? "lg:border-l" : ""} ${i >= 2 ? "max-lg:border-t" : ""}`}
            >
              <span className={`w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center text-xl ${h.tint}`}>
                <h.icon aria-hidden="true" />
              </span>
              <span>
                <span style={display} className="block text-2xl sm:text-3xl font-bold leading-none">
                  {h.value}
                </span>
                <span className="mt-1 block text-xs sm:text-sm text-[#4A5470]">{h.label}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Why German ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Photo collage with German road signpost */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-[#F2B705]/30 via-transparent to-[#D7261E]/20 blur-2xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl">
              <img
                src={GATE_IMAGE}
                alt="Brandenburg Gate in Berlin at dusk"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1330]/70 via-transparent to-transparent" />
              <p className="absolute bottom-6 left-6 right-40 text-white">
                <span style={display} className="block text-3xl font-bold leading-none">
                  Willkommen in Deutschland
                </span>
                <span className="mt-1 block text-sm text-white/80">Welcome to Germany</span>
              </p>
            </div>

            {/* Yellow German direction sign (Wegweiser) */}
            <div className="absolute -right-3 sm:-right-8 bottom-10 w-44 sm:w-52" aria-hidden="true">
              <div className="absolute left-1/2 -translate-x-1/2 top-0 -bottom-16 w-2 rounded-full bg-gradient-to-b from-slate-300 to-slate-500 shadow" />
              <div className="relative space-y-2">
                {germanPathways.map((p, i) => {
                  const right = i % 2 === 0;
                  return (
                    <div
                      key={p}
                      style={{
                        ...display,
                        clipPath: right
                          ? "polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%)"
                          : "polygon(12% 0, 100% 0, 100% 100%, 12% 100%, 0 50%)",
                      }}
                      className={`relative h-9 sm:h-10 flex items-center bg-[#F7B500] text-black text-base sm:text-lg font-bold drop-shadow ${
                        right ? "ml-4 pl-3 pr-6" : "mr-4 justify-end pr-3 pl-6"
                      }`}
                    >
                      {p}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <h2
              style={display}
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[0.92] tracking-tight"
            >
              Going to Germany?
              <br />
              Start with German.
            </h2>
            <p className="mt-8 text-lg leading-8 text-[#4A5470] max-w-xl">
              If you are planning to go to Germany, learning German is not
              optional. It is the first step for your visa, your university or
              Ausbildung interview, your job, and everyday life once you land.
            </p>

            <p className="mt-8 text-sm font-semibold text-[#0E1B3D]">
              Our German batches include
            </p>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {PROFESSIONS.map((p) => (
                <li
                  key={p.label}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold ring-1 ${p.tint}`}
                >
                  <p.icon aria-hidden="true" /> {p.label}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                onClick={scrollToEnquiry}
                className="h-14 px-8 rounded-2xl bg-[#0E1B3D] hover:bg-[#1a2b57] text-white text-base font-semibold shadow-[0_12px_30px_-10px_rgba(14,27,61,0.6)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F2B705]/60 transition-colors"
              >
                Book free counselling
              </button>
              <a
                href="#demo-classes"
                className="h-14 px-7 inline-flex items-center gap-2.5 rounded-2xl bg-white ring-1 ring-[#DCE1EA] hover:ring-[#0E1B3D] text-base font-semibold transition"
              >
                <span className="w-7 h-7 rounded-full bg-[#D7261E] text-white flex items-center justify-center">
                  <FiPlay className="text-xs ml-0.5" aria-hidden="true" />
                </span>
                Watch a demo class
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Four core skills ===== */}
      <section className="relative bg-white py-24 sm:py-32 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.5] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, #DCE1EA 1px, transparent 0)",
            backgroundSize: "26px 26px",
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 style={display} className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-[0.95]">
              Learn the four core skills
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#4A5470]">
              Every class trains all four, the same skills tested in Goethe and
              telc exams.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {coreSkills.map((skill, i) => (
              <div
                key={skill.title}
                className="group relative overflow-hidden rounded-3xl bg-white p-5 sm:p-7 ring-1 ring-[#DCE1EA] shadow-[0_15px_40px_-25px_rgba(14,27,61,0.45)] hover:-translate-y-1.5 hover:shadow-[0_25px_50px_-20px_rgba(14,27,61,0.4)] transition-all duration-300"
              >
                <span
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${SKILL_TINTS[i]} text-white flex items-center justify-center text-xl sm:text-2xl shadow-lg`}
                >
                  <skill.icon aria-hidden="true" />
                </span>
                <h3 style={display} className="mt-5 sm:mt-6 text-2xl sm:text-3xl font-bold leading-tight">
                  {skill.title}
                </h3>
                <p className="mt-0.5 text-sm font-semibold text-[#D7261E]" lang="de">
                  {skill.de}
                </p>
                <p className="relative mt-3 text-sm sm:text-[15px] leading-6 sm:leading-7 text-[#4A5470]">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Demo classes ===== */}
      <section id="demo-classes" className="relative isolate overflow-hidden bg-[#0A1330] text-white scroll-mt-28">
        <div className="absolute -top-40 left-1/4 -z-10 w-[600px] h-[600px] rounded-full bg-[#2B4BA0]/40 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="grid lg:grid-cols-[1fr_auto] gap-6 lg:items-end">
            <div className="max-w-3xl">
              <h2 style={display} className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-[0.95]">
                Watch our German demo classes
              </h2>
              <p className="mt-5 text-lg leading-8 text-white/70">
                Two short sample lessons, so you know exactly how our classes
                feel before you join.
              </p>
            </div>
            <button
              onClick={scrollToEnquiry}
              className="justify-self-start h-12 px-6 rounded-2xl bg-white/10 ring-1 ring-white/20 hover:bg-white/15 text-sm font-semibold transition-colors"
            >
              Join a live demo for free
            </button>
          </div>

          <div className="mt-14 grid md:grid-cols-2 gap-x-10 gap-y-14">
            {demoClasses.map((demo, i) => (
              <article key={demo.key}>
                <VideoCard
                  videoId={germanVideos[demo.key]}
                  poster={demo.poster}
                  title={demo.title}
                  badge={`Demo class ${i + 1}`}
                />
                <ul className="mt-6 flex gap-2">
                  {demo.tags.map((t) => (
                    <li key={t} className="px-3 py-1 rounded-full bg-[#F2B705]/15 text-[#FFD23F] text-xs font-semibold">
                      {t}
                    </li>
                  ))}
                </ul>
                <h3 style={display} className="mt-3 text-3xl font-bold">
                  {demo.title.replace(/^Demo class \d+: /, "")}
                </h3>
                <p className="mt-2 leading-7 text-white/70 max-w-[52ch]">{demo.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Levels & syllabus ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="grid lg:grid-cols-[1fr_auto] gap-10 lg:items-end">
          <div className="max-w-2xl">
            <h2 style={display} className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-[0.95]">
              German levels and syllabus
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#4A5470]">
              Our courses follow the CEFR levels used by Goethe-Institut and
              telc exams. Tap a level to see what you will learn.
            </p>
          </div>

          {/* CEFR band legend: the flag, read as a progression */}
          <dl className="grid grid-cols-3 gap-1.5 w-full lg:w-[440px]">
            {Object.values(BANDS).map((band) => (
              <div key={band.range}>
                <span className={`block h-2.5 rounded-full ${band.bar}`} />
                <dt style={display} className="mt-3 text-2xl font-bold leading-none">
                  {band.range}
                </dt>
                <dd className="mt-1 text-sm text-[#4A5470]">{band.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {germanLevels.map((level, i) => (
            <LevelTile key={level.level} level={level} index={i} reduceMotion={reduceMotion} />
          ))}
        </div>
      </section>

      {/* ===== Closing banner ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 sm:pb-32">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-[#0E1B3D] px-7 py-14 sm:px-14 sm:py-20">
          <img
            src={HERO_IMAGE}
            alt=""
            loading="lazy"
            className="absolute inset-y-0 right-0 -z-20 h-full w-full lg:w-2/3 object-cover opacity-60"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0E1B3D] via-[#0E1B3D]/90 to-[#0E1B3D]/30" />
          <div className="absolute top-0 inset-x-0 flex h-1.5" aria-hidden="true">
            <span className="flex-1 bg-black" />
            <span className="flex-1 bg-[#D7261E]" />
            <span className="flex-1 bg-[#F2B705]" />
          </div>

          <p lang="de" style={display} className="text-2xl font-semibold text-[#FFD23F]">
            Los geht&apos;s!
          </p>
          <h2
            style={display}
            className="mt-2 max-w-2xl text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[0.92] tracking-tight text-white"
          >
            Start with a free demo class this week.
          </h2>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              onClick={scrollToEnquiry}
              className="h-14 px-8 rounded-2xl bg-gradient-to-r from-[#FFD23F] via-[#F7B500] to-[#F2A900] text-[#0E1B3D] text-base font-bold shadow-[0_12px_30px_-8px_rgba(242,169,0,0.7)] hover:brightness-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40 transition"
            >
              Book free counselling
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="h-14 px-7 inline-flex items-center gap-2.5 rounded-2xl bg-white/10 ring-1 ring-white/25 hover:bg-white/15 text-white text-base font-semibold backdrop-blur transition-colors"
            >
              <FaWhatsapp className="text-xl text-green-400" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GermanLanguage;
