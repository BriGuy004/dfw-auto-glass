// Generate public/robots.txt from scripts/robots.template.txt, substituting
// {{SITE_URL}} with the `domain` field from src/config/site.ts. Runs as a
// prebuild step so the file is always in sync with siteConfig.
//
// We read site.ts as text and regex-extract the domain value to avoid pulling
// in a TS loader for a one-line read.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

const siteConfigPath = resolve(ROOT, "src/config/site.ts");
const templatePath = resolve(ROOT, "scripts/robots.template.txt");
const outputPath = resolve(ROOT, "public/robots.txt");

const siteConfigText = readFileSync(siteConfigPath, "utf8");
const domainMatch = siteConfigText.match(/domain:\s*['"]([^'"]+)['"]/);
if (!domainMatch) {
  console.error(
    `[generate-robots] Could not extract \`domain\` field from ${siteConfigPath}. ` +
      `Expected a line like: domain: 'https://example.com',`,
  );
  process.exit(1);
}
const siteUrl = domainMatch[1];

const template = readFileSync(templatePath, "utf8");
const output = template.replaceAll("{{SITE_URL}}", siteUrl);

writeFileSync(outputPath, output);
console.log(`[generate-robots] Wrote ${outputPath} with SITE_URL=${siteUrl}`);
