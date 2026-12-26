// Checks the built site: every local link, image, script and slideshow photo must exist in dist/.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const requiredPages = ["index.html", "projects.html", "experience.html"];
const failures = requiredPages
  .filter((page) => !existsSync(path.join(dist, page)))
  .map((page) => `${page}: page was not built (run \`npm run build\`)`);

const pages = existsSync(dist) ? readdirSync(dist).filter((file) => file.endsWith(".html")) : [];

for (const page of pages) {
  const html = readFileSync(path.join(dist, page), "utf8");
  for (const [, reference] of html.matchAll(/\s(?:src|href)="(\/(?!\/)[^"]*)"/g)) {
    const pathname = decodeURI(reference.split(/[?#]/)[0]);
    // GitHub Pages serves / as index.html and /projects as projects.html.
    const file = pathname === "/" ? "index.html" : path.extname(pathname) ? pathname : `${pathname}.html`;
    if (!existsSync(path.join(dist, file))) {
      failures.push(`${page}: missing local file ${reference}`);
    }
  }
}

const slideshow = readFileSync("src/scripts.ts", "utf8").matchAll(/"([^"/]+\.(?:jpe?g|png|webp|avif|svg))"/gi);
for (const [, file] of slideshow) {
  if (!existsSync(path.join(dist, "static", "coverphotos", file))) {
    failures.push(`src/scripts.ts: missing slideshow photo ${file}`);
  }
}

if (failures.length > 0) {
  console.error(`Site validation failed:\n${failures.map((failure) => `- ${failure}`).join("\n")}`);
  process.exitCode = 1;
} else {
  console.log(`Site validation passed: ${pages.length} pages and their local files are present.`);
}
