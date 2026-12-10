/**
 * Generates the downloadable NEET UG counselling guide into public/downloads/.
 *
 * Run after changing src/data/neetCounsellingData.js:  pnpm run counselling-pdf
 *
 * The PDF is built from the same data as the guide on /mbbs/india, so the two
 * always say the same thing. It is printed with the locally installed Chrome
 * or Edge (set CHROME_PATH if yours is elsewhere) and committed as an asset.
 */
import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";
import * as guide from "../src/data/neetCounsellingData.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(__dirname, `../public${guide.PDF_PATH}`);

const browser = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((path) => path && existsSync(path));
if (!browser) throw new Error("Chrome or Edge not found. Set CHROME_PATH.");

const esc = (text) =>
  String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const list = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
const table = (headers, rows) => `<table><thead><tr>${headers
  .map((h) => `<th>${esc(h)}</th>`)
  .join("")}</tr></thead><tbody>${rows
  .map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`)
  .join("")}</tbody></table>`;
const items = (entries) =>
  entries
    .map((e) => `<div class="item"><h3>${esc(e.title ?? e.question)}</h3><p>${esc(e.desc ?? e.answer)}</p></div>`)
    .join("");

const logo = (await readFile(resolve(__dirname, "../public/logo.png"))).toString("base64");

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>NEET UG Counselling Guide | Capton Visa Point</title><style>
@page { size: A4; margin: 16mm 15mm; }
* { box-sizing: border-box; }
body { font: 10.5pt/1.5 "Segoe UI", Arial, sans-serif; color: #334155; margin: 0; }
header { display: flex; align-items: center; gap: 12px; border-bottom: 2px solid #1d4ed8; padding-bottom: 10px; }
header img { width: 46px; height: 46px; object-fit: contain; }
header b { display: block; color: #0f172a; font-size: 13pt; }
h1 { color: #0f172a; font-size: 24pt; line-height: 1.2; margin: 20px 0 6px; }
h2 { color: #1d4ed8; font-size: 14.5pt; margin: 22px 0 6px; break-after: avoid; }
h3 { color: #0f172a; font-size: 11pt; margin: 10px 0 1px; break-after: avoid; }
p { margin: 0 0 6px; } ul { margin: 4px 0 8px; padding-left: 18px; }
.item, table { break-inside: avoid; }
p:has(+ table) { break-after: avoid; }
.note { background: #eff6ff; padding: 9px 12px; border-radius: 6px; font-size: 9.5pt; }
table { width: 100%; border-collapse: collapse; margin: 8px 0 10px; font-size: 9.5pt; }
th { background: #1d4ed8; color: #fff; text-align: left; }
th, td { padding: 6px 8px; border: 1px solid #cbd5e1; vertical-align: top; }
td:first-child { font-weight: 600; color: #0f172a; }
footer { margin-top: 22px; border-top: 1px solid #cbd5e1; padding-top: 10px; break-inside: avoid; }
* { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
</style></head><body>
<header><img src="data:image/png;base64,${logo}" alt=""><div><b>Capton Visa Point</b>www.captonvisapoint.com</div></header>
<h1>NEET UG Counselling Guide</h1>
<p>${esc(guide.INTRO)}</p>
<p class="note">National rules and fees here are from MCC's ${guide.COUNSELLING_YEAR} counselling. They can change each year, so check mcc.nic.in before you register.</p>
<h2>Who fills which seats?</h2><p>There are two separate counsellings, national and state. You can apply to both.</p>
${guide.authorities
  .map((a) => `<div class="item"><h3>${esc(a.title)}</h3><p>${esc(a.intro)}</p>${a.points.length ? list(a.points) : ""}${a.note ? `<p>${esc(a.note)}</p>` : ""}</div>`)
  .join("")}
<h2>Reservation in AIQ seats</h2><p>Central government rules apply here. Deemed universities do not reserve seats for these categories.</p>
${table(["Category", "Seats reserved"], guide.reservation.map((r) => [r.category, r.share]))}
<h2>Percentile you need</h2>
${table(["Category", "Minimum percentile"], guide.percentiles.map((p) => [p.category, p.percentile]))}
<h2>MCC counselling, step by step</h2>
${items(guide.steps.map((s, i) => ({ ...s, title: `${i + 1}. ${s.title}` })))}
<h2>Counselling fees and security deposit</h2>
<p>The registration fee is not refunded. The deposit is, as long as you follow the rules. If you apply for both government and deemed seats, you pay only the higher amount.</p>
${table(["Seats", "Registration fee", "Security deposit", "Total"], guide.fees.map((f) => [f.quota, f.registration, f.deposit, f.total]))}
${items(guide.depositRules)}
<h2>The four rounds, and when you can leave</h2>
<p>These are MCC's rules. State rounds have their own exit rules and penalties.</p>
${table(["Round", "Can you leave?", "Your deposit", "What happens next"], guide.rounds.map((r) => [r.round, r.leave, r.deposit, r.next]))}
<h2>What to carry when you report</h2>
<p>Take the originals and attested photocopies. Without the originals, the college will not admit you.</p>
${list(guide.originals)}
<h3>If you are claiming a reserved seat</h3>
${items(guide.categoryCertificates)}
<h2>Questions students ask us</h2>
${items(guide.faqs)}
<footer><b>Need help with your choices?</b> Call or WhatsApp +91 99147 73125, or email info@captonvisapoint.com.</footer>
</body></html>`;

const work = await mkdtemp(join(tmpdir(), "counselling-pdf-"));
try {
  const page = join(work, "guide.html");
  await writeFile(page, html, "utf8");
  await mkdir(dirname(OUT), { recursive: true });
  // A failed print must not leave the old PDF looking like a fresh one
  await rm(OUT, { force: true });
  await promisify(execFile)(browser, [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    `--user-data-dir=${join(work, "profile")}`,
    `--print-to-pdf=${OUT}`,
    pathToFileURL(page).href,
  ]);
  if (!existsSync(OUT)) throw new Error("The browser did not create the PDF.");
} finally {
  await rm(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
console.log(`PDF written to public${guide.PDF_PATH}`);
