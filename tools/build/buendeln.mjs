// Hilfsskript für buendeln.py: verkettet die Quelldateien und minimiert sie mit esbuild.
import { transform } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const [root, json] = process.argv.slice(2);
for (const b of JSON.parse(json)) {
  const text = b.quellen.map((q) => readFileSync(join(root, q), "utf8")).join(b.art === "js" ? "\n;\n" : "\n");
  const r = await transform(text, { loader: b.art, minify: true, legalComments: "none", target: "es2019" });
  writeFileSync(join(root, b.out), r.code);
}
