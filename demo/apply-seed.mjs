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

// Each demo gets a different wrong fact, so the checks judge fresh strings
// instead of carrying Findings from an earlier demo. DEMO_VARIANT overrides.
const V = {
  brand: ["Pricelayer", "Price Layer", "Pricelayer", "PriceLayer.io", "Price-Layer", "Pricelayer", "Price Layer"],
  service: ["Monetisation Review", "Revenue Audit", "Pricing Audit", "Monetization Review", "Monetisation Audit", "Revenue Review", "Pricing Review"],
  stat: ["300+", "250+", "400+", "350+", "500+", "220+", "275+"],
  price: ["€7,500", "€8,900", "€6,500", "€9,900", "€7,900", "€10,500", "€8,500"],
  idiom: [
    "We'll knock it out of the park in two weeks, or your money back.",
    "We'll hit the ground running and wrap it up in two weeks, or your money back.",
    "It's a slam dunk: two weeks, or your money back.",
    "We'll move the needle in two weeks, or your money back.",
    "We'll go the extra mile and deliver in two weeks, or your money back.",
    "Two weeks and you're off to the races, or your money back.",
    "We'll get the ball rolling and finish in two weeks, or your money back.",
  ],
  minutes: ["45", "60", "20", "90", "15", "40", "25"],
  response: ["24 hours", "2 hours", "48 hours", "12 hours", "4 hours", "one hour", "36 hours"],
};
const day = Math.floor(Date.now() / 3.6e6); // changes every hour
// Variant 0 is the original seed, already judged in the dry runs: skip it.
const i = Number(process.env.DEMO_VARIANT ?? 1 + (day % 6));
const fill = (t) => t.replace(/\{\{(\w+)\}\}/g, (_, k) => V[k][i]);

const enPath = path.join(root, "messages/en.json");
const en = JSON.parse(fs.readFileSync(enPath, "utf8"));
merge(en, JSON.parse(fill(fs.readFileSync(path.join(root, "demo/seed/en.json"), "utf8"))));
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
console.log(`Seed applied (variant ${i})`);
