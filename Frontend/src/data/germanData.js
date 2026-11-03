import { FiMessageSquare, FiHeadphones, FiBookOpen, FiEdit3 } from "react-icons/fi";

// YouTube video IDs (the part after "watch?v=" or "youtu.be/").
// Leave empty to show a "coming soon" placeholder until the videos are uploaded.
export const germanVideos = {
  hero: "",
  demo1: "",
  demo2: "",
};

export const demoClasses = [
  {
    key: "demo1",
    poster: "/capitals/de.webp",
    tags: ["Beginner", "Pronunciation"],
    title: "Demo class 1: German for A1 beginners",
    description:
      "Learn basic greetings, introductions, pronunciation and everyday expressions in this beginner-friendly sample session.",
  },
  {
    key: "demo2",
    poster: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=900&q=70",
    tags: ["Grammar", "Speaking"],
    title: "Demo class 2: Sentence building and speaking",
    description:
      "Experience a sample lesson covering sentence formation, common verbs, useful vocabulary and practical speaking exercises.",
  },
];

// Who needs German — shown on the "Why German Language?" signpost
export const germanPathways = [
  "PhD",
  "Masters",
  "Bachelors",
  "Ausbildung",
  "Nursing & medicine",
  "Jobs",
];

export const coreSkills = [
  {
    icon: FiMessageSquare,
    title: "Speaking",
    de: "Sprechen",
    desc: "Build confidence in everyday conversations.",
  },
  {
    icon: FiHeadphones,
    title: "Listening",
    de: "Hören",
    desc: "Understand spoken German more effectively.",
  },
  {
    icon: FiBookOpen,
    title: "Reading",
    de: "Lesen",
    desc: "Understand everyday and study-related texts.",
  },
  {
    icon: FiEdit3,
    title: "Writing & Grammar",
    de: "Schreiben",
    desc: "Develop vocabulary and accurate sentence structure.",
  },
];

// CEFR levels with syllabus highlights. Tiles flip to show the syllabus.
// band: A = basic user, B = independent user, C = proficient user
export const germanLevels = [
  {
    level: "A1",
    name: "Beginner",
    duration: "8–10 weeks",
    band: "A",
    syllabus: [
      "Alphabet, pronunciation & numbers",
      "Greetings and introducing yourself",
      "Articles (der, die, das) & nouns",
      "Present tense of regular verbs",
      "Days, time, family & daily routine",
      "Goethe / telc A1 exam preparation",
    ],
  },
  {
    level: "A2",
    name: "Elementary",
    duration: "8–10 weeks",
    band: "A",
    syllabus: [
      "Perfect tense (Perfekt) for past events",
      "Dative & accusative cases",
      "Modal verbs and separable verbs",
      "Shopping, travel, health & housing",
      "Writing short emails and messages",
      "Goethe / telc A2 exam preparation",
    ],
  },
  {
    level: "B1",
    name: "Intermediate",
    duration: "10–12 weeks",
    band: "B",
    syllabus: [
      "Subordinate clauses (weil, dass, wenn)",
      "Simple past (Präteritum) & future tense",
      "Expressing opinions and arguing",
      "Work, education & social topics",
      "Letters, reports & presentations",
      "Goethe / telc B1 exam preparation",
    ],
  },
  {
    level: "B2",
    name: "Upper Intermediate",
    duration: "10–12 weeks",
    band: "B",
    syllabus: [
      "Passive voice & Konjunktiv II",
      "Complex sentence structures",
      "Professional & academic vocabulary",
      "Discussions, debates & negotiations",
      "Formal letters and essays",
      "Goethe / telc B2 exam preparation",
    ],
  },
  {
    level: "C1",
    name: "Advanced",
    duration: "12–14 weeks",
    band: "C",
    syllabus: [
      "Advanced grammar & nominal style",
      "Understanding long, demanding texts",
      "Fluent, spontaneous expression",
      "University & workplace communication",
      "Structured academic writing",
      "Goethe / telc C1 & TestDaF preparation",
    ],
  },
  {
    level: "C2",
    name: "Proficient",
    duration: "On request",
    band: "C",
    syllabus: [
      "Near-native comprehension",
      "Idioms, nuance & stylistic precision",
      "Summarising and reconstructing arguments",
      "Specialist & professional texts",
      "Advanced academic writing",
      "Goethe C2 (GDS) exam preparation",
    ],
  },
];
