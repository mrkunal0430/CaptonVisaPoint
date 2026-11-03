import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { useSearchParams } from "react-router-dom";
import SEO from "../components/SEO";
import {
  FiCheck,
  FiChevronRight,
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiAward,
  FiGlobe,
  FiBookOpen,
  FiBriefcase,
  FiTrendingUp,
  FiAlertCircle,
} from "react-icons/fi";

const API_URL = import.meta.env.VITE_API_URL;

// Drop the client's hero picture at Frontend/public/eligibility-hero.webp.
// Until it exists the hero falls back to the text-only layout.
const HERO_IMAGE = "/eligibility-hero.webp";

// Pathways that can be preselected via ?path= (e.g. from the home-page evaluation section)
const LINKABLE_PATHS = [
  "study-abroad",
  "ausbildung",
  "mbbs-india",
  "mbbs-abroad",
  "pg-india",
  "pg-germany",
];

// Order and colours as per client sheet. Classes are written out in full so
// Tailwind generates them (dynamic `bg-${color}-100` strings are not picked up).
const PREFERENCES = [
  {
    id: "study-abroad",
    label: "Study Abroad",
    sub: "UK, Germany, Canada, USA & 25+ countries",
    icon: FiGlobe,
    gradient: "from-teal-500 to-teal-600",
    ring: "ring-teal-300",
  },
  {
    id: "ausbildung",
    label: "Ausbildung",
    sub: "Paid vocational training in Germany",
    icon: FiBriefcase,
    gradient: "from-blue-600 to-blue-800",
    ring: "ring-blue-300",
  },
  {
    id: "mbbs-india",
    label: "MBBS India",
    sub: "Govt, private & NRI quota seats",
    icon: FiBookOpen,
    gradient: "from-orange-500 to-orange-600",
    ring: "ring-orange-300",
  },
  {
    id: "mbbs-abroad",
    label: "MBBS Abroad",
    sub: "NMC-recognised universities",
    icon: FiMapPin,
    gradient: "from-violet-600 to-violet-700",
    ring: "ring-violet-300",
  },
  {
    id: "pg-india",
    label: "PG after MBBS India",
    sub: "NEET PG, MD / MS guidance",
    icon: FiAward,
    gradient: "from-green-500 to-green-600",
    ring: "ring-green-300",
  },
  {
    id: "pg-germany",
    label: "PG after MBBS in Germany",
    sub: "Residency & Approbation pathway",
    icon: FiTrendingUp,
    gradient: "from-rose-500 to-rose-600",
    ring: "ring-rose-300",
  },
];

// Study destinations (client's WhatsApp list)
const STUDY_COUNTRIES = [
  "United Kingdom (UK)",
  "Germany",
  "Australia",
  "Canada",
  "USA",
  "Ireland",
  "New Zealand",
  "France",
  "Italy",
  "Netherlands",
  "Poland",
  "Hungary",
  "Spain",
  "Malta",
  "Cyprus",
  "Greece",
  "Austria",
  "Finland",
  "Sweden",
  "Denmark",
  "Lithuania",
  "Latvia",
  "Luxembourg",
  "Slovakia",
  "Serbia",
  "UAE",
  "Singapore",
  "Japan",
  "China",
  "Russia",
  "Mauritius",
];

const MBBS_COUNTRIES = [
  "Russia",
  "Georgia",
  "Uzbekistan",
  "Kazakhstan",
  "Kyrgyzstan",
  "Tajikistan",
  "Philippines",
  "Nepal",
  "Bangladesh",
  "Germany",
  "Italy",
  "Romania",
  "Bulgaria",
  "Serbia",
  "Bosnia",
  "Barbados",
];

const EMPTY_FORM = {
  // Step 2 - Ausbildung
  qualification: "",
  age: "",
  germanLevel: "",
  // Step 2 - MBBS Abroad / India
  neetAppeared: "",
  neetScore: "",
  preferredCountry: "",
  preferredState: "",
  // Step 2 - Study Abroad
  highestQualification: "",
  languageTest: "",
  // Step 2 - PG after MBBS
  mbbsStatus: "",
  neetPgStatus: "",
  // Step 3 - Personal Details
  name: "",
  email: "",
  phone: "",
  city: "",
};

const EligibilityCheck = () => {
  const [searchParams] = useSearchParams();
  const initialPath = LINKABLE_PATHS.includes(searchParams.get("path"))
    ? searchParams.get("path")
    : "";
  const [step, setStep] = useState(initialPath ? 2 : 1);
  const [preference, setPreference] = useState(initialPath);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [isChecking, setIsChecking] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [submitError, setSubmitError] = useState("");
  const [heroImageOk, setHeroImageOk] = useState(true);

  // Score-animation timers, cleared if the visitor leaves mid-check
  const timers = useRef({ interval: null, timeout: null });
  useEffect(
    () => () => {
      clearInterval(timers.current.interval);
      clearTimeout(timers.current.timeout);
    },
    [],
  );

  const indianStates = [
    "Andhra Pradesh",
    "Karnataka",
    "Kerala",
    "Tamil Nadu",
    "Maharashtra",
    "Delhi",
    "Gujarat",
    "Rajasthan",
    "Uttar Pradesh",
    "West Bengal",
    "Others",
  ];

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePreferenceSelect = (id) => {
    setPreference(id);
    setStep(2);
  };

  const handleStep2Complete = () => {
    setStep(3);
  };

  const calculateScore = () => {
    let baseScore = 60;

    if (preference === "ausbildung") {
      if (formData.germanLevel === "B2") baseScore += 25;
      else if (formData.germanLevel === "B1") baseScore += 20;
      else if (formData.germanLevel === "A2") baseScore += 10;
      if (
        formData.qualification === "graduation" ||
        formData.qualification === "diploma"
      )
        baseScore += 10;
    } else if (preference === "mbbs-abroad" || preference === "mbbs-india") {
      if (formData.neetAppeared === "yes" && parseInt(formData.neetScore) > 500)
        baseScore += 25;
      else if (
        formData.neetAppeared === "yes" &&
        parseInt(formData.neetScore) > 400
      )
        baseScore += 15;
      else if (formData.neetAppeared === "yes") baseScore += 10;
    } else if (preference === "study-abroad") {
      if (formData.languageTest && formData.languageTest !== "none")
        baseScore += 15;
      if (formData.highestQualification === "masters") baseScore += 15;
      else if (formData.highestQualification === "bachelors") baseScore += 10;
    } else if (preference === "pg-india" || preference === "pg-germany") {
      if (formData.mbbsStatus === "completed") baseScore += 15;
      else if (formData.mbbsStatus === "internship") baseScore += 10;
      else if (formData.mbbsStatus === "final-year") baseScore += 5;
      if (formData.neetPgStatus === "qualified") baseScore += 15;
      else if (formData.neetPgStatus === "appeared") baseScore += 5;
      if (preference === "pg-germany") {
        if (formData.germanLevel === "B2") baseScore += 10;
        else if (formData.germanLevel === "B1") baseScore += 5;
      }
    }

    return Math.min(baseScore, 95);
  };

  const handleSubmit = async () => {
    setIsChecking(true);
    setSubmitError("");

    // Calculate score first
    const targetScore = calculateScore();
    let currentScore = 0;

    // Animate score meter
    const interval = setInterval(() => {
      currentScore += 2;
      setScore(Math.min(currentScore, targetScore));
      if (currentScore >= targetScore) clearInterval(interval);
    }, 30);
    timers.current.interval = interval;

    // Submit to backend — only show the result if the lead was saved
    try {
      await axios.post(`${API_URL}/eligibility`, {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        city: formData.city,
        preference,
        qualification: formData.qualification,
        age: formData.age,
        germanLevel: formData.germanLevel,
        neetAppeared: formData.neetAppeared,
        neetScore: formData.neetScore,
        preferredCountry: formData.preferredCountry,
        preferredState: formData.preferredState,
        highestQualification: formData.highestQualification,
        languageTest: formData.languageTest,
        mbbsStatus: formData.mbbsStatus,
        neetPgStatus: formData.neetPgStatus,
        score: targetScore,
      });
    } catch (error) {
      console.error("Error submitting eligibility:", error);
      clearInterval(interval);
      setScore(0);
      setIsChecking(false);
      setSubmitError(
        error.response?.data?.message ||
          "We couldn't submit your details. Please check your connection and try again, or WhatsApp us on +91 99147 73125.",
      );
      return;
    }

    // Wait for animation to complete then show result
    timers.current.timeout = setTimeout(() => {
      clearInterval(interval);
      setScore(targetScore);
      setIsChecking(false);
      setShowResult(true);
    }, 2000);
  };

  const renderStep1 = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          What's Your Goal?
        </h2>
        <p className="text-slate-500">Select your preference to get started</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {PREFERENCES.map((pref) => (
          <button
            key={pref.id}
            onClick={() => handlePreferenceSelect(pref.id)}
            className={`group relative p-6 rounded-2xl text-left text-white bg-gradient-to-br ${pref.gradient} shadow-md transition-all hover:shadow-xl hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 ${pref.ring} ${
              preference === pref.id ? "ring-4 ring-offset-2" : ""
            }`}
          >
            {preference === pref.id && (
              <span className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white text-slate-800 flex items-center justify-center">
                <FiCheck />
              </span>
            )}
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4">
              <pref.icon className="text-xl text-white" />
            </div>
            <h3 className="font-bold text-lg leading-snug mb-1">
              {pref.label}
            </h3>
            <p className="text-sm text-white/85">{pref.sub}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-white/95 group-hover:gap-2 transition-all">
              Check eligibility <FiChevronRight />
            </span>
          </button>
        ))}
      </div>
    </motion.div>
  );

  const renderStep2Ausbildung = () => (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Qualification
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {["10th", "12th", "Diploma", "Graduation", "Others"].map((qual) => (
            <button
              key={qual}
              onClick={() =>
                handleInputChange("qualification", qual.toLowerCase())
              }
              className={`px-1.5 py-3 sm:p-3 rounded-xl border-2 text-xs sm:text-sm font-medium transition-all leading-tight ${
                formData.qualification === qual.toLowerCase()
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-slate-200 hover:border-blue-300"
              }`}
            >
              {qual}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Age
        </label>
        <input aria-label="Age"
          type="number"
          value={formData.age}
          onChange={(e) => handleInputChange("age", e.target.value)}
          placeholder="Enter your age"
          className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-colors"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          German Language Level
        </label>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
          {["A1", "A2", "B1", "B2", "Not Started"].map((level) => (
            <button
              key={level}
              onClick={() => handleInputChange("germanLevel", level)}
              className={`px-1.5 py-3 sm:p-3 rounded-xl border-2 text-xs sm:text-sm font-medium transition-all leading-tight ${
                formData.germanLevel === level
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-slate-200 hover:border-blue-300"
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStep2MbbsAbroad = () => (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Have you appeared for NEET?
        </label>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {[
            { id: "yes", label: "Yes" },
            { id: "no", label: "No" },
            { id: "waiting", label: "Result Waiting" },
          ].map((opt) => (
            <button
              key={opt.id}
              onClick={() => handleInputChange("neetAppeared", opt.id)}
              className={`px-1.5 py-3 sm:p-3 rounded-xl border-2 text-xs sm:text-sm font-medium transition-all leading-tight ${
                formData.neetAppeared === opt.id
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-slate-200 hover:border-blue-300"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {formData.neetAppeared === "yes" && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
        >
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            NEET Score
          </label>
          <input aria-label="NEET Score"
            type="number"
            value={formData.neetScore}
            onChange={(e) => handleInputChange("neetScore", e.target.value)}
            placeholder="Enter your NEET score"
            className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-colors"
          />
        </motion.div>
      )}

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Preferred Country
        </label>
        <select aria-label="Preferred Country"
          value={formData.preferredCountry}
          onChange={(e) =>
            handleInputChange("preferredCountry", e.target.value)
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-colors bg-white"
        >
          <option value="">Select a country</option>
          {MBBS_COUNTRIES.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>
      </div>
    </div>
  );

  const renderStep2MbbsIndia = () => (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Have you appeared for NEET?
        </label>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {[
            { id: "yes", label: "Yes" },
            { id: "no", label: "No" },
            { id: "waiting", label: "Result Waiting" },
          ].map((opt) => (
            <button
              key={opt.id}
              onClick={() => handleInputChange("neetAppeared", opt.id)}
              className={`px-1.5 py-3 sm:p-3 rounded-xl border-2 text-xs sm:text-sm font-medium transition-all leading-tight ${
                formData.neetAppeared === opt.id
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-slate-200 hover:border-blue-300"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {formData.neetAppeared === "yes" && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
        >
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            NEET Score
          </label>
          <input aria-label="NEET Score"
            type="number"
            value={formData.neetScore}
            onChange={(e) => handleInputChange("neetScore", e.target.value)}
            placeholder="Enter your NEET score"
            className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-colors"
          />
        </motion.div>
      )}

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Preferred State
        </label>
        <select aria-label="Preferred State"
          value={formData.preferredState}
          onChange={(e) => handleInputChange("preferredState", e.target.value)}
          className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-colors bg-white"
        >
          <option value="">Select a state</option>
          {indianStates.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
      </div>
    </div>
  );

  const renderStep2StudyAbroad = () => (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Highest Qualification
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {["10th", "12th", "Diploma", "Bachelors", "Masters"].map((qual) => (
            <button
              key={qual}
              onClick={() =>
                handleInputChange("highestQualification", qual.toLowerCase())
              }
              className={`px-1.5 py-3 sm:p-3 rounded-xl border-2 text-xs sm:text-sm font-medium transition-all leading-tight ${
                formData.highestQualification === qual.toLowerCase()
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-slate-200 hover:border-blue-300"
              }`}
            >
              {qual}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Language Proficiency Test
        </label>
        <select aria-label="Language Proficiency Test"
          value={formData.languageTest}
          onChange={(e) => handleInputChange("languageTest", e.target.value)}
          className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-colors bg-white"
        >
          <option value="">Select test</option>
          <optgroup label="English">
            <option value="IELTS">IELTS</option>
            <option value="TOEFL">TOEFL</option>
            <option value="PTE-Academic">PTE Academic</option>
            <option value="PTE-Core">PTE Core</option>
            <option value="CELPIP">CELPIP</option>
            <option value="OET">OET</option>
          </optgroup>
          <optgroup label="German">
            <option value="German-A1">German A1</option>
            <option value="German-A2">German A2</option>
            <option value="German-B1">German B1</option>
            <option value="German-B2">German B2</option>
          </optgroup>
          <optgroup label="French">
            <option value="French-A1">French A1</option>
            <option value="French-B1">French B1</option>
          </optgroup>
          <option value="none">Not yet taken</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Age
        </label>
        <input aria-label="Age"
          type="number"
          value={formData.age}
          onChange={(e) => handleInputChange("age", e.target.value)}
          placeholder="Enter your age"
          className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-colors"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Where would you like to study?
        </label>
        <select aria-label="Where would you like to study?"
          value={formData.preferredCountry}
          onChange={(e) =>
            handleInputChange("preferredCountry", e.target.value)
          }
          className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-colors bg-white"
        >
          <option value="">Select your preferred destination</option>
          {STUDY_COUNTRIES.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>
      </div>
    </div>
  );

  const renderStep2PG = () => (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          MBBS Status
        </label>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {[
            { id: "final-year", label: "Final Year" },
            { id: "internship", label: "Internship" },
            { id: "completed", label: "Completed" },
          ].map((opt) => (
            <button
              key={opt.id}
              onClick={() => handleInputChange("mbbsStatus", opt.id)}
              className={`px-1.5 py-3 sm:p-3 rounded-xl border-2 text-xs sm:text-sm font-medium transition-all leading-tight ${
                formData.mbbsStatus === opt.id
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-slate-200 hover:border-blue-300"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          {preference === "pg-india"
            ? "NEET PG Status"
            : "NEET PG / FMGE Status"}
        </label>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {[
            { id: "qualified", label: "Qualified" },
            { id: "appeared", label: "Appeared" },
            { id: "not-yet", label: "Not Yet" },
          ].map((opt) => (
            <button
              key={opt.id}
              onClick={() => handleInputChange("neetPgStatus", opt.id)}
              className={`px-1.5 py-3 sm:p-3 rounded-xl border-2 text-xs sm:text-sm font-medium transition-all leading-tight ${
                formData.neetPgStatus === opt.id
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-slate-200 hover:border-blue-300"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {preference === "pg-germany" && (
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            German Language Level
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
            {["A1", "A2", "B1", "B2", "Not Started"].map((level) => (
              <button
                key={level}
                onClick={() => handleInputChange("germanLevel", level)}
                className={`px-1.5 py-3 sm:p-3 rounded-xl border-2 text-xs sm:text-sm font-medium transition-all leading-tight ${
                  formData.germanLevel === level
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-slate-200 hover:border-blue-300"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Age
        </label>
        <input aria-label="Age"
          type="number"
          value={formData.age}
          onChange={(e) => handleInputChange("age", e.target.value)}
          placeholder="Enter your age"
          className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-colors"
        />
      </div>
    </div>
  );

  const renderStep2 = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          {preference === "ausbildung" && "Ausbildung Details"}
          {preference === "mbbs-abroad" && "MBBS Abroad Details"}
          {preference === "mbbs-india" && "MBBS India Details"}
          {preference === "study-abroad" && "Study Abroad Details"}
          {preference === "pg-india" && "PG after MBBS (India) Details"}
          {preference === "pg-germany" && "PG after MBBS (Germany) Details"}
        </h2>
        <p className="text-slate-500">
          Fill in your details to check eligibility
        </p>
      </div>

      {preference === "ausbildung" && renderStep2Ausbildung()}
      {preference === "mbbs-abroad" && renderStep2MbbsAbroad()}
      {preference === "mbbs-india" && renderStep2MbbsIndia()}
      {preference === "study-abroad" && renderStep2StudyAbroad()}
      {(preference === "pg-india" || preference === "pg-germany") &&
        renderStep2PG()}

      <button
        onClick={handleStep2Complete}
        className="w-full mt-8 py-4 bg-blue-500 text-white font-bold rounded-xl hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
      >
        Continue <FiChevronRight />
      </button>
    </motion.div>
  );

  const renderStep3 = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FiUser className="text-2xl text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          Almost There!
        </h2>
        <p className="text-slate-500">
          Enter your details to see your eligibility score
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Full Name
          </label>
          <div className="relative">
            <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input aria-label="Full Name"
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              placeholder="Enter your full name"
              className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Email
          </label>
          <div className="relative">
            <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input aria-label="Email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              placeholder="Enter your email"
              className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Phone Number
          </label>
          <div className="relative">
            <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input aria-label="Phone Number"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange("phone", e.target.value)}
              placeholder="Enter your phone number"
              className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            City
          </label>
          <div className="relative">
            <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input aria-label="City"
              type="text"
              value={formData.city}
              onChange={(e) => handleInputChange("city", e.target.value)}
              placeholder="Enter your city"
              className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none transition-colors"
            />
          </div>
        </div>
      </div>

      {submitError && (
        <div
          role="alert"
          className="mt-6 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2"
        >
          <FiAlertCircle className="mt-0.5 shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={!formData.name || !formData.email || !formData.phone}
        className="w-full mt-8 py-4 bg-blue-500 text-white font-bold rounded-xl hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        Check My Eligibility <FiCheck />
      </button>
    </motion.div>
  );

  const renderChecking = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-12"
    >
      <div className="relative w-48 h-48 mx-auto mb-8">
        {/* Circular Progress */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="96"
            cy="96"
            r="88"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="12"
          />
          <circle
            cx="96"
            cy="96"
            r="88"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={553}
            strokeDashoffset={553 - (553 * score) / 100}
            className="transition-all duration-100"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center flex-col">
          <span className="text-4xl sm:text-5xl font-bold text-slate-800">{score}%</span>
          <span className="text-sm text-slate-500">Score</span>
        </div>
      </div>
      <h3 className="text-xl font-bold text-slate-800 mb-2">
        Analyzing Your Profile...
      </h3>
      <p className="text-slate-500">
        Please wait while we check your eligibility
      </p>
    </motion.div>
  );

  const renderResult = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-8"
    >
      <div className="relative w-48 h-48 mx-auto mb-8">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="96"
            cy="96"
            r="88"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="12"
          />
          <circle
            cx="96"
            cy="96"
            r="88"
            fill="none"
            stroke={
              score >= 70 ? "#22c55e" : score >= 50 ? "#eab308" : "#ef4444"
            }
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={553}
            strokeDashoffset={553 - (553 * score) / 100}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center flex-col">
          <span className="text-4xl sm:text-5xl font-bold text-slate-800">{score}%</span>
          <span
            className={`text-sm font-semibold ${
              score >= 70
                ? "text-blue-700"
                : score >= 50
                  ? "text-yellow-600"
                  : "text-red-600"
            }`}
          >
            {score >= 70 ? "Excellent" : score >= 50 ? "Good" : "Needs Work"}
          </span>
        </div>
      </div>

      <h3 className="text-2xl font-bold text-slate-800 mb-3">
        {score >= 70
          ? "Great News! You're Highly Eligible! 🎉"
          : score >= 50
            ? "You Have Good Chances!"
            : "Let's Improve Your Profile"}
      </h3>
      <p className="text-slate-500 mb-8 max-w-md mx-auto">
        {score >= 70
          ? "Based on your profile, you have excellent chances. Our experts will contact you with personalized guidance."
          : score >= 50
            ? "Your profile shows promise. Our counselors can help you maximize your chances."
            : "Don't worry! Our team can guide you on improving your eligibility."}
      </p>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
        <p className="text-blue-800 font-medium">
          ✓ Our team will contact you within 24 hours at {formData.phone}
        </p>
      </div>

      <button
        onClick={() => {
          setStep(1);
          setPreference("");
          setFormData(EMPTY_FORM);
          setShowResult(false);
          setScore(0);
        }}
        className="text-blue-500 font-semibold hover:underline"
      >
        Check Another Profile →
      </button>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50">
      <SEO
        title="Free Eligibility Check"
        description="Check your eligibility for MBBS abroad, MBBS in India, Ausbildung in Germany, study abroad programs, and immigration. Free assessment from Capton Visa Point experts — NEET score evaluation, MBBS admission guidance, and personalized counseling for 2026-2027 intake."
        keywords="eligibility check, free assessment, study abroad eligibility, MBBS eligibility, MBBS abroad eligibility, MBBS admission enquiry, MBBS admission help, NEET score for MBBS, NEET qualified MBBS admission, NEET failed MBBS options, low NEET score MBBS options, best MBBS option for low NEET score, MBBS for average NEET marks, MBBS admission consultants, MBBS counseling experts, MBBS career counseling, medical admission guidance, MBBS abroad eligibility criteria, MBBS abroad admission requirements, Ausbildung eligibility, immigration assessment, MBBS admission help India, MBBS admission enquiry India, MBBS admission helpline, apply MBBS online"
      />
      {/* Hero Section */}
      <section className="relative py-16 sm:py-20 bg-gradient-to-br from-blue-600 to-blue-700 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: "30px 30px",
            }}
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div
            className={`grid items-center gap-8 lg:gap-12 ${
              heroImageOk ? "lg:grid-cols-2" : ""
            }`}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={heroImageOk ? "text-center lg:text-left" : "text-center"}
            >
              <span className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur text-white text-sm font-semibold rounded-full mb-4">
                Free Assessment
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                Check Your Eligibility
              </h1>
              <p
                className={`text-blue-100 text-lg max-w-2xl ${
                  heroImageOk ? "mx-auto lg:mx-0" : "mx-auto"
                }`}
              >
                Get a personalized eligibility score and expert guidance for
                your international journey
              </p>
            </motion.div>
            {heroImageOk && (
              <motion.img fetchPriority="high"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                src={HERO_IMAGE}
                alt="Students checking their study abroad eligibility"
                onError={() => setHeroImageOk(false)}
                className="w-full h-48 sm:h-64 lg:h-80 object-cover rounded-3xl shadow-2xl ring-4 ring-white/20"
              />
            )}
          </div>
        </div>
      </section>

            {/* Progress Bar */}
      <div className="bg-white border-b border-slate-100 sticky top-20 z-30">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-center gap-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                    step >= s
                      ? "bg-blue-500 text-white"
                      : "bg-slate-200 text-slate-500"
                  }`}
                >
                  {step > s ? <FiCheck /> : s}
                </div>
                <span
                  className={`hidden sm:block text-sm font-medium ${
                    step >= s ? "text-blue-600" : "text-slate-400"
                  }`}
                >
                  {s === 1 && "Preference"}
                  {s === 2 && "Details"}
                  {s === 3 && "Contact"}
                </span>
                {s < 3 && (
                  <div
                    className={`w-12 sm:w-20 h-1 rounded-full ${
                      step > s ? "bg-blue-500" : "bg-slate-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form Container */}
      <div className="container mx-auto px-4 sm:px-6 py-10">
        <div
          className={`mx-auto ${
            step === 1 && !isChecking && !showResult ? "max-w-4xl" : "max-w-2xl"
          }`}
        >
          <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 lg:p-10">
            <AnimatePresence mode="wait">
              {isChecking && renderChecking()}
              {showResult && renderResult()}
              {!isChecking && !showResult && step === 1 && renderStep1()}
              {!isChecking && !showResult && step === 2 && renderStep2()}
              {!isChecking && !showResult && step === 3 && renderStep3()}
            </AnimatePresence>
          </div>

          {/* Trust Badges */}
          <div className="mt-8 text-center">
            <p className="text-slate-400 text-sm mb-4">
              Trusted by 5000+ students
            </p>
            <div className="flex items-center justify-center gap-6 text-slate-400">
              <span className="flex items-center gap-1 text-xs">
                <FiCheck className="text-blue-600" /> 100% Free
              </span>
              <span className="flex items-center gap-1 text-xs">
                <FiCheck className="text-blue-600" /> Instant Results
              </span>
              <span className="flex items-center gap-1 text-xs">
                <FiCheck className="text-blue-600" /> Expert Review
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EligibilityCheck;
