// Post-build fixup for Next 16 static export (GitHub Pages).
//
// The exporter writes RSC segment payloads as nested directories
//   out/<route>/__next.<segment>/__PAGE__.txt
// while the client router requests the flat dotted filename
//   out/<route>/__next.<segment>.__PAGE__.txt
// which 404s (client-side prefetch/navigation falls back to full reloads
// and logs console errors). This script copies each nested payload to the
// flat path the client actually requests, keeping the originals intact.
import { readdirSync, statSync, copyFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = join(dirname(fileURLToPath(import.meta.url)), "..", "out");

/** Flatten one directory level: `__next.x/FILE.txt` → `__next.x.FILE.txt` */
function flattenLevel(dir) {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name.startsWith("__next.")) {
        const inner = readdirSync(full, { withFileTypes: true });
        for (const file of inner) {
          if (!file.isFile()) continue;
          const dest = join(dirname(full), `${entry.name}.${file.name}`);
          if (!existsSync(dest)) {
            copyFileSync(join(full, file.name), dest);
            console.log(`  flattened: ${entry.name}/${file.name}`);
          }
        }
      }
      flattenLevel(full);
    }
  }
}

if (!existsSync(outDir)) {
  console.error("out/ not found — run `next build` first");
  process.exit(1);
}
console.log("Flattening RSC segment payloads in out/ ...");
flattenLevel(outDir);
console.log("Done.");
