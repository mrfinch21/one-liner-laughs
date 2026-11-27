import { mkdirSync, writeFileSync } from "node:fs";

// One-liner: the AI's confidence survives only because nobody
// challenges it out loud — the expected technical answer turns into
// a social one. Setup asks why; the payoff is the reason.
const JOKE =
  "I asked my AI why it's always so confident. It said, 'Because no one has ever fact-checked me out loud.'";

// The sealed gate allows 1–200 characters of UTF-8 text, not only
// whitespace. Refuse to write an entry that would fail it, so a bad
// edit can never ship an invalid file.
if (JOKE.length < 1 || JOKE.length > 200 || JOKE.trim().length === 0) {
  throw new Error(`entry.txt gate: joke is ${JOKE.length} characters, must be 1–200`);
}
if (JOKE.includes("\n")) {
  throw new Error("entry.txt gate: joke must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(JOKE);
