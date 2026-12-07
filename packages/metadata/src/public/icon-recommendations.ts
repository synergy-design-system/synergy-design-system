import type { IconRecommendation } from './types.js';

export const createIconRecommendationLookup = (recommendations: readonly IconRecommendation[]) => {
  const lookup = new Map<string, IconRecommendation>();
  recommendations.forEach(recommendation => {
    if (recommendation.terms.length === 0) {
      throw new Error(`Icon recommendation "${recommendation.icon}" must have at least one search term.`);
    }
    recommendation.terms.forEach(term => {
      if (!term || term !== term.trim().toLowerCase()) {
        throw new Error(`Icon recommendation term "${term}" must be nonempty, trimmed and lowercase.`);
      }
      if (lookup.has(term)) {
        throw new Error(`Duplicate icon recommendation term "${term}".`);
      }
      lookup.set(term, recommendation);
    });
  });
  return lookup;
};
