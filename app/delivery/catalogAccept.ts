/**
 * Delivery catalog acceptance for this store.
 * The catalog store id is JFC (fleet code JFC01).
 * Version ids and import timestamps are not store signals.
 * Any non-empty list of well-formed, priced products for this store is the menu.
 * A count floor of 50 was rejecting the live 49-product catalog.
 */

export const DELIVERY_CATALOG_STORE_ID = "JFC";

export type PricedDeliveryProduct = {
  publicProductId: string;
  name: string;
  tier: string;
  images: unknown[];
  priceOptions: unknown[];
};

export type SavedDeliveryMenu = { products: PricedDeliveryProduct[] };

export type DeliveryMenuSource = "live" | "saved" | "snapshot";

export type DeliveryMenuRead = {
  products: PricedDeliveryProduct[];
  live: boolean;
  saved: SavedDeliveryMenu | null;
  source: DeliveryMenuSource;
};

/** Priced rows the menu can render. Same shape checks the loader already used, plus a price list. */
export function validPricedProducts(raw: unknown): PricedDeliveryProduct[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((entry): entry is PricedDeliveryProduct => {
    if (!entry || typeof entry !== "object") return false;
    const product = entry as PricedDeliveryProduct;
    return typeof product.publicProductId === "string"
      && product.publicProductId.length > 0
      && typeof product.name === "string"
      && product.name.trim().length > 0
      && typeof product.tier === "string"
      && product.tier.length > 0
      && Array.isArray(product.images)
      && Array.isArray(product.priceOptions)
      && product.priceOptions.length > 0;
  });
}

function usableSaved(saved: SavedDeliveryMenu | null): SavedDeliveryMenu | null {
  return saved && saved.products.length > 0 ? saved : null;
}

/**
 * One catalog response decides the menu.
 * A bad response keeps the previous menu. The caller serves the shipped snapshot
 * when this process has never stored one.
 */
export function resolveDeliveryCatalog(input: {
  status: number;
  data: Record<string, unknown> | null;
  storeId: string;
  saved: SavedDeliveryMenu | null;
}): { products: PricedDeliveryProduct[] | null; live: boolean; saved: SavedDeliveryMenu | null } {
  const saved = usableSaved(input.saved);
  const fallback = () => (
    saved
      ? { products: saved.products, live: true, saved }
      : { products: null, live: false, saved: null }
  );
  const { status, data, storeId } = input;
  if (!data || typeof data !== "object" || Array.isArray(data)) return fallback();
  if (data.code === "STORE_NOT_FOUND" || status < 200 || status >= 300 || data.ok === false) return fallback();
  if (data.storeId !== storeId) return fallback();
  const products = validPricedProducts(data.products);
  if (products.length === 0) return fallback();
  const next: SavedDeliveryMenu = { products };
  return { products, live: true, saved: next };
}

/** Browser payload from /api/delivery-catalog. Null keeps the menu already on the page. */
export function productsFromCatalogPayload(payload: unknown, storeId = DELIVERY_CATALOG_STORE_ID): PricedDeliveryProduct[] | null {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return null;
  const decided = resolveDeliveryCatalog({
    status: 200,
    data: payload as Record<string, unknown>,
    storeId,
    saved: null,
  });
  return decided.live ? decided.products : null;
}

/**
 * Fetch wrapper. A thrown request, a non-200, bad JSON, or an unusable payload
 * serves the in-process menu, then the shipped snapshot.
 */
export async function readDeliveryMenu(input: {
  load: () => Promise<{ status: number; body: string }>;
  storeId: string;
  saved: SavedDeliveryMenu | null;
  snapshot: PricedDeliveryProduct[];
}): Promise<DeliveryMenuRead> {
  const saved = usableSaved(input.saved);
  let status = 0;
  let data: Record<string, unknown> | null = null;
  try {
    const loaded = await input.load();
    status = loaded.status;
    try {
      const parsed: unknown = JSON.parse(loaded.body);
      data = parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? parsed as Record<string, unknown>
        : null;
    } catch {
      data = null;
    }
  } catch {
    status = 0;
    data = null;
  }
  const decided = resolveDeliveryCatalog({ status, data, storeId: input.storeId, saved });
  if (decided.products && decided.saved && decided.saved !== saved) {
    return { products: decided.products, live: true, saved: decided.saved, source: "live" };
  }
  if (decided.products && saved) {
    return { products: decided.products, live: true, saved, source: "saved" };
  }
  return { products: input.snapshot, live: false, saved, source: "snapshot" };
}
