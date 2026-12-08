import type { HomeConfig } from "@/lib/content/types";
import { breakingItem } from "./stories-news";

/** Manual home page order. The newsroom admin will edit this from P3. */
export const homeConfig: HomeConfig = {
  leadSlug: "kestrapur-metro-first-line-opens",
  secondarySlugs: [
    "assembly-passes-tenancy-bill",
    "coastal-league-final-live",
    "zorvani-reservoirs-below-average",
    "ostmere-calvessa-rail-accord",
  ],
  blockSections: [
    "india",
    "world",
    "business",
    "technology",
    "politics",
    "sports",
    "entertainment",
    "explainers",
    "opinion",
  ],
  mostReadSlugs: [
    "kestrapur-metro-first-line-opens",
    "explainer-tenancy-bill",
    "harrowfen-ferry-service-suspended",
    "coastal-league-final-live",
    "opinion-metro-needs-footpaths",
  ],
  breaking: breakingItem,
};
