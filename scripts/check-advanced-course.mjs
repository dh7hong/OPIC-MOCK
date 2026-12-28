/**
 * Checks the Advanced Full Course's lesson files: counts, sentence and answer
 * lengths, languages in the right places, and nothing repeated.
 *
 *     node scripts/check-advanced-course.mjs            # all 36 lessons
 *     node scripts/check-advanced-course.mjs 1 2 3      # only these
 */
import { existsSync } from "node:fs";
import { pathToFileURL } from "node:url";
import path from "node:path";

const DIR = path.resolve(import.meta.dirname, "../lib/learn/advanced");
const asked = process.argv.slice(2).map(Number);
const numbers = asked.length ? asked : Array.from({ length: 36 }, (_, i) => i + 1);
const MOCKS = new Set([32, 35]);
const HANGUL = /[가-힣]/;
const words = (s) => s.split(/\s+/).filter(Boolean).length;

const problems = [];
const seen = new Map(); // English sentence -> where, across the whole course

for (const n of numbers) {
  const file = path.join(DIR, `lesson-${String(n).padStart(2, "0")}.ts`);
  const bad = (m) => problems.push(`lesson ${n}: ${m}`);
  if (!existsSync(file)) {
    bad("file is missing");
    continue;
  }
  const l = (await import(pathToFileURL(file).href)).default;

  const count = (name, list, want) => {
    if (list?.length !== want) bad(`${name}: expected ${want}, found ${list?.length}`);
  };
  count("board", l.board, 5);
  count("build", l.build, 3);
  count("change", l.change, 10);
  count("translate", l.translate, 15);
  count("listening", l.listening, 5);
  count("conversation", l.conversation, 10);
  count("speaking", l.speaking, 2);
  count("mistakes", l.mistakes, 8);
  count("challenge.translate", l.challenge?.translate, 5);
  count("challenge.converse", l.challenge?.converse, 2);
  count("homework", l.homework, 4);
  if (MOCKS.has(n)) count("mock", l.mock?.questions, 15);
  else if (l.mock) bad("has a mock exam but should not");

  const ko = (where, s) => {
    if (!s?.trim() || !HANGUL.test(s)) bad(`${where}: expected Korean, got "${s}"`);
  };
  const en = (where, s, min, max) => {
    if (!s?.trim() || HANGUL.test(s)) return bad(`${where}: expected English, got "${s}"`);
    const w = words(s);
    if (w < min || w > max) bad(`${where}: ${w} words, expected ${min}-${max}: "${s.slice(0, 60)}"`);
  };
  const once = (where, s) => {
    const key = s.toLowerCase().replace(/[^a-z0-9 ]/g, "");
    if (seen.has(key)) bad(`${where} repeats ${seen.get(key)}: "${s.slice(0, 60)}"`);
    seen.set(key, `lesson ${n} ${where}`);
  };

  for (const f of ["titleKo", "objectiveKo", "grammarNote"]) ko(f, l[f]);
  for (const f of ["title", "objective"]) en(f, l[f], 1, 30);
  if (l.grammarNote.length < 120) bad("grammarNote is too short");
  l.board.forEach((b, i) => (ko(`board ${i + 1}`, b.ko), en(`board ${i + 1}`, b.en, 9, 30), once(`board ${i + 1}`, b.en), b.pattern.includes("[...]") || bad(`board ${i + 1}: pattern has no [...]`)));
  l.build.forEach((s, i) => en(`build ${i + 1}`, s, 4, 45));
  for (const [name, list, min, max] of [["change", l.change, 9, 30], ["translate", l.translate, 9, 32], ["listening", l.listening, 14, 36], ["challenge.translate", l.challenge.translate, 20, 48]])
    list.forEach(([k, e], i) => (ko(`${name} ${i + 1}`, k), en(`${name} ${i + 1}`, e, min, max), once(`${name} ${i + 1}`, e)));
  for (const [name, list, min, max] of [["conversation", l.conversation, 22, 75], ["speaking", l.speaking, 150, 260], ["challenge.converse", l.challenge.converse, 60, 130], ["mock", l.mock?.questions ?? [], 60, 230]])
    list.forEach(([q, a], i) => (en(`${name} ${i + 1} question`, q, 4, 75), en(`${name} ${i + 1} answer`, a, min, max), once(`${name} ${i + 1} question`, q)));
  l.mistakes.forEach(([w, c, x], i) => {
    en(`mistake ${i + 1}`, w, 4, 35);
    en(`mistake ${i + 1} correct`, c, 4, 35);
    ko(`mistake ${i + 1} explanation`, x);
    if (w === c) bad(`mistake ${i + 1}: wrong and correct are the same`);
    once(`mistake ${i + 1}`, w);
  });
  l.homework.forEach((h, i) => ko(`homework ${i + 1}`, h));
}

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} problem(s) in ${numbers.length} lesson(s).`);
  process.exit(1);
}
console.log(`${numbers.length} lesson(s) OK.`);
