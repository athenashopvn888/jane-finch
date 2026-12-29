export const SRL_STORE_IDS = ["JFC", "JFC01", "jane-finch"];
export const DEFAULT_HREF = "https://sixredleaf.com/delivery";

export type SixRedLeafBannerConfig = {
  visible: boolean;
  href: string;
  desktopImage: string | null;
  mobileImage: string | null;
};

export const HIDDEN_SIX_RED_LEAF_BANNER_CONFIG: SixRedLeafBannerConfig = {
  visible: false,
  href: DEFAULT_HREF,
  desktopImage: null,
  mobileImage: null,
};

function nonEmptyString(value: unknown): string | null {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : null;
}

export function resolveSixRedLeafBannerConfig(rows: unknown): SixRedLeafBannerConfig {
  const row = Array.isArray(rows) ? rows[0] : null;
  if (!row || typeof row !== "object") return HIDDEN_SIX_RED_LEAF_BANNER_CONFIG;

  const record = row as {
    enabled?: unknown;
    disabled_stores?: unknown;
    href?: unknown;
    desktop_image?: unknown;
    mobile_image?: unknown;
  };

  const href = nonEmptyString(record.href) ?? DEFAULT_HREF;
  const desktopImage = nonEmptyString(record.desktop_image);
  const mobileImage = nonEmptyString(record.mobile_image);

  if (record.enabled !== true) {
    return {
      visible: false,
      href,
      desktopImage,
      mobileImage,
    };
  }

  const storeIds = new Set(SRL_STORE_IDS.map((id) => id.trim().toLowerCase()));
  const disabledStores = Array.isArray(record.disabled_stores)
    ? record.disabled_stores.map((entry) => String(entry).trim().toLowerCase())
    : [];
  const disabledForStore = disabledStores.some((entry) => storeIds.has(entry));

  return {
    visible: !disabledForStore,
    href,
    desktopImage,
    mobileImage,
  };
}
