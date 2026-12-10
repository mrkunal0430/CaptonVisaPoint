import { useState } from "react";
import { useLocation } from "react-router-dom";
import {
  FiBookOpen,
  FiCheckCircle,
  FiChevronDown,
  FiDownload,
} from "react-icons/fi";
import {
  COUNSELLING_YEAR,
  INTRO,
  PDF_PATH,
  authorities,
  reservation,
  percentiles,
  steps,
  fees,
  depositRules,
  rounds,
  originals,
  categoryCertificates,
  faqs,
} from "../data/neetCounsellingData";

const GuideHeading = ({ title, children }) => (
  <div className="mb-5 sm:mb-6">
    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 mb-2">
      {title}
    </h3>
    {children && (
      <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-3xl">
        {children}
      </p>
    )}
  </div>
);

// rows: array of cell arrays; the first cell of each row is its header
const GuideTable = ({ label, headers, rows, minWidth = "" }) => (
  <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 overflow-hidden shadow-md">
    <div
      className="overflow-x-auto"
      role="region"
      aria-label={label}
      tabIndex={0}
    >
      <table className={`w-full ${minWidth}`}>
        <thead className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="px-3 sm:px-5 py-3 text-left font-bold text-xs sm:text-sm"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr
              key={first}
              className="border-b border-slate-100 last:border-0 odd:bg-slate-50 even:bg-white align-top"
            >
              <th
                scope="row"
                className="px-3 sm:px-5 py-3 text-left font-semibold text-slate-900 text-xs sm:text-sm"
              >
                {first}
              </th>
              {rest.map((cell, idx) => (
                <td
                  key={idx}
                  className="px-3 sm:px-5 py-3 text-slate-700 text-xs sm:text-sm"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const GuideContent = () => (
  <>
    <p className="mb-10 sm:mb-12 text-xs sm:text-sm text-slate-500 max-w-5xl mx-auto">
      National rules and fees below are from MCC&apos;s {COUNSELLING_YEAR}{" "}
      counselling. They can change each year, so check{" "}
      <a
        href="https://mcc.nic.in"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-700 underline"
      >
        mcc.nic.in
      </a>{" "}
      before you register.
    </p>

    <div className="max-w-5xl mx-auto space-y-12 sm:space-y-16">
      <div>
        <GuideHeading title="Who fills which seats?">
          There are two separate counsellings, national and state. You can apply
          to both.
        </GuideHeading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {authorities.map((item, idx) => (
            <div
              key={item.title}
              className={`bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-md ${idx === 2 ? "md:col-span-2" : ""}`}
            >
              <h4 className="font-bold text-slate-900 text-base sm:text-lg mb-2">
                {item.title}
              </h4>
              <p className="text-slate-600 text-sm sm:text-base">
                {item.intro}
              </p>
              {item.points.length > 0 && (
                <ul className="mt-3 space-y-2">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-slate-700 text-sm sm:text-base"
                    >
                      <FiCheckCircle className="text-blue-600 mt-1 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
              {item.note && (
                <p className="mt-4 text-slate-600 text-sm">{item.note}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-6">
        <div>
          <GuideHeading title="Reservation in AIQ seats">
            Central government rules apply here. Deemed universities do not
            reserve seats for these categories.
          </GuideHeading>
          <GuideTable
            label="Reservation in All India Quota seats"
            headers={["Category", "Seats reserved"]}
            rows={reservation.map((r) => [r.category, r.share])}
          />
        </div>
        <div>
          <GuideHeading title="Percentile you need">
            You must reach the qualifying percentile for your category to take
            part in counselling.
          </GuideHeading>
          <GuideTable
            label="Qualifying percentile by category"
            headers={["Category", "Minimum percentile"]}
            rows={percentiles.map((p) => [p.category, p.percentile])}
          />
        </div>
      </div>

      <div>
        <GuideHeading title="MCC counselling, step by step" />
        <ol className="space-y-3 sm:space-y-4">
          {steps.map((item, idx) => (
            <li
              key={item.title}
              className="flex gap-4 bg-white rounded-xl p-4 sm:p-5 border border-slate-200"
            >
              <span
                aria-hidden="true"
                className="w-9 h-9 flex-shrink-0 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold"
              >
                {idx + 1}
              </span>
              <div>
                <h4 className="font-bold text-slate-900 text-base sm:text-lg mb-1">
                  {item.title}
                </h4>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <GuideHeading title="Counselling fees and security deposit">
          The registration fee is not refunded. The deposit is, as long as you
          follow the rules. If you apply for both government and deemed seats,
          you pay only the higher amount.
        </GuideHeading>
        <GuideTable
          label="MCC counselling fees and security deposit"
          minWidth="min-w-[560px]"
          headers={["Seats", "Registration fee", "Security deposit", "Total"]}
          rows={fees.map((f) => [f.quota, f.registration, f.deposit, f.total])}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 sm:mt-6">
          {depositRules.map((rule) => (
            <div
              key={rule.title}
              className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200"
            >
              <h4 className="font-bold text-slate-900 mb-1 text-sm sm:text-base">
                {rule.title}
              </h4>
              <p className="text-slate-600 text-sm sm:text-base">{rule.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <GuideHeading title="The four rounds, and when you can leave">
          This is where most mistakes happen. These are MCC&apos;s rules. State
          rounds have their own exit rules and penalties.
        </GuideHeading>
        <GuideTable
          label="Exit rules for each MCC counselling round"
          minWidth="min-w-[640px]"
          headers={[
            "Round",
            "Can you leave?",
            "Your deposit",
            "What happens next",
          ]}
          rows={rounds.map((r) => [r.round, r.leave, r.deposit, r.next])}
        />
      </div>

      <div>
        <GuideHeading title="What to carry when you report">
          Take the originals and attested photocopies. Without the originals,
          the college will not admit you.
        </GuideHeading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-md">
            <h4 className="font-bold text-slate-900 text-base sm:text-lg mb-3">
              Everyone
            </h4>
            <ul className="space-y-2">
              {originals.map((doc) => (
                <li
                  key={doc}
                  className="flex items-start gap-2 text-slate-700 text-sm sm:text-base"
                >
                  <FiCheckCircle className="text-blue-600 mt-1 flex-shrink-0" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-md">
            <h4 className="font-bold text-slate-900 text-base sm:text-lg mb-3">
              If you are claiming a reserved seat
            </h4>
            <dl className="space-y-3 text-sm sm:text-base">
              {categoryCertificates.map((cert) => (
                <div key={cert.title}>
                  <dt className="font-semibold text-slate-900">{cert.title}</dt>
                  <dd className="text-slate-600">{cert.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div>
        <GuideHeading title="Questions students ask us" />
        <div className="space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group bg-white rounded-xl border border-slate-200 overflow-hidden"
            >
              <summary className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-100 transition-colors">
                <span className="font-semibold text-slate-800 text-sm sm:text-base pr-4">
                  {faq.question}
                </span>
                <FiChevronDown className="text-slate-400 group-open:rotate-180 transition-transform duration-300 shrink-0" />
              </summary>
              <p className="px-4 pb-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>

      <div className="bg-blue-700 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <p className="text-base sm:text-lg max-w-2xl">
          Not sure which colleges to list, or whether to float? Talk to us
          before you lock your choices.
        </p>
        <a
          href="#contact-form"
          className="bg-white text-blue-700 px-6 py-3 rounded-xl font-bold text-center hover:bg-blue-50 transition-colors flex-shrink-0"
        >
          Ask a counsellor
        </a>
      </div>
    </div>
  </>
);

const NeetCounsellingGuide = () => {
  const { hash } = useLocation();
  // Links straight to #neet-counselling arrive with the guide already open
  const [open, setOpen] = useState(hash === "#neet-counselling");

  return (
    <section id="neet-counselling" className="py-8 sm:py-12 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-5xl mx-auto bg-blue-50 rounded-2xl sm:rounded-3xl border border-blue-200 p-5 sm:p-8 flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-8">
          <div className="flex-1">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
              NEET UG Counselling Guide
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {INTRO}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="neet-counselling-content"
              className="inline-flex items-center justify-center gap-2 bg-blue-700 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-800 transition-colors cursor-pointer"
            >
              <FiBookOpen aria-hidden="true" />
              {open ? "Close guide" : "Read guide"}
              <FiChevronDown
                aria-hidden="true"
                className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
              />
            </button>
            <a
              href={PDF_PATH}
              download
              className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 border-2 border-blue-700 px-6 py-3 rounded-xl font-bold hover:bg-blue-100 transition-colors"
            >
              <FiDownload aria-hidden="true" />
              Download PDF
            </a>
          </div>
        </div>

        {/* Kept in the page while closed, so search engines can still read it */}
        <div
          id="neet-counselling-content"
          hidden={!open}
          className="pt-8 sm:pt-10"
        >
          <GuideContent />
        </div>
      </div>
    </section>
  );
};

export default NeetCounsellingGuide;
