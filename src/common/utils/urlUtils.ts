const TRAILING_PUNCTUATION_REGEX = /[.,);:!?]$/;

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
