import { useState, useEffect, useCallback, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import {
  FiChevronDown,
  FiMenu,
  FiX,
  FiArrowRight,
  FiPhone,
  FiMail,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { visaMenuColumns } from "../data/visaData";

// Navigation data moved outside component to prevent recreation on each render
const NAV_LINKS = [
  { name: "About Us", path: "/about" },
  {
    name: "Study Abroad",
    path: "/study-abroad",
    type: "mega",
    columns: [
      {
        title: "Premier Destinations",
        path: "/study-abroad",
        items: [
          { name: "Germany", path: "/study-abroad/germany", flagCode: "de" },
          { name: "Cyprus", path: "/study-abroad/cyprus", flagCode: "cy" },
          { name: "France", path: "/study-abroad/france", flagCode: "fr" },
          {
            name: "United Arab Emirates",
            path: "/study-abroad/uae",
            flagCode: "ae",
          },
          {
            name: "Mauritius",
            path: "/study-abroad/mauritius",
            flagCode: "mu",
          },
          {
            name: "Singapore",
            path: "/study-abroad/singapore",
            flagCode: "sg",
          },
        ],
      },
      {
        title: "More Countries",
        path: "/study-abroad",
        items: [
          { name: "United Kingdom", path: "/study-abroad/uk", flagCode: "gb" },
          { name: "United States", path: "/study-abroad/usa", flagCode: "us" },
          { name: "Canada", path: "/study-abroad/canada", flagCode: "ca" },
          {
            name: "Australia",
            path: "/study-abroad/australia",
            flagCode: "au",
          },
          {
            name: "New Zealand",
            path: "/study-abroad/new-zealand",
            flagCode: "nz",
          },
          { name: "Denmark", path: "/study-abroad/denmark", flagCode: "dk" },
          { name: "Finland", path: "/study-abroad/finland", flagCode: "fi" },
        ],
      },
    ],
  },
  {
    name: "MBBS",
    path: "/mbbs",
    type: "mega",
    columns: [
      {
        title: "MBBS Abroad",
        path: "/mbbs/abroad",
        items: [
          { name: "Russia", path: "/mbbs/russia", flagCode: "ru" },
          { name: "Georgia", path: "/mbbs/georgia", flagCode: "ge" },
          { name: "Uzbekistan", path: "/mbbs/uzbekistan", flagCode: "uz" },
          { name: "Kazakhstan", path: "/mbbs/kazakhstan", flagCode: "kz" },
          { name: "Germany", path: "/mbbs/germany", flagCode: "de" },
          { name: "Romania", path: "/mbbs/romania", flagCode: "ro" },
          { name: "Bulgaria", path: "/mbbs/bulgaria", flagCode: "bg" },
          { name: "Serbia", path: "/mbbs/serbia", flagCode: "rs" },
          { name: "Bosnia", path: "/mbbs/bosnia", flagCode: "ba" },
          { name: "Italy", path: "/mbbs/italy", flagCode: "it" },
          { name: "Nepal", path: "/mbbs/nepal", flagCode: "np" },
          { name: "Bangladesh", path: "/mbbs/bangladesh", flagCode: "bd" },
          { name: "Barbados", path: "/mbbs/barbados", flagCode: "bb" },
          { name: "Kyrgyzstan", path: "/mbbs/kyrgyzstan", flagCode: "kg" },
          { name: "Tajikistan", path: "/mbbs/tajikistan", flagCode: "tj" },
          {
            name: "Philippines",
            path: "/mbbs/philippines",
            flagCode: "ph",
          },
        ],
      },
      {
        title: "MBBS India",
        path: "/mbbs/india",
        items: [
          {
            name: "Govt vs Private",
            path: "/mbbs/india#govt-private",
            flag: "🏛️",
          },
          { name: "Top Colleges", path: "/mbbs/india#colleges", flag: "🏫" },
          {
            name: "NEET Eligibility",
            path: "/mbbs/india#eligibility",
            flag: "✅",
          },
          {
            name: "State-wise Seats",
            path: "/mbbs/india#state-seats",
            flag: "📊",
          },
          {
            name: "NRI MBBS Seats",
            path: "/mbbs/india#nri-quota",
            flag: "🌍",
          },
        ],
      },
    ],
  },
  {
    name: "PG after MBBS",
    path: "/medical-pg",
    type: "mega",
    columns: [
      {
        title: "PG in India (NEET PG)",
        path: "/medical-pg/india",
      },
      {
        title: "Medical PG in Germany",
        path: "/medical-pg/germany",
      },
    ],
  },
  {
    name: "Test Prep",
    path: "/coaching",
    type: "mega",
    align: "right",
    columns: [
      {
        title: "English Tests",
        path: "/coaching",
        items: [
          { name: "IELTS", path: "/coaching#ielts", flag: "📘" },
          { name: "PTE Academic", path: "/coaching#pte", flag: "📗" },
          { name: "TOEFL iBT", path: "/coaching#toefl", flag: "📙" },
        ],
      },
      {
        title: "Foreign Languages",
        path: "/coaching",
        items: [
          { name: "German (A1–C1)", path: "/german-language", flagCode: "de" },
          { name: "Spanish (A1–C1)", path: "/coaching#spanish", flagCode: "es" },
          { name: "French (A1–C1)", path: "/coaching#french", flagCode: "fr" },
        ],
      },
      {
        title: "Admission Tests",
        path: "/coaching",
        items: [
          { name: "SAT", path: "/coaching#sat", flag: "🎓" },
          { name: "GRE", path: "/coaching#gre", flag: "📝" },
          { name: "GMAT", path: "/coaching#gmat", flag: "📊" },
        ],
      },
    ],
  },
  { name: "Ausbildung", path: "/ausbildung" },
  {
    name: "Visa",
    path: "/visa",
    type: "mega",
    align: "right",
    columns: visaMenuColumns,
  },
  { name: "Blog", path: "/blog" },
];

// Desktop menu: Y-Axis style cells, each with its own colour bar
const LINK_COLORS = {
  "About Us": "bg-indigo-600",
  "Study Abroad": "bg-teal-500",
  MBBS: "bg-violet-700",
  "PG after MBBS": "bg-green-500",
  "Test Prep": "bg-amber-400",
  Ausbildung: "bg-blue-700",
  Visa: "bg-rose-600",
  Blog: "bg-slate-800",
};

const DESKTOP_LINKS = NAV_LINKS.map((link) => ({
  ...link,
  color: LINK_COLORS[link.name],
}));

// Dropdown item component to reduce duplication - 1.5x enlarged for readability
const DropdownItem = ({ item, onClick }) => {
  const Component = item.path.includes("#") ? HashLink : Link;
  const props = item.path.includes("#")
    ? { smooth: true, to: item.path }
    : { to: item.path };

  return (
    <Component
      {...props}
      onClick={onClick}
      className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-blue-50/90 group/item transition-all"
    >
      {item.flagCode && (
        <img
          src={`https://flagcdn.com/${item.flagCode}.svg`}
          alt=""
          className="w-7 h-5 object-cover rounded shadow-sm shrink-0"
        />
      )}
      {item.flag && (
        <span className="text-xl shrink-0 leading-none">{item.flag}</span>
      )}
      <span className="text-sm font-medium text-slate-700 group-hover/item:text-blue-700 transition-colors">
        {item.name}
      </span>
    </Component>
  );
};

// Mega dropdown component - 1.5x enlarged
const MegaDropdown = ({ columns, align }) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 8 }}
    transition={{ duration: 0.15 }}
    className={`absolute top-full ${
      align === "right" ? "right-0" : "left-1/2 -translate-x-1/2"
    } w-[92vw] bg-white rounded-2xl shadow-2xl border border-slate-100 p-5 grid gap-5 z-50 overflow-hidden ${
      columns.length >= 3
        ? "max-w-[850px] grid-cols-3"
        : "max-w-[560px] grid-cols-2"
    }`}
  >
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-700 via-blue-800 to-blue-900" />
    {columns.map((col, colIdx) => (
      <div key={colIdx} className="flex flex-col min-h-0">
        <Link
          to={col.path}
          className="flex items-center justify-between gap-2 mb-2.5 px-3.5 py-2.5 bg-gradient-to-r from-blue-50 to-blue-100/70 rounded-xl hover:from-blue-100 hover:to-blue-200 transition-all group/header border border-blue-100/50 shrink-0"
        >
          <span className="text-sm font-bold text-slate-800 group-hover/header:text-blue-800 tracking-wide">
            {col.title}
          </span>
          <FiArrowRight className="text-sm text-blue-600 opacity-0 group-hover/header:opacity-100 -translate-x-1 group-hover/header:translate-x-0 transition-all" />
        </Link>
        {col.items && col.items.length > 0 && (
          <ul className="space-y-1 pl-2.5 border-l-2 border-slate-200/80 ml-1.5 max-h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent pr-1.5">
            {col.items.map((item, itemIdx) => (
              <li key={itemIdx}>
                <DropdownItem item={item} />
              </li>
            ))}
          </ul>
        )}
      </div>
    ))}
  </motion.div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Optimized scroll handler with passive listener
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeMobileMenu = useCallback(() => setIsOpen(false), []);
  const openMobileMenu = useCallback(() => setIsOpen(true), []);

  // Memoize nav class to prevent recalculation
  const navClassName = useMemo(
    () =>
      `w-full bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-lg shadow-slate-200/60" : "shadow-sm"
      }`,
    [scrolled],
  );

  return (
    <header className="fixed w-full z-50 font-sans">
      {/* SEO: Hidden description for search engine crawlers */}
      <p className="sr-only">
        At Capton Visa Point, we don't just offer consultancy—we offer
        responsible guidance that families can truly rely on. We understand the
        emotional and financial weight a parent carries while planning a child's
        education abroad, which is why our advice is always ethical, realistic,
        and student-centric. Every recommendation is based on facts,
        eligibility, budget clarity, and future career stability, not sales
        targets. Whether it's MBBS abroad, Study in Germany, B.Tech in Germany,
        or Ausbildung (German vocational training), we map the right path with
        complete transparency. Our in-house German language training (A1–C1) and
        IELTS coaching ensure students are academically and linguistically ready
        before departure. From university shortlisting, APS, documentation, visa
        filing, and interview preparation to pre-departure guidance, we support
        families end-to-end. With coverage across Germany, USA, UK, Canada, and
        Australia, Capton Visa Point stands as a trusted partner that protects
        both your child's future and your hard-earned money.
      </p>
      <nav
        className={navClassName}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* ===== Desktop (xl+): Y-Axis style boxed header ===== */}
        <div className="hidden xl:block text-slate-800">
          {/* Utility bar — stays pinned with the nav while scrolling */}
          <div>
            <div className="max-w-7xl mx-auto px-8 h-11 flex items-center justify-end gap-8 text-[15px] font-semibold tracking-wide">
              <a
                href="tel:+919914773125"
                className="flex items-center gap-2.5 hover:text-blue-700 transition-colors"
              >
                <FiPhone className="text-base" aria-hidden="true" />
                +91 99147 73125
              </a>
              <a
                href="https://wa.me/919914773125"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-blue-700 transition-colors"
              >
                <FaWhatsapp
                  className="text-lg text-green-600"
                  aria-hidden="true"
                />
                +91 99147 73125
              </a>
              <a
                href="mailto:info@captonvisapoint.com"
                className="flex items-center gap-2.5 hover:text-blue-700 transition-colors"
              >
                <FiMail className="text-base" aria-hidden="true" />
                info@captonvisapoint.com
              </a>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 h-8 px-4 bg-blue-900 text-white text-sm font-bold tracking-wide border-b-2 border-amber-500 hover:bg-blue-800 active:bg-blue-950 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 transition-colors"
              >
                Contact Us
                <FiArrowRight
                  className="text-sm transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Boxed nav row */}
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex items-stretch h-16 border-t border-x border-slate-200">
              {/* Logo cell with multi-colour underline */}
              <Link
                to="/"
                className="relative flex items-center gap-3 px-5 shrink-0"
                aria-label="Capton Visa Point - Home"
              >
                <img
                  src="/logo.png"
                  alt="Capton Visa Point Logo"
                  className="h-10 w-10 object-contain shrink-0"
                />
                <div className="flex flex-col leading-none">
                  <span className="text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
                    CAPTON<span className="text-blue-600">VISAPOINT</span>
                  </span>
                </div>
                <span
                  className="absolute bottom-0 left-0 right-0 h-1 flex"
                  aria-hidden="true"
                >
                  {DESKTOP_LINKS.map((l) => (
                    <span key={l.name} className={`flex-1 ${l.color}`} />
                  ))}
                </span>
              </Link>

              {/* Menu cells */}
              <ul className="flex flex-1 items-stretch" role="menubar">
                {DESKTOP_LINKS.map((link) => {
                  const isActive =
                    location.pathname === link.path ||
                    (link.path !== "/" &&
                      location.pathname.startsWith(link.path));
                  return (
                    <li
                      key={link.name}
                      className="relative flex-auto border-l border-slate-200"
                      onMouseEnter={() => setActiveDropdown(link.name)}
                      onMouseLeave={() => setActiveDropdown(null)}
                      role="none"
                    >
                      <Link
                        to={link.path}
                        className={`h-full flex items-center justify-center gap-1 px-3 text-[15px] font-semibold tracking-wide whitespace-nowrap transition-colors ${
                          isActive || activeDropdown === link.name
                            ? "bg-slate-50 text-slate-900"
                            : "text-slate-800 hover:bg-slate-50"
                        }`}
                        role="menuitem"
                        aria-haspopup={
                          link.type === "mega" ? "true" : undefined
                        }
                        aria-expanded={
                          activeDropdown === link.name ? "true" : undefined
                        }
                      >
                        {link.name}
                        {link.type === "mega" && (
                          <FiChevronDown
                            className={`text-xs text-slate-500 transition-transform duration-300 ${
                              activeDropdown === link.name ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        )}
                      </Link>

                      {/* Colour bar */}
                      <span
                        className={`absolute bottom-0 left-0 right-0 ${link.color} transition-all duration-200 ${
                          isActive || activeDropdown === link.name
                            ? "h-1.5"
                            : "h-1"
                        }`}
                        aria-hidden="true"
                      />

                      {/* Mega Dropdown */}
                      <AnimatePresence>
                        {link.type === "mega" &&
                          activeDropdown === link.name && (
                            <MegaDropdown
                              columns={link.columns}
                              align={link.align}
                            />
                          )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* ===== Mobile / tablet (<xl) ===== */}
        <div className="xl:hidden container mx-auto px-3 sm:px-4 lg:px-8 py-3 flex justify-between items-center text-slate-800">
          <Link
            to="/"
            className="flex items-center gap-2 sm:gap-3 group relative z-50 shrink-0"
            aria-label="Capton Visa Point - Home"
          >
            <img
              src="/logo.png"
              alt="Capton Visa Point Logo"
              className="h-9 w-9 sm:h-11 sm:w-11 object-contain shrink-0"
            />
            <div className="flex flex-col leading-none min-w-0">
              <span className="text-base sm:text-xl lg:text-2xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
                CAPTON<span className="text-blue-600">VISAPOINT</span>
              </span>
              <span className="hidden sm:block text-[9px] lg:text-[10px] font-bold text-slate-500 tracking-[0.15em] lg:tracking-[0.2em] uppercase mt-0.5 whitespace-nowrap">
                College Seats to Global Career Success
              </span>
            </div>
          </Link>

          {/* Mobile Toggle — 44×44px touch target */}
          <button
            className="xl:hidden flex items-center justify-center w-11 h-11 rounded-xl text-slate-700 hover:bg-slate-100 active:bg-slate-200 transition-colors relative z-50 -mr-1"
            onClick={openMobileMenu}
            aria-label="Open menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <FiMenu className="text-2xl" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile colour strip (Y-Axis style) */}
        <div className="xl:hidden flex h-1" aria-hidden="true">
          {DESKTOP_LINKS.map((l) => (
            <span key={l.name} className={`flex-1 ${l.color}`} />
          ))}
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMobileMenu}
              className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Drawer Panel */}
            <motion.div
              id="mobile-menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className="fixed top-0 right-0 h-full w-[88%] max-w-[380px] bg-white shadow-2xl z-[60] flex flex-col"
              style={{ overscrollBehavior: "contain" }}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              {/* Drawer Header */}
              <div className="flex justify-between items-center px-5 py-4 border-b border-slate-100 shrink-0">
                <div className="flex items-center gap-2">
                  <img
                    src="/logo.png"
                    alt="Capton Visa Point"
                    className="h-8 w-8 object-contain"
                  />
                  <span className="text-base font-extrabold text-slate-900">
                    CAPTON<span className="text-blue-600">VISAPOINT</span>
                  </span>
                </div>
                {/* Close button — explicit 44×44px touch target */}
                <button
                  onClick={closeMobileMenu}
                  className="flex items-center justify-center w-11 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-600 transition-colors"
                  aria-label="Close menu"
                >
                  <FiX className="text-xl" aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable Nav List */}
              <div className="flex-1 overflow-y-auto overscroll-contain">
                <ul className="px-4 py-3 space-y-1">
                  {NAV_LINKS.map((link) => (
                    <li
                      key={link.name}
                      className="border-b border-slate-50 last:border-0"
                    >
                      {link.type === "mega" ? (
                        <details className="group">
                          <summary className="flex items-center justify-between w-full py-3.5 text-slate-800 font-bold text-base list-none cursor-pointer select-none">
                            <Link
                              to={link.path}
                              className="flex-1 text-left hover:text-blue-600 transition-colors"
                            >
                              {link.name}
                            </Link>
                            <FiChevronDown
                              className="group-open:rotate-180 transition-transform duration-200 text-slate-400 text-sm shrink-0 ml-2"
                              aria-hidden="true"
                            />
                          </summary>

                          {/* Grouped mega menu columns */}
                          <div className="pb-4 space-y-4">
                            {link.columns.map((col, colIdx) => (
                              <div key={colIdx}>
                                {/* Column section header */}
                                <Link
                                  to={col.path}
                                  onClick={closeMobileMenu}
                                  className="flex items-center gap-1.5 text-[11px] font-black text-blue-700 uppercase tracking-wider px-2 mb-1.5"
                                >
                                  {col.title}
                                  <FiArrowRight size={10} />
                                </Link>

                                {/* Column items */}
                                {col.items && col.items.length > 0 ? (
                                  <div className="space-y-0.5 pl-1">
                                    {col.items.map((item, itemIdx) => {
                                      const Component = item.path.includes("#")
                                        ? HashLink
                                        : Link;
                                      const props = item.path.includes("#")
                                        ? { smooth: true, to: item.path }
                                        : { to: item.path };
                                      return (
                                        <Component
                                          key={itemIdx}
                                          {...props}
                                          onClick={closeMobileMenu}
                                          className="flex items-center gap-3 py-2 px-3 text-sm text-slate-600 font-medium hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors"
                                        >
                                          {item.flagCode && (
                                            <img
                                              src={`https://flagcdn.com/${item.flagCode}.svg`}
                                              alt=""
                                              className="w-5 h-3.5 object-cover rounded-sm shadow-sm shrink-0"
                                            />
                                          )}
                                          {item.flag && (
                                            <span className="text-base leading-none shrink-0">
                                              {item.flag}
                                            </span>
                                          )}
                                          <span>{item.name}</span>
                                        </Component>
                                      );
                                    })}
                                  </div>
                                ) : (
                                  /* Column with no items — just a link */
                                  <Link
                                    to={col.path}
                                    onClick={closeMobileMenu}
                                    className="flex items-center justify-between py-2.5 px-3 text-sm text-slate-700 font-semibold hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors"
                                  >
                                    <span className="flex-1 text-left">
                                      {col.title}
                                    </span>
                                    <FiArrowRight
                                      size={12}
                                      className="text-slate-400 shrink-0 ml-2"
                                    />
                                  </Link>
                                )}

                                {/* Separator between columns */}
                                {colIdx < link.columns.length - 1 && (
                                  <div className="mt-3 border-t border-slate-100" />
                                )}
                              </div>
                            ))}
                          </div>
                        </details>
                      ) : (
                        <Link
                          to={link.path}
                          onClick={closeMobileMenu}
                          className="flex items-center justify-between w-full py-3.5 text-slate-800 font-bold text-base hover:text-blue-600 transition-colors"
                        >
                          <span className="flex-1 text-left">{link.name}</span>
                          <FiArrowRight
                            className="text-slate-300 text-sm shrink-0 ml-2"
                            aria-hidden="true"
                          />
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Drawer Footer — CTA + contact */}
              <div
                className="shrink-0 px-4 pt-4 pb-5 border-t border-slate-100 space-y-3"
                style={{
                  paddingBottom: "max(20px, env(safe-area-inset-bottom))",
                }}
              >
                <Link
                  to="/contact"
                  onClick={closeMobileMenu}
                  className="flex items-center justify-center w-full py-3.5 bg-blue-700 text-white rounded-xl text-center font-bold shadow-lg shadow-blue-700/20 hover:bg-blue-800 active:bg-blue-900 transition-colors"
                >
                  Book Free Consultation
                </Link>

                {/* Contact links — explicit 44×44px touch targets */}
                <div className="flex items-center justify-center gap-2 pt-1">
                  <a
                    href="https://wa.me/919914773125"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="flex items-center justify-center w-11 h-11 rounded-xl bg-slate-100 hover:bg-amber-50 text-slate-500 hover:text-amber-600 transition-colors"
                  >
                    <FaWhatsapp className="text-xl" />
                  </a>
                  <a
                    href="tel:+919914773125"
                    aria-label="Call us"
                    className="flex items-center justify-center w-11 h-11 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-500 hover:text-blue-600 transition-colors"
                  >
                    <FiPhone className="text-xl" />
                  </a>
                  <a
                    href="mailto:info@captonvisapoint.com"
                    aria-label="Email us"
                    className="flex items-center justify-center w-11 h-11 rounded-xl bg-slate-100 hover:bg-amber-50 text-slate-500 hover:text-amber-600 transition-colors"
                  >
                    <FiMail className="text-xl" />
                  </a>
                  <a
                    href="tel:+919914773125"
                    className="flex-1 flex items-center justify-center gap-1.5 h-11 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-600 font-semibold text-sm transition-colors"
                  >
                    <FiPhone size={14} />
                    +91 99147 73125
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
