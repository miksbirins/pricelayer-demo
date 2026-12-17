// Applies the demo seed to the working tree: deep-merges demo/seed/en.json
// into messages/en.json, copies demo/seed/files/**, and mounts PricingSection
// on the homepage. Idempotent.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const merge = (a, b) => {
  for (const [k, v] of Object.entries(b)) {
    a[k] = v && typeof v === "object" && !Array.isArray(v) ? merge(a[k] ?? {}, v) : v;
  }
  return a;
};

const enPath = path.join(root, "messages/en.json");
const en = JSON.parse(fs.readFileSync(enPath, "utf8"));
merge(en, JSON.parse(fs.readFileSync(path.join(root, "demo/seed/en.json"), "utf8")));
fs.writeFileSync(enPath, JSON.stringify(en, null, 2) + "\n");

const copy = (src, dst) => {
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) { fs.mkdirSync(d, { recursive: true }); copy(s, d); }
    else fs.copyFileSync(s, d.replace(/\.seed$/, ""));
  }
};
copy(path.join(root, "demo/seed/files"), root);

const pagePath = path.join(root, "src/app/[locale]/page.tsx");
let page = fs.readFileSync(pagePath, "utf8");
if (!page.includes("PricingSection")) {
  page = page.replace(
    'import CTABanner from "@/components/CTABanner";',
    'import CTABanner from "@/components/CTABanner";\nimport PricingSection from "@/components/PricingSection";'
  );
  page = page.replace(/(\n(\s*)<CTABanner)/, "\n$2<PricingSection />\n$1");
  fs.writeFileSync(pagePath, page);
}
console.log("Seed applied");
