import { diffSources } from "./differ.js";
import { summarize } from "./summarizer.js";
import { saveDigest, saveState, todayDateString, digestExists } from "./utils.js";
import type { Digest } from "./types.js";

async function main() {
  const today = todayDateString();
  console.log(`[Pipeline] Starting digest for ${today}`);

  if (digestExists(today)) {
    console.log(`[Pipeline] Digest for ${today} already exists. Skipping.`);
    return;
  }

  console.log("[Pipeline] Fetching sources...");
  const { results, updatedState, sourcesUnavailable } = await diffSources();

  const allItems = results.flatMap((r) => r.items);
  console.log(`[Pipeline] Found ${allItems.length} new item(s) across ${results.length} sources.`);

  if (sourcesUnavailable.length > 0) {
    console.log(`[Pipeline] Unavailable sources: ${sourcesUnavailable.join(", ")}`);
  }

  console.log("[Pipeline] Building summary...");
  const summary = summarize(allItems);

  const digest: Digest = {
    date: today,
    generatedAt: new Date().toISOString(),
    summary,
    items: allItems,
    sourcesUnavailable,
  };

  saveDigest(digest);
  console.log(`[Pipeline] Saved digest: data/digests/${today}.json`);

  updatedState.lastRunDate = today;
  saveState(updatedState);
  console.log("[Pipeline] Updated state.json");

  console.log("[Pipeline] Done!");
}

main().catch((err) => {
  console.error("[Pipeline] Fatal error:", err);
  process.exit(1);
});
