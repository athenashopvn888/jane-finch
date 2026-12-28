import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

const page = read("app/native-cigarettes-jane-finch/page.tsx");
const nap = read("app/lib/nap.ts");
const sitemap = read("app/sitemap.ts");
const home = read("app/HomePage.tsx");
const footer = read("app/components/Footer.tsx");

test("native cigarettes LP keeps URL, title, H1, and canonical", () => {
  assert.match(nap, /NATIVE_CIG_LP_PATH = "\/native-cigarettes-jane-finch"/);
  assert.match(nap, /NATIVE_CIG_SEO_TITLE = "Native Cigarettes Jane Finch — 2728 Jane St Walk-In"/);
  assert.match(nap, /NATIVE_CIG_H1 = "Native Cigarettes at Jane Finch"/);
  assert.match(page, /title: \{ absolute: NATIVE_CIG_SEO_TITLE \}/);
  assert.match(page, /<h1>\{NATIVE_CIG_H1\}<\/h1>/);
  assert.match(page, /canonical: `\$\{SITE_ORIGIN\}\$\{NATIVE_CIG_LP_PATH\}`/);
});

test("native cigarettes LP adds live cards, packs-only copy, details FAQs, and JSON-LD", () => {
  assert.match(page, /getLiveMenu/);
  assert.match(page, /seen\.has\(key\)/);
  assert.match(page, /CIGARETTE/);
  assert.match(page, /\/item\/\$\{item\.slug\}/);
  assert.match(page, /NATIVE_CIG_MENU_PATH/);
  assert.match(page, /packs and cartons only/i);
  assert.match(page, /no loose or[\s\S]*single cigarette sales/i);
  assert.match(page, /tel:\$\{PHONE_INTL\}/);
  assert.match(page, /FULL_ADDRESS/);
  assert.match(page, /<details/);
  assert.match(page, /faqJsonLd\(NATIVE_CIG_FAQS\)/);
  assert.match(page, /BreadcrumbList/);
  assert.match(page, /Native Cigarettes Jane & Sheppard/);
  assert.match(nap, /Does Jane Finch Cannabis sell Native cigarette packs and cartons only, with no loose sales\?/);
  assert.match(nap, /Is the Jane & Sheppard Native cigarette counter at 2728 Jane St open 24 hours\?/);
  assert.match(nap, /Where do Jane & Sheppard shoppers see live Native cigarette prices and availability\?/);
  assert.match(nap, /Do I need to be 19\+ with photo ID to buy Native cigarette packs or cartons\?/);
  assert.match(nap, /Can I walk in or request delivery for Native cigarette packs and cartons near Jane & Sheppard\?/);
  assert.doesNotMatch(page, /24-hour delivery|24\/7 delivery|overnight delivery/i);
});

test("sitemap, homepage, and footer still link the neighbourhood LP", () => {
  assert.match(sitemap, /\$\{BASE\}\/native-cigarettes-jane-finch/);
  assert.match(sitemap, /priority: 0\.9/);
  assert.match(home, /NATIVE_CIG_LP_PATH/);
  assert.match(footer, /href="\/native-cigarettes-jane-finch"/);
});
