import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  productsFromCatalogPayload,
  readDeliveryMenu,
  resolveDeliveryCatalog,
  type SavedDeliveryMenu,
} from "../app/delivery/catalogAccept.ts";

const STORE = "JFC";

function product(id: string) {
  return {
    publicProductId: id,
    name: `Strain ${id}`,
    tier: "Exotics",
    images: [`/delivery-products/${id}.webp`],
    priceOptions: [{ key: "weight_28g", label: "28g", price: 100 }],
  };
}

function catalog(count: number, extra: Record<string, unknown> = {}) {
  return {
    ok: true,
    storeId: STORE,
    versionId: "fl-20261125000032-203af103",
    importedAt: "2026-11-25T00:00:13.239Z",
    products: Array.from({ length: count }, (_, index) => product(`p${index + 1}`)),
    ...extra,
  };
}

const snapshot = [product("snapshot-a"), product("snapshot-b")];

test("a 49-product same-store catalog is the live menu", () => {
  const decided = resolveDeliveryCatalog({ status: 200, data: catalog(49), storeId: STORE, saved: null });
  assert.equal(decided.live, true);
  assert.equal(decided.products?.length, 49);
  assert.equal(decided.saved?.products[0]?.publicProductId, "p1");
  assert.equal(productsFromCatalogPayload(catalog(49))?.length, 49);
});

test("a failed fetch serves the last good menu, then the shipped snapshot", async () => {
  const live = await readDeliveryMenu({
    storeId: STORE,
    saved: null,
    snapshot,
    load: async () => ({ status: 200, body: JSON.stringify(catalog(49)) }),
  });
  assert.equal(live.source, "live");
  assert.equal(live.products.length, 49);

  const kept = await readDeliveryMenu({
    storeId: STORE,
    saved: live.saved,
    snapshot,
    load: async () => {
      throw new Error("network");
    },
  });
  assert.equal(kept.source, "saved");
  assert.equal(kept.live, true);
  assert.equal(kept.products.length, 49);
  assert.equal(kept.products[0]?.publicProductId, "p1");
  assert.equal(kept.saved, live.saved);

  const cold = await readDeliveryMenu({
    storeId: STORE,
    saved: null,
    snapshot,
    load: async () => {
      throw new Error("network");
    },
  });
  assert.equal(cold.source, "snapshot");
  assert.equal(cold.live, false);
  assert.deepEqual(cold.products.map((item) => item.publicProductId), ["snapshot-a", "snapshot-b"]);
});

test("a wrong store, an empty list, or a bad payload does not replace the last menu", () => {
  const first = resolveDeliveryCatalog({ status: 200, data: catalog(49), storeId: STORE, saved: null });
  const saved = first.saved as SavedDeliveryMenu;
  const wrongStore = resolveDeliveryCatalog({
    status: 200,
    data: { ok: true, storeId: "OTHER", products: [product("other-store")] },
    storeId: STORE,
    saved,
  });
  assert.equal(wrongStore.products?.length, 49);
  assert.ok(wrongStore.products?.every((item) => item.publicProductId !== "other-store"));
  assert.equal(wrongStore.saved, saved);

  const empty = resolveDeliveryCatalog({
    status: 200,
    data: { ok: true, storeId: STORE, products: [] },
    storeId: STORE,
    saved,
  });
  assert.equal(empty.products?.length, 49);

  const broken = resolveDeliveryCatalog({ status: 200, data: null, storeId: STORE, saved });
  assert.equal(broken.products?.length, 49);

  const httpError = resolveDeliveryCatalog({ status: 502, data: { ok: false }, storeId: STORE, saved });
  assert.equal(httpError.saved, saved);

  const coldWrongStore = resolveDeliveryCatalog({
    status: 200,
    data: { ok: true, storeId: "OTHER", products: [product("other-store")] },
    storeId: STORE,
    saved: null,
  });
  assert.equal(coldWrongStore.products, null);
  assert.equal(coldWrongStore.live, false);
  assert.equal(productsFromCatalogPayload({ ok: true, storeId: "OTHER", products: [product("other-store")] }), null);
});

test("the delivery loader no longer rejects a catalog under 50 products", () => {
  const loader = readFileSync(new URL("../app/delivery/liveCatalog.ts", import.meta.url), "utf8");
  const client = readFileSync(new URL("../app/delivery/DeliveryCatalog.tsx", import.meta.url), "utf8");
  const gate = readFileSync(new URL("../app/delivery/catalogAccept.ts", import.meta.url), "utf8");
  const src = `${loader}\n${client}\n${gate}`;
  assert.doesNotMatch(src, /length >= 50|MIN_PRODUCTS/);
  assert.match(loader, /__jfcDeliveryLastGood/);
  assert.match(loader, /serving the last good menu/);
  assert.match(loader, /using bundled menu/);
  assert.match(loader, /revalidate: 300/);
  assert.match(loader, /AbortSignal\.timeout\(8000\)/);
  assert.match(loader, /milestone-1-demo\.vercel\.app\/api\/catalog\?store=JFC/);
  assert.match(gate, /data\.storeId !== storeId/);
  assert.match(client, /productsFromCatalogPayload/);
});
