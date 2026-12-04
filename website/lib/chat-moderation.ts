/**
 * Prominent Hearts chat moderation.
 *
 * Call moderateChatMessage() on the server before persisting or delivering
 * any user-generated chat message. This is a deterministic phrase filter,
 * not a replacement for broader safety review.
 */

export type ChatModerationResult =
  | { allowed: true; matchedRule: null; warning: null }
  | { allowed: false; matchedRule: string; warning: string };

const BLOCKED_WORDS = ["sex", "fool"] as const;

const BLOCKED_PHRASES = [
  "how much for a night",
  "do you want shorts or long",
  "do you want short or long",
  "hook up",
  "hookup",
] as const;

/**
 * Lowercase, remove accents, and collapse punctuation/spacing so variants
 * such as "H-O-O-K U-P" and "how much, for a night?" are also detected.
 */
function normalizeForModeration(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function containsWholeWord(text: string, word: string): boolean {
  return new RegExp(`(?:^|\\s)${word}(?:$|\\s)`, "i").test(text);
}

export function moderateChatMessage(message: string): ChatModerationResult {
  const normalized = normalizeForModeration(message);

  if (!normalized) {
    return {
      allowed: false,
      matchedRule: "empty-message",
      warning: "Please enter a message before sending.",
    };
  }

  for (const word of BLOCKED_WORDS) {
    if (containsWholeWord(normalized, word)) {
      return {
        allowed: false,
        matchedRule: word,
        warning:
          "This message contains language that is not allowed on Prominent Hearts. Please revise it before sending.",
      };
    }
  }

  for (const phrase of BLOCKED_PHRASES) {
    if (containsWholeWord(normalized, phrase)) {
      return {
        allowed: false,
        matchedRule: phrase,
        warning:
          "This message appears to contain sexual solicitation or hookup language, which is not allowed on Prominent Hearts.",
      };
    }
  }

  return { allowed: true, matchedRule: null, warning: null };
}
