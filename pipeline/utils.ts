import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import type { PipelineState, Digest } from "./types.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT, "data");
const DIGESTS_DIR = path.join(DATA_DIR, "digests");
const STATE_FILE = path.join(DATA_DIR, "state.json");

export function ensureDirs(): void {
  if (!existsSync(DIGESTS_DIR)) {
    mkdirSync(DIGESTS_DIR, { recursive: true });
  }
}

export function loadState(): PipelineState {
  if (!existsSync(STATE_FILE)) {
    return {
      lastGitHubReleaseId: 0,
      lastChangelogVersion: "0.0.0",
      lastNpmVersion: "0.0.0",
      lastStatusIncidentIds: [],
      lastBlogPostSlugs: [],
      lastRunDate: "",
    };
  }
  return JSON.parse(readFileSync(STATE_FILE, "utf-8"));
}

export function saveState(state: PipelineState): void {
  ensureDirs();
  writeFileSync(STATE_FILE, JSON.stringify(state, null, 2) + "\n");
}

export function saveDigest(digest: Digest): void {
  ensureDirs();
  const filePath = path.join(DIGESTS_DIR, `${digest.date}.json`);
  writeFileSync(filePath, JSON.stringify(digest, null, 2) + "\n");
}

export function todayDateString(): string {
  return new Date().toISOString().split("T")[0];
}

export function digestExists(date: string): boolean {
  return existsSync(path.join(DIGESTS_DIR, `${date}.json`));
}
