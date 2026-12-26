/** Bundle/minify only distributed runtime assets, preserving readable source. */
import { build } from "rolldown";
import { writeFile, readFile, access, readdir } from "node:fs/promises";
import path from "node:path";
const root = process.argv[2];
if (!root) throw Error("Missing output directory");
const features = (await readdir(path.join(root, "features")))
  .filter((x) => x.endsWith(".mjs"))
  .map((x) => "features/" + x);
for (const name of [
  "ui.js",
  "pps-analytics.js",
  "pps-analytics-runtime-v3.mjs",
  "quote-intake.mjs",
  ...features,
]) {
  const file = path.resolve(root, name);
  await access(file);
  const before = await readFile(file, "utf8");
  const result = await build({
    input: file,
    external: ["/quote-intake.mjs", "/pps-analytics-runtime-v3.mjs", /^\/features\//],
    write: false,
    output: {
      format: name.endsWith(".mjs") ? "es" : "iife",
      minify: true,
      codeSplitting: false,
      entryFileNames: path.basename(name),
    },
  });
  if (result.output.length !== 1 || result.output[0].type !== "chunk")
    throw Error("Unexpected runtime chunks for " + name);
  const code = result.output[0].code;
  await writeFile(file, code);
  console.log(name, Buffer.byteLength(before), "→", Buffer.byteLength(code));
}
