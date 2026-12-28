import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const banner = readFileSync(new URL("../app/components/SixRedLeafTopBanner.tsx", import.meta.url), "utf8");
const bannerConfig = readFileSync(new URL("../app/components/useSixRedLeafBannerConfig.ts", import.meta.url), "utf8");
const navbar = readFileSync(new URL("../app/components/Navbar.tsx", import.meta.url), "utf8");
const deliveryCatalog = readFileSync(new URL("../app/delivery/DeliveryCatalog.tsx", import.meta.url), "utf8");

test("SixRedLeaf banner stays mounted below the store nav and on the delivery catalog", () => {
  const navClose = navbar.indexOf("</nav>");
  const bannerMount = navbar.indexOf("<SixRedLeafTopBanner />");
  assert.ok(navClose >= 0, "Navbar must keep the store menu navigator");
  assert.ok(bannerMount > navClose, "sponsored banner must render below the store menu navigator");
  assert.match(deliveryCatalog, /<SixRedLeafTopBanner \/>/);
});

test("SixRedLeaf banner keeps TV hiding and wires the fleet config hook before any early return", () => {
  const hookCall = banner.indexOf("const srl = useSixRedLeafBannerConfig();");
  const tvReturn = banner.indexOf("if (isTvBoardPath(pathname)) return null;");
  const hiddenReturn = banner.indexOf("if (!srl.visible) return null;");

  assert.ok(hookCall >= 0, "banner must call useSixRedLeafBannerConfig");
  assert.ok(tvReturn > hookCall, "TV hiding must stay after the config hook");
  assert.ok(hiddenReturn > hookCall, "config hide must stay after the config hook");
  assert.match(banner, /pathname === "\/tv"/);
  assert.match(banner, /pathname === "\/tv2"/);
  assert.match(banner, /pathname\.startsWith\("\/tv\/"\)/);
  assert.match(banner, /pathname\.startsWith\("\/tv2\/"\)/);
  assert.match(banner, /href=\{srl\.href\}/);
  assert.match(banner, /srl\.desktopImage \?\? DESKTOP_SRC/);
  assert.match(banner, /srl\.mobileImage \?\? MOBILE_SRC/);
  assert.match(banner, /rel="sponsored noopener noreferrer"/);
});

test("SixRedLeaf banner config fails open to the default delivery URL", () => {
  assert.match(bannerConfig, /"use client";/);
  assert.match(
    bannerConfig,
    /https:\/\/xiunwctdcneminuiylip\.supabase\.co\/rest\/v1\/fleet_banner_config\?id=eq\.srl_top_banner&select=enabled,disabled_stores,href,desktop_image,mobile_image/,
  );
  assert.match(bannerConfig, /sb_publishable_0tzH7Rydb7yTIwRD286v1A_ouLWvOve/);
  assert.match(bannerConfig, /\["JFC", "JFC01", "jane-finch"\]/);
  assert.match(bannerConfig, /https:\/\/sixredleaf\.com\/delivery/);
  assert.match(bannerConfig, /visible: true/);
  assert.match(bannerConfig, /href: DEFAULT_HREF/);
  assert.match(bannerConfig, /desktopImage: null/);
  assert.match(bannerConfig, /mobileImage: null/);
  assert.match(bannerConfig, /cache: "no-store"/);
  assert.match(bannerConfig, /headers: \{ apikey: CONFIG_KEY \}/);
  assert.match(bannerConfig, /signal: controller\.signal/);
  assert.match(bannerConfig, /4000/);
  assert.match(bannerConfig, /record\.enabled !== false/);
});
