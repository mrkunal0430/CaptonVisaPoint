import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";
import {
  FiArrowRight,
  FiCheck,
  FiX,
  FiSend,
  FiUser,
  FiPhone,
  FiMail,
  FiShield,
  FiFileText,
  FiTrendingUp,
  FiClock,
  FiBriefcase,
  FiBookOpen,
  FiMapPin,
  FiUsers,
  FiHome,
  FiAward,
  FiMessageCircle,
  FiSearch,
  FiEdit3,
  FiMic,
  FiUploadCloud,
} from "react-icons/fi";
import SEO from "../components/SEO";
import { getTrackingData, trackFormSubmission } from "../utils/tracking";
import {
  visaCountries,
  visaTypes,
  bigFiveVisas,
  visaWhyChooseUs,
  visaServices,
  visaProcess,
  visaStats,
  visaFormCountries,
  visaFormCategories,
} from "../data/visaData";

const API_URL = import.meta.env.VITE_API_URL;

const TYPE_ICONS = {
  student: FiBookOpen,
  work: FiBriefcase,
  visit: FiMapPin,
  business: FiTrendingUp,
  dependent: FiUsers,
  pr: FiHome,
};
const WHY_ICONS = [FiAward, FiShield, FiTrendingUp, FiClock];
const SERVICE_ICONS = [FiMessageCircle, FiSearch, FiEdit3, FiMic, FiUploadCloud];

const EMPTY_FORM = {
  name: "",
  phone: "",
  email: "",
  age: "",
  priorRefusal: "",
  country: "",
  category: "",
};

// Maps a visa-country slug (from the menu) to the matching form dropdown value
const formCountryFor = (slug) => {
  const name = visaCountries[slug]?.name;
  return visaFormCountries.includes(name) ? name : "";
};

const scrollToForm = () =>
  document
    .getElementById("contact-us")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });

const Visa = () => {
  const [searchParams] = useSearchParams();
  const typeParam = searchParams.get("type") || "";
  const countryParam = searchParams.get("country") || "";
  const selectedType = visaTypes.find((t) => t.id === typeParam);

  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  // Pre-fill the form when arriving from a menu link (/visa?type=work&country=canada)
  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      category: selectedType ? selectedType.formValue : prev.category,
      country: formCountryFor(countryParam) || prev.country,
    }));
    if (countryParam) {
      setTimeout(scrollToForm, 300);
    } else if (selectedType) {
      document
        .getElementById("visa-categories")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [typeParam, countryParam]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const applyFor = (patch) => {
    setForm((prev) => ({ ...prev, ...patch }));
    scrollToForm();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    const details = [
      `Visa: ${form.category || "Not specified"}`,
      form.age && `Age: ${form.age}`,
      form.priorRefusal && `Prior refusal: ${form.priorRefusal}`,
    ]
      .filter(Boolean)
      .join(" | ");

    const payload = {
      name: form.name,
      phone: form.phone,
      email: form.email,
      country: form.country,
      service: "Visa Service",
      message: `[Visa Page]\n${details}`,
      ...getTrackingData(),
    };

    try {
      const res = await axios.post(`${API_URL}/leads`, payload);
      if (res.data.success) {
        trackFormSubmission("Visa Service", payload);
        setStatus({
          type: "success",
          message: "Thank you! Our visa expert will contact you shortly.",
        });
        setForm(EMPTY_FORM);
      }
    } catch (error) {
      console.error("Visa form submission error:", error);
      setStatus({
        type: "error",
        message:
          error.response?.data?.message ||
          "Failed to submit. Please try again or WhatsApp us.",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border-2 border-slate-200 bg-white text-slate-800 focus:outline-none focus:border-blue-600 transition-colors";

  return (
    <div className="bg-slate-50">
      <SEO
        title={
          selectedType ? `${selectedType.name} Services` : "Visa Services"
        }
        description="Student, work, visit, business, dependent and PR visa assistance for USA, UK, Canada, Australia, Schengen and more. Expert documentation and interview preparation by Capton Visa Point."
        keywords="visa consultants, student visa, work visa, tourist visa, business visa, dependent visa, PR visa, Canada visa, UK visa, USA visa, Australia visa, Schengen visa"
        canonicalPath="/visa"
      />

      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-300 text-sm font-semibold mb-5">
              <FiShield /> Visa Services
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              Your Path to{" "}
              <span className="text-amber-400">New Beginnings</span>
            </h1>
            <p className="mt-4 text-blue-100 text-base sm:text-lg max-w-xl">
              Student, work, visit, business, dependent and PR visas, handled
              end-to-end by experts who get it right the first time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={scrollToForm}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold shadow-lg shadow-amber-500/30 transition-colors"
              >
                Apply Now <FiArrowRight />
              </button>
              <a
                href="https://wa.me/919914773125?text=Hello%20CaptonVisaPoint%2C%20I%20need%20help%20with%20a%20visa."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/20 transition-colors"
              >
                Talk on WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-2 gap-3 sm:gap-4"
          >
            {bigFiveVisas.slice(0, 4).map((c, i) => (
              <div
                key={c.slug}
                className={`relative rounded-2xl overflow-hidden shadow-xl h-32 sm:h-44 ${
                  i % 2 === 1 ? "translate-y-4 sm:translate-y-6" : ""
                }`}
              >
                <img
                  src={c.image}
                  alt={c.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 to-transparent flex items-end p-3">
                  <span className="text-white font-bold text-sm sm:text-base">
                    {c.name}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== Why Choose Us ===== */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800">
              Why Choose <span className="text-blue-700">Capton Visa Point</span>
            </h2>
            <p className="mt-3 text-slate-600">
              A visa refusal costs time, money and stays on your record. We make
              sure your application is right the first time.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visaWhyChooseUs.map((item, i) => {
              const Icon = WHY_ICONS[i % WHY_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-900 text-amber-400 flex items-center justify-center text-xl mb-4">
                    <Icon />
                  </div>
                  <h3 className="font-bold text-slate-800">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-8">
            <button
              onClick={scrollToForm}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-semibold transition-colors"
            >
              Speak to an Expert <FiArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* ===== Big 5 ===== */}
      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800">
              Popular Visa <span className="text-amber-600">Destinations</span>
            </h2>
            <p className="mt-3 text-slate-600">
              The Big 5: the most requested visa countries.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {bigFiveVisas.map((c) => (
              <div
                key={c.slug}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all flex flex-col"
              >
                <div className="h-40 sm:h-48 lg:h-40 overflow-hidden">
                  <img
                    src={c.image}
                    alt={`${c.name} visa`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-2">
                    <img loading="lazy" decoding="async"
                      src={`https://flagcdn.com/${visaCountries[c.slug].flagCode}.svg`}
                      alt=""
                      className="w-6 h-4 object-cover rounded-sm shadow-sm"
                    />
                    <h3 className="font-bold text-slate-800">{c.name}</h3>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 flex-1">
                    {c.tagline}
                  </p>
                  <button
                    onClick={() =>
                      applyFor({ country: formCountryFor(c.slug) })
                    }
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-amber-600 hover:text-amber-700"
                  >
                    Apply now <FiArrowRight />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Visa Categories ===== */}
      <section
        id="visa-categories"
        className="py-14 sm:py-20 bg-white scroll-mt-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800">
              Visa <span className="text-blue-700">Categories</span>
            </h2>
            <p className="mt-3 text-slate-600">
              Choose the visa that matches your goal.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visaTypes.map((type) => {
              const Icon = TYPE_ICONS[type.id];
              const active = selectedType?.id === type.id;
              return (
                <div
                  key={type.id}
                  className={`relative rounded-2xl p-6 text-white bg-gradient-to-br ${type.gradient} shadow-lg hover:-translate-y-1 transition-all ${
                    active ? "ring-4 ring-amber-400 ring-offset-2" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl">
                      <Icon />
                    </div>
                    <h3 className="text-lg font-bold">{type.name}</h3>
                  </div>
                  <p className="mt-3 text-sm text-white/90">
                    {type.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {type.countries.map((slug) => (
                      <span
                        key={slug}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-xs font-medium"
                      >
                        <img loading="lazy" decoding="async"
                          src={`https://flagcdn.com/${visaCountries[slug].flagCode}.svg`}
                          alt=""
                          className="w-4 h-3 object-cover rounded-[2px]"
                        />
                        {visaCountries[slug].name}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => applyFor({ category: type.formValue })}
                    className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-slate-800 text-sm font-bold hover:bg-amber-50 transition-colors"
                  >
                    Apply for {type.short} Visa <FiArrowRight />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Our Services ===== */}
      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800">
              Our <span className="text-amber-600">Services</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {visaServices.map((s, i) => {
              const Icon = SERVICE_ICONS[i % SERVICE_ICONS.length];
              return (
                <div
                  key={s.title}
                  className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm text-center"
                >
                  <div className="w-12 h-12 mx-auto rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-xl mb-4">
                    <Icon />
                  </div>
                  <h3 className="font-bold text-slate-800">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Process + Stats ===== */}
      <section className="py-14 sm:py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl sm:text-3xl lg:text-4xl font-bold">
            How It <span className="text-amber-400">Works</span>
          </h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {visaProcess.map((p) => (
              <div
                key={p.step}
                className="p-5 rounded-2xl bg-white/5 border border-white/10"
              >
                <span className="text-3xl font-extrabold text-amber-400">
                  {p.step}
                </span>
                <h3 className="mt-2 font-bold">{p.title}</h3>
                <p className="mt-1 text-sm text-blue-100">{p.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-5">
            {visaStats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl sm:text-4xl font-extrabold text-amber-400">
                  {s.value}
                </p>
                <p className="mt-1 text-sm text-blue-100">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Contact form ===== */}
      <section id="contact-us" className="py-14 sm:py-20 bg-white scroll-mt-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800">
              Connect with Our{" "}
              <span className="text-blue-700">Visa Experts</span> Today
            </h2>
            <p className="mt-3 text-slate-600">
              Share a few details and we will call you back for a free
              consultation.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-slate-50 rounded-3xl border border-slate-100 shadow-xl p-5 sm:p-8"
          >
            {status.message && (
              <div
                className={`mb-5 p-3 rounded-xl flex items-center gap-2 text-sm ${
                  status.type === "success"
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-red-50 text-red-600 border border-red-200"
                }`}
              >
                {status.type === "success" ? <FiCheck /> : <FiX />}
                {status.message}
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">
                  Full Name *
                </span>
                <div className="relative mt-1.5">
                  <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">
                  Phone Number *
                </span>
                <div className="relative mt-1.5">
                  <FiPhone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    name="phone"
                    type="tel"
                    required
                    pattern="[0-9+\s-]{10,15}"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">
                  Email *
                </span>
                <div className="relative mt-1.5">
                  <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Age</span>
                <input
                  name="age"
                  type="number"
                  min="1"
                  max="99"
                  value={form.age}
                  onChange={handleChange}
                  placeholder="e.g. 24"
                  className={`${inputClass} mt-1.5`}
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">
                  Country of Interest *
                </span>
                <select
                  name="country"
                  required
                  value={form.country}
                  onChange={handleChange}
                  className={`${inputClass} mt-1.5`}
                >
                  <option value="">Select country</option>
                  {visaFormCountries.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">
                  Visa Category *
                </span>
                <select
                  name="category"
                  required
                  value={form.category}
                  onChange={handleChange}
                  className={`${inputClass} mt-1.5`}
                >
                  <option value="">Select visa category</option>
                  {visaFormCategories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
              <fieldset className="sm:col-span-2">
                <legend className="text-sm font-semibold text-slate-700">
                  Any prior visa refusal?
                </legend>
                <div className="mt-2 flex gap-3">
                  {["No", "Yes"].map((opt) => (
                    <label
                      key={opt}
                      className={`flex-1 sm:flex-none sm:px-8 py-2.5 text-center rounded-xl border-2 cursor-pointer font-semibold transition-colors ${
                        form.priorRefusal === opt
                          ? "border-blue-600 bg-blue-50 text-blue-800"
                          : "border-slate-200 bg-white text-slate-600 hover:border-blue-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="priorRefusal"
                        value={opt}
                        checked={form.priorRefusal === opt}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      {opt}
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full h-12 flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold shadow-lg shadow-amber-500/25 disabled:opacity-70 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? (
                "Submitting..."
              ) : (
                <>
                  Apply Now <FiSend />
                </>
              )}
            </button>
            <p className="mt-3 text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
              <FiFileText /> Your details are safe with us. No spam.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Visa;
