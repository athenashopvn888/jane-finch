"use client";

import { useEffect, useState } from "react";
import {
  HIDDEN_SIX_RED_LEAF_BANNER_CONFIG,
  resolveSixRedLeafBannerConfig,
  type SixRedLeafBannerConfig,
} from "./sixRedLeafBannerConfig";

const CONFIG_URL =
  "https://xiunwctdcneminuiylip.supabase.co/rest/v1/fleet_banner_config?id=eq.srl_top_banner&select=enabled,disabled_stores,href,desktop_image,mobile_image";
const CONFIG_KEY = "sb_publishable_0tzH7Rydb7yTIwRD286v1A_ouLWvOve";

export type { SixRedLeafBannerConfig };

export function useSixRedLeafBannerConfig(): SixRedLeafBannerConfig {
  const [config, setConfig] = useState<SixRedLeafBannerConfig>(HIDDEN_SIX_RED_LEAF_BANNER_CONFIG);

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
        setConfig(resolveSixRedLeafBannerConfig(rows));
      })
      .catch(() => {
        setConfig(HIDDEN_SIX_RED_LEAF_BANNER_CONFIG);
      })
      .finally(() => window.clearTimeout(timer));

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return config;
}
