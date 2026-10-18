import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import axios from "axios";
import { FiPlay, FiCheck, FiX, FiRotateCw, FiClock } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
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
  Design tokens for this page (German flag + site navy)
  ink   #0E1B3D   paper #F7F8FB   gold #F2B705
  red   #D7261E   slate #4A5470   line  #DCE1EA
  Display type: Barlow Condensed, a nod to German DIN signage lettering.
*/

const API_URL = import.meta.env.VITE_API_URL;
const WHATSAPP_URL =
  "https://wa.me/919914773125?text=Hello%20CaptonVisaPoint%2C%20I%20want%20to%20learn%20German.";
const DISPLAY_FONT_URL =
  "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&display=swap";

const EMPTY_FORM = { name: "", city: "", phone: "", email: "" };

// CEFR bands mapped onto the flag colours
const BANDS = {
  A: {
    label: "Basic user",
    range: "A1–A2",
    tile: "bg-[#F2B705] text-[#0E1B3D]",
    hint: "bg-[#0E1B3D]/10",
    bar: "bg-[#F2B705]",
  },
  B: {
    label: "Independent user",
    range: "B1–B2",
    tile: "bg-[#D7261E] text-white",
    hint: "bg-white/15",
    bar: "bg-[#D7261E]",
  },
  C: {
    label: "Proficient user",
    range: "C1–C2",
    tile: "bg-[#0E1B3D] text-white",
    hint: "bg-white/10",
    bar: "bg-[#0E1B3D]",
  },
};

const display = { fontFamily: "'Barlow Condensed', 'Inter', sans-serif" };

const scrollToEnquiry = () => {
  const form = document.getElementById("enquire");
  form?.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => form?.querySelector("input")?.focus({ preventScroll: true }), 500);
};

// YouTube embed, or a quiet placeholder until a video ID is set in germanData.js
const VideoFrame = ({ videoId, title, tone = "light" }) =>
  videoId ? (
    <div className="relative w-full aspect-video overflow-hidden rounded-lg bg-black">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 w-full h-full"
      />
    </div>
  ) : (
    <div
      className={`relative w-full aspect-video rounded-lg flex flex-col items-center justify-center gap-3 ${
        tone === "dark"
          ? "bg-white/[0.06] text-white/70"
          : "bg-[#0E1B3D] text-white/70"
      }`}
    >
      <span className="w-16 h-16 rounded-full bg-[#F2B705] text-[#0E1B3D] flex items-center justify-center">
        <FiPlay className="text-2xl ml-1" aria-hidden="true" />
      </span>
      <span className="text-sm">Video coming soon</span>
    </div>
  );

// Flip tile: front shows the level, back shows the syllabus
const LevelTile = ({ level, reduceMotion }) => {
  const [flipped, setFlipped] = useState(false);
  const band = BANDS[level.band];
  return (
    <div className="h-80 [perspective:1400px]">
      <motion.button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.6, ease: [0.4, 0, 0.2, 1] }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full h-full text-left rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F2B705]/60 focus-visible:ring-offset-2"
        aria-label={`${level.level} ${level.name}: ${flipped ? "hide" : "show"} syllabus`}
        aria-pressed={flipped}
      >
        {/* Front */}
        <div
          className={`absolute inset-0 rounded-lg p-7 flex flex-col ${band.tile}`}
          style={{ backfaceVisibility: "hidden" }}
        >
          <span
            style={display}
            className="text-[7rem] leading-[0.8] font-bold tracking-tight"
          >
            {level.level}
          </span>
          <span style={display} className="mt-4 text-3xl font-semibold">
            {level.name}
          </span>
          <span className="mt-1 inline-flex items-center gap-1.5 text-sm opacity-80">
            <FiClock aria-hidden="true" /> {level.duration}
          </span>
          <span
            className={`mt-auto inline-flex items-center gap-2 self-start rounded-full px-4 py-2 text-sm font-medium ${band.hint}`}
          >
            <FiRotateCw aria-hidden="true" /> Tap for syllabus
          </span>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 rounded-lg p-7 bg-white border border-[#DCE1EA] flex flex-col"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className="flex items-baseline justify-between">
            <span style={display} className="text-3xl font-bold text-[#0E1B3D]">
              {level.level} {level.name}
            </span>
            <FiRotateCw className="text-[#4A5470]" aria-hidden="true" />
          </div>
          <span className={`mt-3 h-1 w-10 rounded-full ${band.bar}`} />
          <ul className="mt-5 space-y-2.5 text-[15px] text-[#4A5470]">
            {level.syllabus.map((item) => (
              <li key={item} className="flex gap-2.5">
                <FiCheck className="mt-1 shrink-0 text-[#0E1B3D]" aria-hidden="true" />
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

  // One orchestrated moment: the cloze sentence writes itself in, line by line
  const line = (i) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.15 + i * 0.12, duration: 0.5, ease: "easeOut" },
        };

  const blank =
    "mx-1.5 px-1 pb-0.5 bg-transparent border-b-[3px] border-[#F2B705] text-[#0E1B3D] font-semibold placeholder:text-[#4A5470]/45 placeholder:font-medium focus:outline-none focus:border-[#D7261E] transition-colors";

  return (
    <div className="bg-[#F7F8FB] text-[#0E1B3D]">
      <SEO
        title="German Language Course (A1–C1)"
        description="Learn German from A1 to C1 with Capton Visa Point. Goethe & telc exam preparation, live classes, small batches and free demo class — for students, doctors, nurses, engineers and Ausbildung aspirants."
        keywords="German language course, learn German A1 C1, German classes near me, Goethe exam preparation, telc German exam, German A1 course, German B1 course, German B2 course, German for Ausbildung, German for nurses, German for doctors, German language institute India"
        canonicalPath="/german-language"
      />

      {/* Flag hairline */}
      <div className="flex h-1" aria-hidden="true">
        <span className="flex-1 bg-black" />
        <span className="flex-1 bg-[#D7261E]" />
        <span className="flex-1 bg-[#F2B705]" />
      </div>

      {/* ===== Hero: video + cloze sentence ===== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32">
        <h1 className="text-sm sm:text-base font-medium text-[#4A5470]">
          German language course, A1 to C1
        </h1>

        <div className="mt-8 grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-center">
          <VideoFrame
            videoId={germanVideos.hero}
            title="Learn German with Capton Visa Point"
          />

          <form id="enquire" onSubmit={handleSubmit} className="scroll-mt-32">
            <div
              style={display}
              className="text-[2rem] sm:text-[2.6rem] lg:text-[3rem] leading-[1.45] font-medium tracking-tight"
            >
              <motion.p {...line(0)}>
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
                />
                ,
              </motion.p>
              <motion.p {...line(1)}>I want to learn German.</motion.p>
              <motion.p {...line(2)}>
                I am from
                <input
                  name="city"
                  required
                  value={form.city}
                  onChange={handleChange}
                  placeholder="your city"
                  aria-label="Your city"
                  autoComplete="address-level2"
                  className={`${blank} w-[7ch]`}
                />
                .
              </motion.p>
              <motion.p {...line(3)}>
                Call me on
                <input
                  name="phone"
                  type="tel"
                  required
                  pattern="[0-9+\s-]{10,15}"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="phone"
                  aria-label="Your phone number"
                  autoComplete="tel"
                  className={`${blank} w-[10.5ch]`}
                />
              </motion.p>
              <motion.p {...line(4)}>
                or write to
                <input
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="email"
                  aria-label="Your email"
                  autoComplete="email"
                  className={`${blank} w-[12ch] sm:w-[14ch]`}
                />
                .
              </motion.p>
            </div>

            {status.message && (
              <p
                role="status"
                className={`mt-6 flex items-start gap-2 text-sm ${
                  status.type === "success" ? "text-green-700" : "text-[#D7261E]"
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

            <motion.div {...line(5)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button
                type="submit"
                disabled={loading}
                className="h-14 px-8 rounded-md bg-[#0E1B3D] hover:bg-[#1a2b57] text-white text-base font-semibold disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F2B705]/60 transition-colors"
              >
                {loading ? "Sending…" : "Send my details"}
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-base font-medium text-[#0E1B3D] underline decoration-[#F2B705] decoration-2 underline-offset-[6px] hover:decoration-[#D7261E] transition-colors"
              >
                <FaWhatsapp className="text-xl text-green-600" aria-hidden="true" />
                Or message us on WhatsApp
              </a>
            </motion.div>
          </form>
        </div>
      </section>

      {/* ===== Why German ===== */}
      <section className="bg-white border-y border-[#DCE1EA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32 grid md:grid-cols-[minmax(0,280px)_1fr] gap-14 lg:gap-24 items-center">
          {/* German yellow road signpost (Wegweiser) */}
          <div className="relative mx-auto w-[260px] h-[380px]" aria-hidden="true">
            <div className="absolute left-1/2 -translate-x-1/2 top-2 bottom-0 w-2.5 rounded-t-sm bg-[#9AA3B5]" />
            <div className="absolute inset-x-0 top-6 space-y-3">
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
                    className={`relative w-[170px] h-11 flex items-center bg-[#F7B500] text-black text-xl font-semibold ${
                      right ? "ml-[65px] pl-4" : "ml-[25px] justify-end pr-4"
                    }`}
                  >
                    {p}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="max-w-xl">
            <h2
              style={display}
              className="text-5xl sm:text-6xl font-bold leading-[0.95] tracking-tight"
            >
              Going to Germany? Start with German.
            </h2>
            <p className="mt-8 text-lg leading-8 text-[#4A5470]">
              If you are planning to go to Germany, learning German is not
              optional. Whether you are a student, doctor, nurse,
              physiotherapist, engineer, IT professional or MBA, it is the first
              step: for your visa, your university or Ausbildung interview, and
              daily life once you land.
            </p>
            <p className="mt-5 text-lg leading-8 text-[#4A5470]">
              The best way to begin is to watch a demo class, then talk to us
              about the right level for you.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button
                onClick={scrollToEnquiry}
                className="h-14 px-8 rounded-md bg-[#F2B705] hover:bg-[#ffc61a] text-[#0E1B3D] text-base font-semibold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0E1B3D]/30 transition-colors"
              >
                Book free counselling
              </button>
              <a
                href="#demo-classes"
                className="inline-flex items-center gap-2 text-base font-medium underline decoration-[#DCE1EA] decoration-2 underline-offset-[6px] hover:decoration-[#0E1B3D] transition-colors"
              >
                <FiPlay aria-hidden="true" /> Watch a demo class
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Four core skills ===== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <h2
          style={display}
          className="text-4xl sm:text-5xl font-bold tracking-tight"
        >
          Learn the four core skills
        </h2>
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-t border-[#DCE1EA]">
          {coreSkills.map((skill, i) => (
            <div
              key={skill.title}
              // 2x2 on mobile, one row on desktop, separated by hairlines
              className={[
                "pt-8 pb-6 pr-5 border-[#DCE1EA]",
                i % 2 === 1 && "pl-5 border-l",
                i > 0 && "lg:pl-6 lg:border-l",
                i >= 2 && "max-lg:border-t",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <skill.icon className="text-3xl text-[#D7261E]" aria-hidden="true" />
              <h3 style={display} className="mt-5 text-2xl sm:text-3xl font-semibold">
                {skill.title}
              </h3>
              <p className="mt-2 text-[15px] sm:text-base leading-7 text-[#4A5470] max-w-[26ch]">
                {skill.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Demo classes ===== */}
      <section id="demo-classes" className="bg-[#0E1B3D] text-white scroll-mt-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <h2
            style={display}
            className="text-4xl sm:text-5xl font-bold tracking-tight"
          >
            Watch our German demo classes
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-8 text-white/70">
            Two short sample lessons, so you know exactly how our classes feel
            before you join.
          </p>
          <div className="mt-14 grid md:grid-cols-2 gap-x-10 gap-y-14">
            {demoClasses.map((demo) => (
              <article key={demo.key}>
                <VideoFrame
                  videoId={germanVideos[demo.key]}
                  title={demo.title}
                  tone="dark"
                />
                <h3 style={display} className="mt-7 text-2xl sm:text-3xl font-semibold">
                  {demo.title}
                </h3>
                <p className="mt-3 leading-7 text-white/70 max-w-[52ch]">
                  {demo.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Levels & syllabus ===== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 lg:items-end">
          <div className="max-w-xl">
            <h2
              style={display}
              className="text-4xl sm:text-5xl font-bold tracking-tight"
            >
              German levels and syllabus
            </h2>
            <p className="mt-4 text-lg leading-8 text-[#4A5470]">
              Our courses follow the CEFR levels used by Goethe-Institut and
              telc exams. Tap a level to see what you will learn.
            </p>
          </div>

          {/* CEFR band legend: the flag, read as a progression */}
          <dl className="grid grid-cols-3 gap-1 w-full lg:w-[420px]">
            {Object.values(BANDS).map((band) => (
              <div key={band.range}>
                <span className={`block h-2 rounded-sm ${band.bar}`} />
                <dt className="mt-3 text-sm font-semibold">{band.range}</dt>
                <dd className="text-sm text-[#4A5470]">{band.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {germanLevels.map((level) => (
            <LevelTile key={level.level} level={level} reduceMotion={reduceMotion} />
          ))}
        </div>
      </section>

      {/* ===== Closing ===== */}
      <section className="border-t border-[#DCE1EA] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
          <p
            style={display}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[0.95] tracking-tight max-w-2xl"
          >
            Start with a free demo class this week.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 shrink-0">
            <button
              onClick={scrollToEnquiry}
              className="h-14 px-8 rounded-md bg-[#0E1B3D] hover:bg-[#1a2b57] text-white text-base font-semibold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F2B705]/60 transition-colors"
            >
              Book free counselling
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-base font-medium underline decoration-[#F2B705] decoration-2 underline-offset-[6px] hover:decoration-[#D7261E] transition-colors"
            >
              <FaWhatsapp className="text-xl text-green-600" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GermanLanguage;
