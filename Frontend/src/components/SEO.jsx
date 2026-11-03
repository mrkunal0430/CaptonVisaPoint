import { useEffect } from "react";

const BASE_TITLE = "Capton Visa Point";
const SITE_URL = "https://www.captonvisapoint.com";
// Link-preview image (WhatsApp, Facebook, LinkedIn, X). 1200x630, see scripts/optimize-images.mjs
const DEFAULT_OG_IMAGE = "/og/default.jpg";

// Search engines ignore long keyword lists (Bing treats them as spam), so only
// the first few page-specific keywords are emitted.
const MAX_KEYWORDS = 10;

const SEO = ({ title, description, keywords, canonicalPath, noindex = false, image }) => {
  useEffect(() => {
    // --- Page title ---
    const fullTitle = title
      ? (title.includes(BASE_TITLE) ? title : `${title} | ${BASE_TITLE}`)
      : `${BASE_TITLE} | Study & Immigration Consultants`;
    document.title = fullTitle;

    // Helper: set <meta name="..."> tags
    const setMeta = (name, content) => {
      if (!content) return;
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    // Helper: set <meta property="..."> tags (for OG)
    const setMetaProperty = (property, content) => {
      if (!content) return;
      let el = document.querySelector(`meta[property="${property}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("property", property);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    // Helper: set <link rel="..."> tags (for canonical / alternate)
    const setLink = (rel, href, extraAttrs = {}) => {
      if (!href) return;
      let selector = `link[rel="${rel}"]`;
      // For alternate links, also match by hreflang
      if (extraAttrs.hreflang) {
        selector += `[hreflang="${extraAttrs.hreflang}"]`;
      }
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", rel);
        document.head.appendChild(el);
      }
      el.setAttribute("href", href);
      Object.entries(extraAttrs).forEach(([key, val]) => el.setAttribute(key, val));
    };

    // --- Standard meta tags ---
    if (description) setMeta("description", description);

    // Reset on every page so a noindex page doesn't leak into the next route
    setMeta("robots", noindex ? "noindex, follow" : "index, follow");

    const pageKeywords = (keywords || "")
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean)
      .slice(0, MAX_KEYWORDS)
      .join(", ");
    const keywordsTag = document.querySelector('meta[name="keywords"]');
    if (pageKeywords) setMeta("keywords", pageKeywords);
    else if (keywordsTag) keywordsTag.remove();

    // --- Open Graph tags ---
    const shareImage = `${SITE_URL}${image || DEFAULT_OG_IMAGE}`;
    setMetaProperty("og:title", fullTitle);
    if (description) setMetaProperty("og:description", description);
    setMetaProperty("og:image", shareImage);

    // --- Twitter Card tags ---
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", fullTitle);
    if (description) setMeta("twitter:description", description);
    setMeta("twitter:image", shareImage);

    // --- Canonical URL & OG URL ---
    const pageUrl = canonicalPath
      ? `${SITE_URL}${canonicalPath}`
      : `${SITE_URL}${window.location.pathname}`;
    setMetaProperty("og:url", pageUrl);
    setLink("canonical", pageUrl);
    setLink("alternate", pageUrl, { hreflang: "en-in" });

  }, [title, description, keywords, canonicalPath, noindex, image]);

  return null;
};

export default SEO;
