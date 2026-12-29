import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  DEFAULT_HREF,
  HIDDEN_SIX_RED_LEAF_BANNER_CONFIG,
  resolveSixRedLeafBannerConfig,
} from "../app/components/sixRedLeafBannerConfig.ts";

const banner = readFileSync(new URL("../app/components/SixRedLeafTopBanner.tsx", import.meta.url), "utf8");
const bannerConfig = readFileSync(new URL("../app/components/useSixRedLeafBannerConfig.ts", import.meta.url), "utf8");
const bannerResolver = readFileSync(new URL("../app/components/sixRedLeafBannerConfig.ts", import.meta.url), "utf8");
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

test("SixRedLeaf banner config fails closed until the fleet switch explicitly enables it", () => {
  assert.match(bannerConfig, /"use client";/);
  assert.match(
    bannerConfig,
    /https:\/\/xiunwctdcneminuiylip\.supabase\.co\/rest\/v1\/fleet_banner_config\?id=eq\.srl_top_banner&select=enabled,disabled_stores,href,desktop_image,mobile_image/,
  );
  assert.match(bannerConfig, /sb_publishable_0tzH7Rydb7yTIwRD286v1A_ouLWvOve/);
  assert.match(bannerResolver, /\["JFC", "JFC01", "jane-finch"\]/);
  assert.match(bannerResolver, /https:\/\/sixredleaf\.com\/delivery/);
  assert.match(bannerResolver, /visible: false/);
  assert.match(bannerResolver, /href: DEFAULT_HREF/);
  assert.match(bannerResolver, /desktopImage: null/);
  assert.match(bannerResolver, /mobileImage: null/);
  assert.match(bannerConfig, /HIDDEN_SIX_RED_LEAF_BANNER_CONFIG/);
  assert.match(bannerConfig, /cache: "no-store"/);
  assert.match(bannerConfig, /headers: \{ apikey: CONFIG_KEY \}/);
  assert.match(bannerConfig, /signal: controller\.signal/);
  assert.match(bannerConfig, /4000/);
  assert.match(bannerResolver, /record\.enabled !== true/);
  assert.doesNotMatch(bannerConfig, /visible: true/);
  assert.doesNotMatch(bannerResolver, /record\.enabled !== false/);
});

test("SixRedLeaf banner stays hidden unless config loads and explicitly enables this store", () => {
  assert.deepEqual(HIDDEN_SIX_RED_LEAF_BANNER_CONFIG, {
    visible: false,
    href: DEFAULT_HREF,
    desktopImage: null,
    mobileImage: null,
  });
  assert.equal(resolveSixRedLeafBannerConfig(null).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([null]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ href: "https://example.com" }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: false }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: "true" }]).visible, false);
  assert.equal(
    resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["JFC01"] }]).visible,
    false,
  );

  const enabled = resolveSixRedLeafBannerConfig([
    {
      enabled: true,
      disabled_stores: ["OTHER"],
      href: " https://sixredleaf.com/custom ",
      desktop_image: " https://cdn.example/desktop.webp ",
      mobile_image: " https://cdn.example/mobile.webp ",
    },
  ]);
  assert.deepEqual(enabled, {
    visible: true,
    href: "https://sixredleaf.com/custom",
    desktopImage: "https://cdn.example/desktop.webp",
    mobileImage: "https://cdn.example/mobile.webp",
  });
});
