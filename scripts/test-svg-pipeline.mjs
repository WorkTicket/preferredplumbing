import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { optimize } from "svgo";
const list = async (path) =>
  (
    await Promise.all(
      (await readdir(path, { withFileTypes: true })).map((x) =>
        x.isDirectory() ? list(join(path, x.name)) : join(path, x.name),
      ),
    )
  ).flat();
const files = (await list("public")).filter((x) => x.endsWith(".svg")).sort();
const digest = (data) => createHash("sha256").update(data).digest("hex");
for (const path of files) {
  const source = await readFile(path, "utf8");
  const output = optimize(source, { path }).data;
  console.log(`${digest(output)}  ${path}`);
}
const fixture =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><style>g > .accent[fill="red"]{stroke:blue}</style><g><rect class="accent" fill="red" width="10" height="10"/></g></svg>';
console.log(
  digest(
    optimize(fixture, { plugins: ["inlineStyles", "minifyStyles"] }).data,
  ) + "  stylesheet-fixture",
);
