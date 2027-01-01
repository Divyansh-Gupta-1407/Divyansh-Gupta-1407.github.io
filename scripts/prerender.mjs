// Writes the rendered page into dist/index.html, so the content needs no JavaScript.
import { readFile, rm, writeFile } from "node:fs/promises";
import { render } from "../dist-ssr/entry-server.js";

const file = "dist/index.html";
const html = await readFile(file, "utf8");
if (!html.includes("<!--app-->")) throw new Error(`No <!--app--> marker in ${file}`);
await writeFile(file, html.replace("<!--app-->", () => render()));

// Project pages of the previous site. Old links land on the work section.
for (const name of ["agentic-rag", "autograd", "collaboration-app", "commute-hub", "fraud-detection"]) {
  await writeFile(
    `dist/${name}.html`,
    `<!doctype html><html lang="en"><meta charset="utf-8"><title>Moved</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=/#work"><a href="/#work">This page has moved</a></html>\n`,
  );
}
await rm("dist-ssr", { recursive: true });
