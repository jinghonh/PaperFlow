import { build } from "esbuild";
import { copyFileSync, readFileSync, readdirSync, writeFileSync } from "node:fs";

const outdir = "../deployments/desktop/static/assets";
const { metafile } = await build({
  entryPoints: ["components.js"], bundle: true, minify: true, metafile: true,
  target: "es2020", globalName: "PaperUI", format: "iife", outdir,
  legalComments: "inline"
});
const packages = new Set(Object.keys(metafile.inputs)
  .map(file => file.match(/^node_modules\/((?:@[^/]+\/)?[^/]+)/)?.[1]).filter(Boolean));
for (const family of ["dm-sans", "lora"]) {
  const pkg = "@fontsource-variable/" + family;
  packages.add(pkg);
  copyFileSync("node_modules/" + pkg + "/files/" + family + "-latin-wght-normal.woff2", outdir + "/" + family + ".woff2");
}
const notices = [...packages].sort().map(pkg => {
  const dir = "node_modules/" + pkg + "/";
  const license = readdirSync(dir).find(name => /^license(\.md|\.txt)?$/i.test(name));
  if (!license) throw new Error("Check license for " + pkg);
  return pkg + "\n\n" + readFileSync(dir + license, "utf8").trim();
});
writeFileSync(outdir + "/components-licenses.txt", notices.join("\n\n-----\n\n") + "\n");
