// After `next build` with output: "export", Next writes prefetch segment data as nested
// folders (e.g. out/packages/__next.packages/__PAGE__.txt), but the client requests the
// flat name (out/packages/__next.packages.__PAGE__.txt). On a plain static host such as
// GitHub Pages that is a 404, so copy every nested file to its flat name as well.
import { readdirSync, statSync, copyFileSync } from "node:fs";
import { join } from "node:path";

const root = process.argv[2] || "out";
let n = 0;

function filesUnder(dir, prefix) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (statSync(p).isDirectory()) filesUnder(p, `${prefix}.${e}`);
    else { copyFileSync(p, join(base, `${prefix}.${e}`)); n++; }
  }
}

let base = root;
function walk(dir) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (!statSync(p).isDirectory()) continue;
    if (e.startsWith("__next.")) { base = dir; filesUnder(p, e); }
    else walk(p);
  }
}

walk(root);
console.log(`flatten-segments: wrote ${n} files`);
