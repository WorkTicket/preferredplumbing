import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
const release = process.argv[2] === "release";
const dir = release ? "dist-release" : "dist";
const astro = fileURLToPath(
  new URL("../node_modules/astro/bin/astro.mjs", import.meta.url),
);
function run(script, args, env) {
  const r = spawnSync(process.execPath, [script, ...args], {
    stdio: "inherit",
    env,
  });
  assert.equal(r.status, 0, script + " failed");
}
run(fileURLToPath(new URL("./validate-source.mjs", import.meta.url)), []);
run(astro, ["build", "--outDir", dir], {
  ...process.env,
  PREFERRED_RELEASE: release ? "1" : "0",
  ASTRO_SEO_AUDIT: "0",
  ASTRO_TELEMETRY_DISABLED: "1",
});
run(fileURLToPath(new URL("./optimize-output.mjs", import.meta.url)), [dir]);
run(fileURLToPath(new URL("./minify-runtime.mjs", import.meta.url)), [dir]);
console.log(
  release
    ? "Built dist-release. NEVER deploys."
    : "Built private preview dist (noindex, no-send).",
);
