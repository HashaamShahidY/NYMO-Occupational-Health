/* Wording rules from the brief, tested on the built pages (run `npm run build` first).
   1. Employers never see clinical detail: no page may say or show a manager or employer seeing notes, results or a diagnosis.
   2. Checks happen after a job offer: "pre-placement" or "post-offer", never "pre-employment", never choosing applicants.
   3. Kind, neutral words: employee, worker, manager. Nothing that suggests catching people out.
   4. "Occupational health software", never "health and safety software". SEQOHS is only ever explained, never claimed.
   5. The AI never decides, and NYMO never assesses employees or advises employers. */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
const root = join(process.cwd(), ".next", "server", "app");
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith(".html")) files.push(p); } })(root);
const text = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<(?:img|meta)[^>]*?(?:alt|content)="([^"]*)"[^>]*>/g, " $1. ").replace(/<\/(p|li|h\d|b|dd|small|div)>/g, ". ").replace(/<[^>]+>/g, " ").replace(/&#x27;|&rsquo;|’/g, "'").replace(/\s+/g, " ").replace(/(\. ?)+/g, ". ");
const RULES = [
  [/(?<!NYMO )diagnos|sick[ -]?note|\bskiv|malinger|absentee|sick leave|back to work (faster|sooner|quicker)|stopwatch|\bcatch(ing)? out\b/i, "unkind or clinical wording"],
  [/pre-?employment|screen(s|ed|ing)? out|unsuitable|applicant|candidate/i, "before-the-offer wording"],
  [/health (and|&) safety software|near me\b/i, "wrong market"],
  [/\bpatients?\b|\bprescri|weight/i, "words from another NYMO site"],
  [/SEQOHS[- ](accredited|approved|certified)(?! ?\?)|(meets?|guarantee\w*) SEQOHS/i, "accreditation claim"],
  [/(manager|employer|HR|client)s?( team)? (can |will )?(see|sees|view|views|read|reads|receive|receives) [^.]*\b(notes|test results|clinical record|health history)\b/i, "employer sees clinical detail"],
  [/(?<!does the )(we|NYMO|AI) (will )?(assess(es)? (your )?(employees|workers)|decides? whether)/i, "NYMO or the AI deciding"],
];
let bad = 0;
for (const p of files) {
  const f = relative(root, p), all = text(readFileSync(p, "utf8"));
  for (const [rule, why] of RULES) for (const m of all.matchAll(new RegExp(rule, rule.flags + "g"))) {
    const near = all.slice(Math.max(0, m.index - 50), m.index + m[0].length + 30);
    if (/never|nobody|\bnot\b|\bno\b|without/i.test(m[0])) continue; // "never see ... an employee's clinical record"
    bad++; console.error(`${f} (${why}): "${near.trim()}"`);
  }
}
console.log(`${files.length} pages checked, ${bad} problem${bad === 1 ? "" : "s"}.`);
process.exit(bad ? 1 : 0);
