const TRAILING_PUNCTUATION_REGEX = /[.,);:!?]$/;
const EXPLICIT_HTTP_PROTOCOL_REGEX = /^https?:\/\//i;
const DISALLOWED_SCHEME_REGEX =
  /^(javascript|data|vbscript|mailto|tel|ftp|file):/i;

/**
 * Strips trailing sentence punctuation from a matched URL while preserving
 * balanced closing parentheses that belong to the URL itself (e.g. Wikipedia
 * links).
 *
 * @param url - Raw URL string that may include trailing punctuation.
 * @returns Cleaned URL string with unmatched trailing punctuation removed.
 */
export const stripTrailingPunctuation = (url: string): string => {
  let cleanUrl = url;
  while (TRAILING_PUNCTUATION_REGEX.test(cleanUrl)) {
    if (cleanUrl.endsWith(')')) {
      const openCount = (cleanUrl.match(/\(/g) ?? []).length;
      const closeCount = (cleanUrl.match(/\)/g) ?? []).length;
      if (closeCount <= openCount) {
        break;
      }
    }
    cleanUrl = cleanUrl.slice(0, -1);
  }
  return cleanUrl;
};

/**
 * Normalizes an external URL so that protocol-less URLs (e.g. "www.example.com")
 * are prefixed with "https://" and open as external links.
 * Rejects non-HTTP(S) schemes such as "javascript:" or "ftp:".
 */
export const normalizeExternalUrl = (
  url?: string | null
): string | undefined => {
  const trimmed = url?.trim();
  if (!trimmed || DISALLOWED_SCHEME_REGEX.test(trimmed)) {
    return undefined;
  }

  let candidate: string;
  if (EXPLICIT_HTTP_PROTOCOL_REGEX.test(trimmed)) {
    candidate = trimmed;
  } else if (trimmed.startsWith('//')) {
    candidate = `https:${trimmed}`;
  } else {
    candidate = `https://${trimmed}`;
  }

  try {
    const parsed = new URL(candidate);
    if (!['http:', 'https:'].includes(parsed.protocol) || !parsed.hostname) {
      return undefined;
    }
    return candidate;
  } catch {
    return undefined;
  }
};
