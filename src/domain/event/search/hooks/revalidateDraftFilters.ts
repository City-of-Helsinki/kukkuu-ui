import type { FilterOptionsContext } from '../searchFilterUrlConfig';
import type { EventSearchFilters } from '../types/filterTypes';

const filterByAllowed = (
  values: string[],
  allowed: string[] | undefined,
  caseInsensitive = false
): string[] => {
  if (!allowed) {
    return values;
  }
  if (caseInsensitive) {
    const allowedLower = new Set(allowed.map((item) => item.toLowerCase()));
    return values.filter((value) => allowedLower.has(value.toLowerCase()));
  }
  const allowedSet = new Set(allowed);
  return values.filter((value) => allowedSet.has(value));
};

/**
 * Revalidates option-backed draft filter arrays against loaded `validOptions`,
 * returning `prev` by reference when all selected values remain valid.
 */
export const revalidateDraftFilters = (
  prev: EventSearchFilters,
  validOptions: FilterOptionsContext
): EventSearchFilters => {
  const themePaths = filterByAllowed(prev.themePaths, validOptions.themePaths);
  const accessibility = filterByAllowed(
    prev.accessibility,
    validOptions.accessibility
  );
  const languages = filterByAllowed(
    prev.languages,
    validOptions.languages,
    true
  );

  if (
    themePaths.length === prev.themePaths.length &&
    accessibility.length === prev.accessibility.length &&
    languages.length === prev.languages.length
  ) {
    return prev;
  }

  return {
    ...prev,
    themePaths,
    accessibility,
    languages,
  };
};
