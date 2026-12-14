// One sentence, blurted in the first panicked second: the excuse is
// revealed inside the line, and it will happen again tomorrow morning.
const excuse =
  "Sorry, my elevator stops at every floor so my neighbor's dog can " +
  "press its own button, and today it picked the basement twice, " +
  "so I have technically arrived at work, just underground.";

function checkLine(line: string): string {
  const trimmed = line.trim();
  if (trimmed.includes("\n")) throw new Error("must be one line");
  if (/\s{2,}/.test(trimmed)) throw new Error("collapsed whitespace");
  const sentences = trimmed.split(/[.!?]+/).filter(Boolean);
  if (sentences.length !== 1) throw new Error("must be one sentence");
  if (!trimmed.endsWith("underground.")) {
    throw new Error("punchline must land on the last word");
  }
  const readBack = trimmed.split(" ").join(" ");
  if (readBack !== trimmed) throw new Error("read-back mismatch");
  return trimmed;
}

console.log(checkLine(excuse));
