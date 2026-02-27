export interface A11yIssue {
  description: string;
  status: 'fixed' | 'manual';
}

export interface A11yResult {
  issues: A11yIssue[];
  patched: string;
}

export function scanAndPatch(code: string): A11yResult {
  const issues: A11yIssue[] = [];
  let patched = code;

  // ── 1. Images without alt attribute ──────────────────────────────
  const imgTagRegex = /<img([^>]*)>/gi;
  let imgMatch;
  let hadImgNoAlt = false;
  while ((imgMatch = imgTagRegex.exec(code)) !== null) {
    if (!/\balt\s*=/i.test(imgMatch[1])) {
      hadImgNoAlt = true;
    }
  }
  if (hadImgNoAlt) {
    issues.push({
      description: 'Image missing alt attribute — added descriptive placeholder',
      status: 'fixed',
    });
    patched = patched.replace(/<img([^>]*)>/gi, (match, attrs: string) => {
      if (!/\balt\s*=/i.test(attrs)) {
        return `<img${attrs} alt="Decorative image">`;
      }
      return match;
    });
  }

  // ── 2. Icon-only buttons with no aria-label ───────────────────────
  // Pattern: <button> containing only an SVG or emoji, no text
  const iconButtonRegex = /<button(?![^>]*aria-label)(?![^>]*aria-labelledby)[^>]*>\s*(?:<svg[^>]*>[\s\S]*?<\/svg>|\p{Emoji})\s*<\/button>/giu;
  if (iconButtonRegex.test(code)) {
    issues.push({
      description: 'Icon-only button missing aria-label — add descriptive aria-label',
      status: 'manual',
    });
  }

  // ── 3. Input elements without associated labels ───────────────────
  const inputIds: string[] = [];
  const inputIdRegex = /<input[^>]*\bid\s*=\s*["']([^"']+)["'][^>]*>/gi;
  let idMatch;
  while ((idMatch = inputIdRegex.exec(code)) !== null) {
    inputIds.push(idMatch[1]);
  }

  for (const id of inputIds) {
    const labelRegex = new RegExp(`<label[^>]*\\bfor\\s*=\\s*["']${id}["']|htmlFor\\s*=\\s*["']${id}["']`, 'i');
    if (!labelRegex.test(code)) {
      issues.push({
        description: `Input #${id} has no associated <label> element`,
        status: 'manual',
      });
    }
  }

  // ── 4. Missing focus ring classes on interactive elements ─────────
  const hasButtons = /<button/i.test(code);
  const hasFocusRing = /focus:(?:ring|outline)/i.test(code);
  if (hasButtons && !hasFocusRing) {
    issues.push({
      description: 'Interactive elements may lack visible focus states — add focus:ring-2',
      status: 'manual',
    });
  }

  // ── 5. Clickable divs (should be buttons) ─────────────────────────
  const clickableDivRegex = /<div[^>]*\bonClick\b/i;
  if (clickableDivRegex.test(code)) {
    issues.push({
      description: 'Clickable <div> detected — use <button> for keyboard and screen reader support',
      status: 'manual',
    });
  }

  // ── 6. Decorative SVGs without aria-hidden ────────────────────────
  const svgNoAriaRegex = /<svg(?![^>]*aria-hidden)(?![^>]*aria-label)(?![^>]*role\s*=\s*["']img["'])/i;
  if (svgNoAriaRegex.test(code)) {
    issues.push({
      description: 'SVG icon missing aria-hidden="true" — added automatically',
      status: 'fixed',
    });
    patched = patched.replace(
      /<svg([^>]*)>/gi,
      (match, attrs: string) => {
        if (
          !/aria-hidden/i.test(attrs) &&
          !/aria-label/i.test(attrs) &&
          !/role\s*=\s*["']img["']/i.test(attrs)
        ) {
          return `<svg${attrs} aria-hidden="true">`;
        }
        return match;
      }
    );
  }

  // ── 7. Low-contrast text patterns ────────────────────────────────
  const lowContrastClasses = ['text-gray-200', 'text-gray-300', 'text-slate-200', 'text-slate-300'];
  for (const cls of lowContrastClasses) {
    if (code.includes(cls)) {
      issues.push({
        description: `Potentially low-contrast class "${cls}" on light background — verify contrast ratio`,
        status: 'manual',
      });
      break; // Only report once
    }
  }

  return { issues, patched };
}

export function issueCountLabel(issues: A11yIssue[]): string {
  if (issues.length === 0) return 'All clear';
  const fixed = issues.filter((i) => i.status === 'fixed').length;
  const manual = issues.filter((i) => i.status === 'manual').length;
  const parts: string[] = [];
  if (fixed > 0) parts.push(`${fixed} auto-fixed`);
  if (manual > 0) parts.push(`${manual} manual`);
  return parts.join(', ');
}
