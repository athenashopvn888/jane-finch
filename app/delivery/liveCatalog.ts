import menu from "./delivery-menu.json";
import type { Product } from "./DeliveryCatalog";
import {
  DELIVERY_CATALOG_STORE_ID,
  readDeliveryMenu,
  type PricedDeliveryProduct,
  type SavedDeliveryMenu,
} from "./catalogAccept";

const CATALOG_URL = "https://milestone-1-demo.vercel.app/api/catalog?store=JFC";

const bundledProducts = menu.products as Product[];

export type DeliveryCatalogResult = {
  products: Product[];
  live: boolean;
};

const memory = globalThis as typeof globalThis & { __jfcDeliveryLastGood?: SavedDeliveryMenu };

export function resetDeliveryCatalogCache(): void {
  memory.__jfcDeliveryLastGood = undefined;
}

function readSaved(): SavedDeliveryMenu | null {
  const saved = memory.__jfcDeliveryLastGood;
  return saved && saved.products.length > 0 ? saved : null;
}

function commit(saved: SavedDeliveryMenu | null) {
  if (saved && saved.products.length > 0) memory.__jfcDeliveryLastGood = saved;
}

/**
 * Server fetch sends no Origin header, so the catalog apex-Origin allowlist does not apply.
 * Browsers on https://janefinchcannabis.ca still get 403 if they call the catalog host directly.
 * A non-empty, well-formed, same-store priced catalog is the menu.
 * A later failed read serves the last good menu from this process, then the shipped snapshot.
 */
export async function getDeliveryProducts(): Promise<DeliveryCatalogResult> {
  const saved = readSaved();
  const outcome = await readDeliveryMenu({
    storeId: DELIVERY_CATALOG_STORE_ID,
    saved,
    snapshot: bundledProducts as PricedDeliveryProduct[],
    load: async () => {
      const response = await fetch(CATALOG_URL, {
        next: { revalidate: 300 },
        signal: AbortSignal.timeout(8000),
      });
      return { status: response.status, body: await response.text() };
    },
  });
  if (outcome.source === "live") commit(outcome.saved);
  if (outcome.source === "saved") {
    console.warn("[delivery] catalog fetch failed; serving the last good menu.");
  } else if (outcome.source === "snapshot") {
    console.warn("[delivery] catalog unavailable; using bundled menu.");
  }
  return { products: outcome.products as Product[], live: outcome.live };
}
