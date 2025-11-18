export function purifyHTML(dirty = "") {
  if (!dirty || typeof dirty !== "string") return "";

  // Remove script and style tags completely
  let clean = dirty.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "");
  clean = clean.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "");

  // Remove all remaining HTML tags
  clean = clean.replace(/<\/?[^>]+(>|$)/g, "");

  // Basic HTML entity decoding (safe for SSR)
  const entities = {
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
    "&quot;": '"',
    "&#39;": "'",
    "&nbsp;": " ",
  };
  clean = clean.replace(/&[a-z#0-9]+;/gi, (match) => entities[match] || match);

  // Trim and normalize spaces
  clean = clean.replace(/\s+/g, " ").trim();

  return clean;
}
