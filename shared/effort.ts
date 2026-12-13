export type Effort = "low" | "medium" | "high" | "xhigh";

const HIGH_RISK =
  /\b(production|prod|deploy|payment|billing|invoice|security|auth|credential|secret|migration|delete|drop|refund|legal|contract)\b/i;
const LONG_JOB =
  /\b(refactor|rewrite|migrate|implement|build|redesign|overhaul|end[- ]to[- ]end|entire|whole)\b/i;
const SIMPLE =
  /\b(what is|what does|explain|summari[sz]e|translate|rename|typo|format|list|show|why)\b/i;

/**
 * Suggest a reasoning effort from the prompt text, using the same three questions
 * as the Effort Optimizer mod: simple or conversational -> low, costly if wrong ->
 * high, long and important -> xhigh, otherwise medium.
 */
export function suggestEffort(prompt: string): Effort {
  const text = prompt.trim();
  if (text.length === 0) return "medium";
  if (HIGH_RISK.test(text)) {
    return LONG_JOB.test(text) && text.length > 400 ? "xhigh" : "high";
  }
  if (LONG_JOB.test(text) && text.length > 400) return "xhigh";
  if (text.length < 160 && SIMPLE.test(text)) return "low";
  if (text.length < 80) return "low";
  return "medium";
}
