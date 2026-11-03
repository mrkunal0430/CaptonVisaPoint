// One-off image optimisation for files in public/.
// Run: node scripts/optimize-images.mjs   (requires the `sharp` devDependency)
//
// Each job re-encodes an image as WebP at (at least) 2x its largest display size,
// so pages look the same while downloading far less. Update the references in
// src/ to the new file names after running it.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const PUBLIC = path.resolve(import.meta.dirname, "../public");
const ROOT = path.resolve(import.meta.dirname, "..");

// Social share (Open Graph) images: 1200x630 JPEG, which every platform supports.
// src paths starting with "../" are relative to public/ (e.g. ../src/assets/...).
const og = (src, out, fit = "cover") => ({
  src, out, width: 1200, height: 630, fit, jpeg: true, quality: 82,
});

const jobs = [
  og("../src/assets/hero-visual.png", "og/default.jpg"),
  og("German_Language.jpg", "og/german-language.jpg", "contain"),
  og("Ausbildung.webp", "og/ausbildung.jpg", "contain"),

  // Logo: shown at up to 64px (w-16) -> 128px WebP for <img> tags
  { src: "logo.png", out: "logo.webp", width: 128, quality: 90 },
  // Small favicon (the original logo.png is kept untouched for external links)
  { src: "logo.png", out: "favicon.png", width: 192, png: true },

  // Founder photo: large portrait (~450px wide) and a 48px avatar
  { src: "RichaMam.jpeg", out: "RichaMam.webp", width: 900, quality: 82 },
  { src: "RichaMam.jpeg", out: "RichaMam-avatar.webp", width: 96, quality: 85 },

  // MBBS India hero illustration (max-w-md, transparent background)
  { src: "mbbs-india-banner.png", out: "mbbs-india-banner.webp", quality: 85 },

  // Country banner (full width): optimised copy, original kept
  { src: "Mbbs_Countries/Uzbekistan.webp", out: "Mbbs_Countries/Uzbekistan-opt.webp", quality: 78 },

  // Bulgaria gallery (masonry columns, full width on mobile)
  ...[1, 2, 3, 4, 5, 6].map((n) => ({
    src: `Mbbs_Countries/bulgeria-${n}.jpeg`,
    out: `Mbbs_Countries/bulgeria-${n}.webp`,
    quality: 80,
  })),

  // MBBS student-life cards (~300px wide)
  ...["hostel", "training", "labs", "campus", "community"].map((n) => ({
    src: `mbbs-assets/student-${n}.png`,
    out: `mbbs-assets/student-${n}.webp`,
    width: 800,
    quality: 80,
  })),
];

for (const job of jobs) {
  const srcPath = path.join(PUBLIC, job.src);
  const outPath = path.join(PUBLIC, job.out);
  if (!fs.existsSync(srcPath)) {
    console.log(`skip (missing): ${job.src}`);
    continue;
  }
  const before = fs.statSync(srcPath).size;
  let img = sharp(fs.readFileSync(srcPath)); // read into memory so in-place output is safe
  if (job.height) {
    img = img.resize({
      width: job.width,
      height: job.height,
      fit: job.fit,
      background: "#ffffff",
    });
  } else if (job.width) {
    img = img.resize({ width: job.width, withoutEnlargement: true });
  }
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const buf = job.png
    ? await img.png({ compressionLevel: 9, palette: true }).toBuffer()
    : job.jpeg
      ? await img.flatten({ background: "#ffffff" }).jpeg({ quality: job.quality, mozjpeg: true }).toBuffer()
      : await img.webp({ quality: job.quality, effort: 6 }).toBuffer();

  // Re-encoding in place only when it is actually smaller
  if (job.src === job.out && buf.length >= before) {
    console.log(`keep ${job.src}: re-encode not smaller`);
    continue;
  }
  fs.writeFileSync(outPath, buf);
  console.log(
    `${job.src} -> ${job.out}: ${Math.round(before / 1024)}KB -> ${Math.round(buf.length / 1024)}KB`
  );
}
