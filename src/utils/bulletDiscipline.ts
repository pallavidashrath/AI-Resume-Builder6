/**
 * Bullet Discipline Utilities
 * Provides guidance for writing strong, action-oriented bullet points
 */

// Common action verbs that indicate strong bullet points
const ACTION_VERBS = [
  "built",
  "developed",
  "designed",
  "implemented",
  "led",
  "improved",
  "created",
  "optimized",
  "automated",
  "engineered",
  "architected",
  "deployed",
  "launched",
  "enhanced",
  "refactored",
  "streamlined",
  "accelerated",
  "reduced",
  "increased",
  "delivered",
  "executed",
  "managed",
  "coordinated",
  "collaborated",
  "integrated",
  "migrated",
  "scaled",
  "transformed",
  "modernized",
  "established"
];

// Numeric indicators that show measurable impact
const NUMERIC_INDICATORS = [
  /\d+%/,           // e.g., 40%
  /\d+k/,           // e.g., 10k
  /\$\d+/,          // e.g., $5000
  /X\d+/,           // e.g., X2
  /\b\d+\b/,        // Any numbers
];

export interface BulletGuidance {
  needsActionVerb: boolean;
  needsNumbers: boolean;
  suggestions: string[];
}

/**
 * Check if a bullet point starts with a strong action verb
 */
export function startsWithActionVerb(text: string): boolean {
  const trimmed = text.trim().toLowerCase();
  return ACTION_VERBS.some(verb => trimmed.startsWith(verb));
}

/**
 * Check if a bullet point contains numeric/measurable indicators
 */
export function hasNumericIndicator(text: string): boolean {
  return NUMERIC_INDICATORS.some(pattern => pattern.test(text));
}

/**
 * Analyze a bullet point and provide guidance
 */
export function analyzeBullet(text: string): BulletGuidance {
  const trimmed = text.trim();
  
  if (!trimmed) {
    return {
      needsActionVerb: false,
      needsNumbers: false,
      suggestions: []
    };
  }

  const needsActionVerb = !startsWithActionVerb(trimmed);
  const needsNumbers = !hasNumericIndicator(trimmed);
  
  const suggestions: string[] = [];
  if (needsActionVerb) {
    suggestions.push("Start with a strong action verb.");
  }
  if (needsNumbers) {
    suggestions.push("Add measurable impact (numbers).");
  }

  return {
    needsActionVerb,
    needsNumbers,
    suggestions
  };
}

/**
 * Analyze multiple bullets from description text
 * Assumes bullets are separated by newlines or periods
 */
export function analyzeBullets(description: string): BulletGuidance[] {
  if (!description || !description.trim()) {
    return [];
  }

  // Split by common bullet separators (newlines, periods followed by space)
  const bullets = description
    .split(/[\n.]|•|\-|\*/)
    .map(b => b.trim())
    .filter(b => b.length > 0);

  return bullets.map(bullet => analyzeBullet(bullet));
}
