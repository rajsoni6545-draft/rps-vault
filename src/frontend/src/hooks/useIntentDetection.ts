/**
 * useIntentDetection — Real-time subject intent from partial query.
 *
 * Detects subject intent instantly (no debounce) as the user types. Returns
 * the matched subject name and a suggestion string. Crash-isolated.
 */
import { useMemo } from "react";

// Partial-word → subject mappings
const INTENT_MAP: Array<{ patterns: string[]; subject: string }> = [
  { patterns: ["phy", "physics"], subject: "Physics" },
  { patterns: ["chem", "chemistry"], subject: "Chemistry" },
  { patterns: ["bio", "biology"], subject: "Biology" },
  { patterns: ["math", "maths", "alg", "geom", "trig"], subject: "Maths" },
  { patterns: ["geo", "geography"], subject: "Geography" },
  { patterns: ["hist", "history"], subject: "History" },
  { patterns: ["eng", "english", "grammar", "litera"], subject: "English" },
  { patterns: ["hind", "hindi"], subject: "Hindi" },
  { patterns: ["sans", "sanskrit"], subject: "Sanskrit" },
  { patterns: ["eco", "econ", "economics"], subject: "Economics" },
  { patterns: ["civ", "civic"], subject: "Civics" },
  { patterns: ["ai", "artificial", "machine"], subject: "AI" },
  { patterns: ["it ", "comp", "computer", "tech"], subject: "IT" },
];

export interface IntentResult {
  subject: string;
  suggestion: string;
}

export function useIntentDetection(query: string): IntentResult | null {
  return useMemo(() => {
    try {
      const q = query.trim().toLowerCase();
      if (q.length < 2) return null;

      for (const entry of INTENT_MAP) {
        for (const pattern of entry.patterns) {
          if (q.startsWith(pattern) || q === pattern) {
            return {
              subject: entry.subject,
              suggestion: `Did you mean: ${entry.subject}?`,
            };
          }
        }
      }
      return null;
    } catch {
      return null;
    }
  }, [query]);
}
