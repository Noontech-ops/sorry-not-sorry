function analyze(text) {
  if (!text.trim()) return { matches: [], score: 0, originalHtml: "", decodedHtml: "" };

  const sortedPatterns = [...PATTERNS].sort((a, b) => b.phrase.length - a.phrase.length);

  const matches = [];
  const lowerText = text.toLowerCase();

  for (const pattern of sortedPatterns) {
    const lowerPhrase = pattern.phrase.toLowerCase();
    let startIdx = 0;
    while (true) {
      const idx = lowerText.indexOf(lowerPhrase, startIdx);
      if (idx === -1) break;

      const overlaps = matches.some(
        (m) => idx < m.end && idx + pattern.phrase.length > m.start
      );

      if (!overlaps) {
        matches.push({
          start: idx,
          end: idx + pattern.phrase.length,
          original: text.slice(idx, idx + pattern.phrase.length),
          decoded: pattern.decoded,
          category: pattern.category,
        });
      }
      startIdx = idx + 1;
    }
  }

  matches.sort((a, b) => a.start - b.start);

  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const matchedWordCount = matches.reduce(
    (sum, m) => sum + m.original.split(/\s+/).length,
    0
  );
  const density = wordCount > 0 ? matchedWordCount / wordCount : 0;
  const score = Math.min(100, Math.round(density * 300 + matches.length * 4));

  const originalHtml = buildHighlightedHtml(text, matches, "original");
  const decodedHtml = buildHighlightedHtml(text, matches, "decoded");

  return { matches, score, originalHtml, decodedHtml };
}

function buildHighlightedHtml(text, matches, mode) {
  if (matches.length === 0) return escapeHtml(text);

  let html = "";
  let lastEnd = 0;

  for (const match of matches) {
    html += escapeHtml(text.slice(lastEnd, match.start));

    const color = CATEGORY_COLORS[match.category];
    const label = CATEGORY_LABELS[match.category];
    const displayText =
      mode === "decoded" ? match.decoded : match.original;

    html += `<mark class="highlight" style="--mark-color: ${color}" data-category="${label}" data-original="${escapeAttr(match.original)}" data-decoded="${escapeAttr(match.decoded)}">${escapeHtml(displayText)}</mark>`;

    lastEnd = match.end;
  }

  html += escapeHtml(text.slice(lastEnd));
  return html;
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
