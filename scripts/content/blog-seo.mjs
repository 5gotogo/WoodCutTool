const titleSuffix = " | WoodCutTool";
const seoTitleMaxLength = 60;
const danglingTitleWords = new Set([
  "a", "an", "and", "are", "as", "at", "be", "been", "before", "being", "but",
  "by", "can", "could", "did", "do", "does", "for", "from", "how", "in", "into",
  "is", "may", "might", "nor", "not", "of", "on", "or", "our", "over", "per",
  "should", "that", "the", "their", "these", "this", "those", "to", "versus",
  "via", "vs", "was", "were", "what", "when", "which", "while", "why", "will",
  "with", "without", "would", "your"
]);

function cleanSeoTitle(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .replace(/\s+\|\s+WoodCutTool$/i, "")
    .trim();
}

function trimDanglingTitleWords(value) {
  const words = String(value || "")
    .replace(/[,:;|/–—-]+\s*$/, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  while (words.length > 1) {
    const lastWord = words.at(-1).toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, "");
    if (!danglingTitleWords.has(lastWord)) break;
    words.pop();
  }

  return words.join(" ").replace(/[,:;|/–—-]+\s*$/, "").trim();
}

function compactSeoTitle(title, max = seoTitleMaxLength) {
  const punctuationCandidates = [];
  for (const match of title.matchAll(/[:;]|\s[|/–—-]\s|[?!](?=\s)/g)) {
    const includesBoundary = match[0] === "?" || match[0] === "!";
    const end = match.index + (includesBoundary ? 1 : 0);
    const candidate = trimDanglingTitleWords(title.slice(0, end));
    if (candidate.length >= 24 && candidate.length <= max) {
      punctuationCandidates.push(candidate);
    }
  }

  if (punctuationCandidates.length) {
    return punctuationCandidates.at(-1);
  }

  const hard = title.slice(0, max + 1);
  const lastSpace = hard.lastIndexOf(" ");
  const candidate = title.slice(0, lastSpace >= 24 ? lastSpace : max);
  return trimDanglingTitleWords(candidate);
}

export function seoTitle(article, max = seoTitleMaxLength) {
  // seoTitle is an optional query-focused override; the H1 remains unchanged.
  const clean = cleanSeoTitle(article?.seoTitle || article?.title);
  if (`${clean}${titleSuffix}`.length <= max) return `${clean}${titleSuffix}`;

  // Keep a complete title ahead of the brand whenever both cannot fit.
  if (clean.length <= max) return clean;

  return compactSeoTitle(clean, max);
}

export function seoDescription(description, article) {
  const clean = String(description || "").replace(/\s+/g, " ").trim();
  if (clean.length < 80 && article) {
    return `Read ${article.title} for practical ${article.category} planning steps, field checks, and WoodCutTool workflow tips.`;
  }
  if (clean.length <= 160) return clean;

  const hard = clean.slice(0, 160);
  const lastSpace = hard.lastIndexOf(" ");
  const trimmed = hard
    .slice(0, lastSpace > 110 ? lastSpace : 157)
    .replace(/[,\-:;|\s.]+$/, "")
    .trim();
  return `${trimmed}...`;
}
