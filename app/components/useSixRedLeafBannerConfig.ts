"use client";

import { useEffect, useState } from "react";

const CONFIG_URL =
  "https://xiunwctdcneminuiylip.supabase.co/rest/v1/fleet_banner_config?id=eq.srl_top_banner&select=enabled,disabled_stores,href,desktop_image,mobile_image";
const CONFIG_KEY = "sb_publishable_0tzH7Rydb7yTIwRD286v1A_ouLWvOve";
const SRL_STORE_IDS = ["JFC", "JFC01", "jane-finch"];
const DEFAULT_HREF = "https://sixredleaf.com/delivery";

export type SixRedLeafBannerConfig = {
  visible: boolean;
  href: string;
  desktopImage: string | null;
  mobileImage: string | null;
};

const DEFAULT_CONFIG: SixRedLeafBannerConfig = {
  visible: true,
  href: DEFAULT_HREF,
  desktopImage: null,
  mobileImage: null,
};

function nonEmptyString(value: unknown): string | null {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : null;
}

export function useSixRedLeafBannerConfig(): SixRedLeafBannerConfig {
  const [config, setConfig] = useState<SixRedLeafBannerConfig>(DEFAULT_CONFIG);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 4000);

    fetch(CONFIG_URL, {
      cache: "no-store",
      headers: { apikey: CONFIG_KEY },
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((rows) => {
        const row = Array.isArray(rows) ? rows[0] : null;
        if (!row || typeof row !== "object") return;

        const record = row as {
          enabled?: unknown;
          disabled_stores?: unknown;
          href?: unknown;
          desktop_image?: unknown;
          mobile_image?: unknown;
        };
        const storeIds = new Set(SRL_STORE_IDS.map((id) => id.trim().toLowerCase()));
        const disabledStores = Array.isArray(record.disabled_stores)
          ? record.disabled_stores.map((entry) => String(entry).trim().toLowerCase())
          : [];
        const disabledForStore = disabledStores.some((entry) => storeIds.has(entry));

        setConfig({
          visible: record.enabled !== false && !disabledForStore,
          href: nonEmptyString(record.href) ?? DEFAULT_HREF,
          desktopImage: nonEmptyString(record.desktop_image),
          mobileImage: nonEmptyString(record.mobile_image),
        });
      })
      .catch(() => {})
      .finally(() => window.clearTimeout(timer));

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return config;
}
