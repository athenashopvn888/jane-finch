import { visibleFaqs } from "./siteConfig.ts";

/** Canonical NAP for Jane Finch Cannabis (JFC01). Keep schema, footer, and contact identical. */
export const SITE_ORIGIN = "https://janefinchcannabis.ca";
export const STORE_NAME = "Jane Finch Cannabis";
export const STREET_ADDRESS = "2728 Jane St";
export const CITY = "North York";
export const REGION = "ON";
export const COUNTRY = "CA";
export const POSTAL_CODE = "M3L 2G6";
export const FULL_ADDRESS = "2728 Jane St, North York, ON M3L 2G6";
export const PHONE_DISPLAY = "+1 (437) 524-9336";
export const PHONE_INTL = "+14375249336";
export const HOURS_LABEL = "Open 24 hours, 7 days";
export const HOURS_SHORT = "Open 24 Hours";
export const INTERSECTION = "Jane St & Sheppard Ave W";
export const LATITUDE = 43.7432147;
export const LONGITUDE = -79.5144564;
export const MAPS_CID_URL = "https://www.google.com/maps?cid=6991178766551029626";
export const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=2728+Jane+St,+North+York,+ON+M3L+2G6&hl=en&z=16&output=embed";

export const VISIT_PATH = "/visit";
export const OPEN_NOW_PATH = "/24-hour-dispensary-north-york";
export const OPEN_NOW_ALIAS_PATH = "/24-hour-north-york-dispensary";
export const DELIVERY_LP_PATH = "/cannabis-delivery-north-york";
export const DELIVERY_MENU_PATH = "/delivery";
export const DELIVERY_HOURS_LABEL = "Delivery 10 a.m.–10 p.m. daily";
export const DELIVERY_HOURS_SHORT = "10 a.m.–10 p.m.";
export const NATIVE_CIG_LP_PATH = "/native-cigarettes-jane-finch";
export const NATIVE_CIG_MENU_PATH = "/items/cigarettes";
export const NIC_VAPE_LP_PATH = "/nicotine-vape-north-york";
export const NIC_VAPE_MENU_PATH = "/items/vapes";

/*
 * JFC01: primary host is apex SITE_ORIGIN. www.janefinchcannabis.ca 301s to
 * apex for all paths (see next.config.ts). Do not add slash-duplicate routes
 * (keep /weed-dispensary-north-york and /24-hour-dispensary-north-york without
 * trailing-slash twins). GBP Website stays the homepage root at SITE_ORIGIN.
 */

export const HOME_SEO_TITLE = "Open 24 Hours in North York | Jane Finch Cannabis";
export const HOME_SEO_DESCRIPTION =
  "Open 24 hours, 7 days a week. For a dispensary near me in North York, visit Jane Finch Cannabis at 2728 Jane St near Jane and Sheppard. Adults 19+.";
export const HOME_H1 = "Jane Finch Cannabis — Jane and Finch Dispensary";

export const GBP_SEO_TITLE = "Cannabis Store North York — Open Now at Jane & Finch";
export const GBP_SEO_DESCRIPTION =
  "Cannabis store in North York at 2728 Jane St, Jane & Finch / Jane & Sheppard. Walk in 24 hours at Jane Finch Cannabis. Plaza parking out front. Call +1 (437) 524-9336. Adults 19+.";
export const GBP_H1 = "Cannabis Store in North York at Jane & Finch";

export const WEED_LP_PATH = "/weed-dispensary-north-york";
export const WEED_SEO_TITLE = "Weed Dispensary near me | North York — Jane Finch at Jane & Finch";
export const WEED_SEO_DESCRIPTION =
  "Weed dispensary in North York at Jane Finch Cannabis, 2728 Jane St. Jane–Finch / Jane & Sheppard walk-in owner for weed-dispensary intent. Open 24 hours. Call +1 (437) 524-9336. Adults 19+.";
export const WEED_H1 = "Weed Dispensary in North York at Jane Finch";

export const VISIT_SEO_TITLE = "Visit Jane Finch Cannabis — 2728 Jane St Walk-In Hub";
export const VISIT_SEO_DESCRIPTION =
  "How to walk in at Jane Finch Cannabis, 2728 Jane St, North York. Jane–Finch pin, hours, parking, TTC, and walk-in vs delivery. Call +1 (437) 524-9336. Adults 19+.";
export const VISIT_H1 = "Visit Jane Finch Cannabis at 2728 Jane St";

export const OPEN_NOW_SEO_TITLE = "24-Hour Jane Finch Dispensary — North York Open-Now FAQ";
export const OPEN_NOW_SEO_DESCRIPTION =
  "24 hour dispensary at Jane Finch Cannabis, 2728 Jane St, North York. Walk-in open now 24/7 at Jane–Finch / Jane & Sheppard. Delivery stays 10 a.m.–10 p.m. Call +1 (437) 524-9336. Adults 19+.";
export const OPEN_NOW_H1 = "24-Hour Jane Finch Dispensary — North York Open Now";

export const DELIVERY_SEO_TITLE = "Jane Finch Cannabis Delivery in North York — 10 a.m. to 10 p.m.";
export const DELIVERY_SEO_DESCRIPTION =
  "Cannabis delivery from Jane Finch Cannabis at 2728 Jane St, North York. LIVE ORDER 10 a.m.–10 p.m. daily — not 24-hour delivery. $60 minimum, $10 fee. Call +1 (437) 524-9336. Adults 19+.";
export const DELIVERY_H1 = "Cannabis Delivery from Jane Finch in North York";

export const NATIVE_CIG_SEO_TITLE = "Native Cigarettes Jane Finch — 2728 Jane St Walk-In";
export const NATIVE_CIG_SEO_DESCRIPTION =
  "Native cigarettes at Jane Finch Cannabis, 2728 Jane St, North York. Jane–Finch / Jane & Sheppard walk-in for the cigarette category. Adults 19+. Call +1 (437) 524-9336. Check the current menu before you travel.";
export const NATIVE_CIG_H1 = "Native Cigarettes at Jane Finch";

export const NIC_VAPE_SEO_TITLE = "Nicotine Vape North York — Jane Finch Cannabis";
export const NIC_VAPE_SEO_DESCRIPTION =
  "Nicotine vape at Jane Finch Cannabis, 2728 Jane St, North York. Dedicated nic-vape category, kept separate from THC vapes. Adults 19+. Nicotine is addictive. Call +1 (437) 524-9336.";
export const NIC_VAPE_H1 = "Nicotine Vape at Jane & Finch";

export const HOME_FAQS = [
  {
    q: "Searching for a weed store near me at Jane and Finch?",
    a: "Jane Finch Cannabis is at 2728 Jane St, North York, ON M3L 2G6, and the door is open 24 hours. Bring valid photo ID; adults 19+ only.",
  },
  {
    q: "What is Jane Finch Cannabis?",
    a: "Jane Finch Cannabis is the walk-in cannabis store at 2728 Jane St, North York, ON M3L 2G6 — the Jane and Finch dispensary at Jane St & Sheppard Ave W. This homepage is the local hub for name, address, phone, hours, and the map. Open 24 hours, 7 days. Adults 19+.",
  },
  {
    q: "Is Jane Finch Cannabis a cannabis store in North York?",
    a: "Yes. Jane Finch Cannabis is the cannabis store North York shoppers use at 2728 Jane St in the Jane–Finch corridor. Use this homepage for NAP, hours, and the map, then the North York store page or the 24-hour FAQ if you need extra walk-in or open-now detail.",
  },
  {
    q: "Is there a dispensary near me in Jane–Finch / North York?",
    a: "Yes. Jane Finch Cannabis is the walk-in dispensary at 2728 Jane St, North York, ON M3L 2G6, in the Jane & Finch / Jane & Sheppard area. Open 24 hours, 7 days.",
  },
  {
    q: "Is the dispensary near me open now?",
    a: "The Jane Street storefront is open 24 hours a day, 7 days a week, so walk-in is available any time. Delivery is separate and only runs 10 a.m. to 10 p.m.",
  },
  {
    q: "Where is the weed dispensary near Jane Finch?",
    a: "Jane Finch Cannabis is at 2728 Jane St, North York, ON M3L 2G6, on Jane Street near Sheppard Ave W. Call +1 (437) 524-9336 for directions.",
  },
  {
    q: "Is there a 24 hour dispensary in North York?",
    a: "Yes. Jane Finch Cannabis at 2728 Jane St, North York is open 24 hours a day, 7 days a week. Walk in anytime — no appointment needed.",
  },
  {
    q: "What is the cheapest weed at Jane Finch Cannabis?",
    a: "Start with the Budget Weed collection, then compare the product information presented with each selection.",
  },
] as const;

/** Neighbourhood owner FAQ for /weed-dispensary-north-york — not a GBP field edit. */
export const WEED_FAQS = [
  {
    q: "Is Jane Finch Cannabis a weed dispensary in North York?",
    a: "Yes. Jane Finch Cannabis is the weed dispensary at 2728 Jane St, North York, ON M3L 2G6 — Jane St & Sheppard Ave W in the Jane–Finch corridor. This page owns weed-dispensary intent for Jane Finch / North York.",
  },
  {
    q: "Where is the weed dispensary near Jane Finch?",
    a: "The walk-in counter is 2728 Jane St, North York, at Jane St & Sheppard Ave W. Plaza parking is in front. Call +1 (437) 524-9336 if you want the pin confirmed before you travel.",
  },
  {
    q: "Does this weed dispensary page replace the visit hub or the 24-hour FAQ?",
    a: "No. This page owns broad weed-dispensary intent. Arrival, parking, and TTC stay on the visit hub. Open-now hours stay on the 24-hour FAQ. Delivery, Native cigarettes, and nicotine vapes have their own neighbourhood pages.",
  },
  {
    q: "Is the Jane Finch weed dispensary open 24 hours?",
    a: "Yes. Walk-in at 2728 Jane St is open 24 hours, 7 days. Delivery is a separate 10 a.m. to 10 p.m. courier and does not change this address.",
  },
  {
    q: "Can I walk in for flower, Native cigarettes, or nicotine vapes?",
    a: "Yes, when those categories are listed. Use the five flower-tier pages, the Jane Finch Native cigarettes page, or the North York nicotine vape page, then confirm the live menu. Adults 19+.",
  },
  {
    q: "Are you near Jane and Sheppard?",
    a: "Yes. The storefront is at Jane St & Sheppard Ave W. Plaza parking is in front of the store.",
  },
  {
    q: "What does weed mean compared with cannabis?",
    a: "Weed is casual everyday terminology. Cannabis is the broader term.",
  },
  {
    q: "What is cannabis flower?",
    a: "Flower is dried cannabis flower. Bud is a common informal term for the same category.",
  },
  {
    q: "Can I confirm a particular item before visiting?",
    a: "Yes. Call +1 (437) 524-9336 if you are making a special trip for something specific.",
  },
  {
    q: "Do I need to be 19+?",
    a: "Yes. Jane Finch Cannabis is for adults 19+.",
  },
] as const;

export const VISIT_FAQS = [
  {
    q: "Is there a cannabis store in North York near Jane and Finch?",
    a: "Yes. Jane Finch Cannabis is the cannabis store at 2728 Jane St, North York, ON M3L 2G6 — Jane Street near Sheppard Ave W, in the Jane–Finch corridor.",
  },
  {
    q: "Do I walk in or order delivery for a near-me search?",
    a: "Most “dispensary near me” searches want the counter. Walk in at 2728 Jane St any hour. Delivery is a separate 10 a.m.–10 p.m. menu and does not change the store address.",
  },
  {
    q: "Is Jane Finch Cannabis open 24 hours?",
    a: "Yes. The walk-in store is open 24 hours, 7 days. Bring valid government photo ID. Adults 19+ only.",
  },
  {
    q: "Where do I park or take transit?",
    a: "Plaza parking is in front of the store. TTC buses run Jane Street and nearby Finch Avenue. Call +1 (437) 524-9336 if you need the pin confirmed before you travel.",
  },
] as const;

/** B09 FAQPage entities — visible on /24-hour-dispensary-north-york only. Hours match GBP / layout CannabisStore 00:00–24:00. */
export const OPEN_NOW_FAQS = [
  {
    q: "Is there a 24 hour dispensary in North York?",
    a: "Yes. Jane Finch Cannabis at 2728 Jane St, North York is a 24 hour dispensary. The walk-in counter is open 24 hours a day, 7 days a week. No appointment.",
  },
  {
    q: "Is Jane Finch Cannabis a 24/7 dispensary near me?",
    a: "If you are around Jane–Finch, Jane & Sheppard, or elsewhere in North York looking for a 24/7 dispensary near me, walk in at 2728 Jane St any hour. Delivery is not 24/7 — it runs 10 a.m. to 10 p.m.",
  },
  {
    q: "Is the dispensary near me open now in North York?",
    a: "Walk-in is open now at any hour. Jane Finch Cannabis does not close overnight. Call +1 (437) 524-9336 if you want the pin confirmed before you travel.",
  },
  {
    q: "Is this a cannabis store in North York that stays open 24 hours?",
    a: "Yes. Jane Finch Cannabis is the cannabis store at 2728 Jane St in the Jane–Finch / Jane & Sheppard area of North York, and the counter is open 24 hours, 7 days.",
  },
  {
    q: "Do I need an appointment for a late-night walk-in?",
    a: "No. Adults 19+ with valid government photo ID can walk in any hour. Use the visit hub for parking and transit, then come to 2728 Jane St.",
  },
  {
    q: "Is the Jane–Finch / Jane & Sheppard counter open at 2 a.m.?",
    a: "Yes. Walk-in at 2728 Jane St stays open overnight. Jane Finch Cannabis is a 24 hour dispensary in North York. That clock is for the Jane Street counter only.",
  },
  {
    q: "Is 24-hour for walk-in or for Jane Finch delivery?",
    a: "24-hour is walk-in only. Delivery ordering runs 10 a.m. to 10 p.m. daily and is not a 24-hour courier. Use the North York delivery page for courier hours.",
  },
  {
    q: "Can I walk in 24 hours for Native cigarettes or nicotine vapes?",
    a: "Yes, when those categories are listed. The 24-hour clock is the Jane Street walk-in. Use the Jane Finch Native cigarettes page or the North York nicotine vape page for the category path, then confirm the live menu.",
  },
] as const;

/** Wave 2 delivery FAQPage — neighbourhood owner for Jane Finch / North York courier intent. Walk-in 24h stays on /visit and the 24-hour FAQ. */
export const DELIVERY_FAQS = [
  {
    q: "Does Jane Finch Cannabis deliver cannabis in North York?",
    a: "Yes. Jane Finch Cannabis dispatches cannabis delivery from 2728 Jane St in the Jane–Finch / Jane & Sheppard area of North York. The dispatcher confirms whether your address is in range. Adults 19+.",
  },
  {
    q: "What hours does Jane Finch Cannabis delivery run?",
    a: "Delivery ordering runs daily from 10 a.m. to 10 p.m. That window is on the delivery menu as 10:00 a.m.–10:00 p.m. It is not overnight and not 24/7.",
  },
  {
    q: "Is Jane Finch delivery open 24 hours like the walk-in store?",
    a: "No. The Jane Street counter at 2728 Jane St is open 24 hours, 7 days. Delivery is a separate courier service and only runs 10 a.m. to 10 p.m. A 24-hour search is for walk-in, not a 24-hour courier.",
  },
  {
    q: "How do I place a Jane Finch Cannabis delivery order?",
    a: "Open the delivery menu, note the items you want, then use LIVE ORDER to connect with the Jane Finch Cannabis dispatcher. New customers complete ID review in Web Chat. The dispatcher confirms availability, the $60 product minimum, the $10 fee, and drop-off details.",
  },
  {
    q: "Where is Jane Finch Cannabis delivery dispatched from?",
    a: "Orders leave the walk-in store at 2728 Jane St, North York, ON M3L 2G6 — Jane St & Sheppard Ave W. This is not a second North York counter. Call +1 (437) 524-9336 if you need the pin confirmed.",
  },
  {
    q: "Which Jane–Finch and North York areas can request delivery?",
    a: "A practical planning area is about 50 km from Jane Street and Finch Avenue, including Jane–Finch, Jane & Sheppard, North York, Toronto, Vaughan, Etobicoke, Brampton, and Mississauga. The dispatcher confirms the destination for each request. Longer trips are not guaranteed.",
  },
  {
    q: "What is the Jane Finch Cannabis delivery minimum and fee?",
    a: "Site terms are a $60 product minimum and a $10 delivery fee. Eligibility, stock, and timing are confirmed by the dispatcher before checkout. Adults 19+ with valid government photo ID.",
  },
] as const;

/** Wave 3 Native cigarettes FAQPage — Jane Finch / Jane & Sheppard neighbourhood owner. Menu truth stays on /items/cigarettes. */
export const NATIVE_CIG_FAQS = [
  {
    q: "Does Jane Finch Cannabis sell Native cigarettes?",
    a: "Yes. Jane Finch Cannabis lists Native cigarettes and other smoke items in the cigarette category. Open the current cigarette menu, then walk in at 2728 Jane St, North York. Brands and carton notes can change. Adults 19+.",
  },
  {
    q: "Where do I buy Native cigarettes in Jane Finch / North York?",
    a: "The walk-in counter is Jane Finch Cannabis at 2728 Jane St, North York, ON M3L 2G6 — Jane St & Sheppard Ave W in the Jane–Finch corridor. Call +1 (437) 524-9336 if one listing is the reason for the trip.",
  },
  {
    q: "Are listed cigarette brands or $25 cartons guaranteed?",
    a: "No. The cigarette category may show carton-style listings and brand names such as Canadian Lights, Canadian Full, BB Lights, or Canadian Classics Silver when they are posted. Confirm today’s names and prices on the live menu or with staff.",
  },
  {
    q: "Is this a medical or #1 Native cigarettes page?",
    a: "No. This is a retail neighbourhood page for adults 19+ at the Jane Finch counter. It does not make medical claims, rank the store, or invent reviews. Tobacco and nicotine products are addictive.",
  },
  {
    q: "Do nicotine pouches or grabba have their own Jane Finch landing pages?",
    a: "Not on this wave. When pouches or grabba are listed, they appear on the cigarette category menu. This page owns Native cigarette neighbourhood intent for Jane Finch.",
  },
  {
    q: "Does Jane Finch Cannabis sell Native cigarette packs and cartons only, with no loose sales?",
    a: "Yes. Jane Finch Cannabis sells Native cigarettes as packs and cartons only. There are no loose or single cigarette sales. Walk in at 2728 Jane St, North York, ON M3L 2G6 on the Jane & Sheppard corridor. Adults 19+ with valid government photo ID.",
  },
  {
    q: "Is the Jane & Sheppard Native cigarette counter at 2728 Jane St open 24 hours?",
    a: "Yes. Jane Finch Cannabis at 2728 Jane St, North York, ON M3L 2G6 is open 24 hours daily. The Jane & Sheppard corridor pin is this Jane Street storefront. Call +1 (437) 524-9336 if you want the address confirmed before you travel.",
  },
  {
    q: "Where do Jane & Sheppard shoppers see live Native cigarette prices and availability?",
    a: "Current pack and carton names and posted prices come from the live cigarette menu. Listings can change. This Jane & Sheppard page shows the same live feed when products are posted. Confirm with staff at 2728 Jane St if one carton is the reason for the trip.",
  },
  {
    q: "Do I need to be 19+ with photo ID to buy Native cigarette packs or cartons?",
    a: "Yes. Native cigarette packs and cartons at Jane Finch Cannabis are for adults 19+ with valid government photo ID. Bring ID for every walk-in at 2728 Jane St, North York.",
  },
  {
    q: "Can I walk in or request delivery for Native cigarette packs and cartons near Jane & Sheppard?",
    a: "Walk-in is available 24 hours daily at 2728 Jane St, North York, ON M3L 2G6. Delivery is a separate courier that runs 10 a.m. to 10 p.m. daily and is not a 24-hour cigarette drop-off. Call +1 (437) 524-9336 for the pin. Adults 19+.",
  },
] as const;

/** Wave 3 nicotine vape FAQPage — North York / Jane–Finch owner. Menu truth stays on /items/vapes. */
export const NIC_VAPE_FAQS = [
  {
    q: "Does Jane Finch Cannabis sell nicotine vapes in North York?",
    a: "Yes. Nicotine vapes have a dedicated category, separate from THC vapes. Open /items/vapes for current names and formats, then walk in at 2728 Jane St. Adults 19+. Nicotine is addictive.",
  },
  {
    q: "Where should a Jane & Finch nicotine vape search go?",
    a: "Use this neighbourhood page for Jane–Finch / North York intent, then the nicotine vape menu for listings. The pin is 2728 Jane St, North York, ON M3L 2G6 at Jane St & Sheppard Ave W. Call +1 (437) 524-9336 before a special trip.",
  },
  {
    q: "Are nicotine vapes the same as THC vapes at Jane Finch?",
    a: "No. Nicotine vapes stay under /items/vapes. THC and cannabis vapes stay under /items/vape-disposables. Compare those lists separately so the counter visit stays clear.",
  },
  {
    q: "Are Geek, Level X, NEXA, or OVNS listings guaranteed in stock?",
    a: "No. Those names appear on the live nicotine vape menu when posted. This page does not promise stock, puff-count performance, or a price. Check the current category before you travel.",
  },
  {
    q: "Does Jane Finch have a separate nicotine pouches landing page?",
    a: "No dedicated pouches LP on this wave. Pouches such as VELO, PABLO, KILLA, or ZYN, when listed, sit on the cigarette category. This page is for the sold nicotine vape category only.",
  },
] as const;

export function faqJsonLd(faqs: ReadonlyArray<{ q: string; a: string } | { question: string; answer: string }>) {
  const visible = faqs.every((faq) => "q" in faq)
    ? visibleFaqs(faqs as ReadonlyArray<{ q: string; a: string }>)
    : faqs;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: visible.map((faq) => {
      const name = "q" in faq ? faq.q : faq.question;
      const text = "a" in faq ? faq.a : faq.answer;
      return {
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      };
    }),
  };
}
