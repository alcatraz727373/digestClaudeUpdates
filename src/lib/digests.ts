import { readFileSync, readdirSync, existsSync } from "fs";
import path from "path";
import type { Digest } from "./types";

const DIGESTS_DIR = path.join(process.cwd(), "data", "digests");

export function getAllDigests(): Digest[] {
  if (!existsSync(DIGESTS_DIR)) return [];

  const files = readdirSync(DIGESTS_DIR)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .reverse();

  return files.map((f) => {
    const raw = readFileSync(path.join(DIGESTS_DIR, f), "utf-8");
    return JSON.parse(raw) as Digest;
  });
}

export function getLatestDigest(): Digest | null {
  const all = getAllDigests();
  return all[0] ?? null;
}

export function getDigestByDate(date: string): Digest | null {
  const filePath = path.join(DIGESTS_DIR, `${date}.json`);
  if (!existsSync(filePath)) return null;
  const raw = readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as Digest;
}

export function getAllDigestDates(): string[] {
  if (!existsSync(DIGESTS_DIR)) return [];

  return readdirSync(DIGESTS_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(".json", ""))
    .sort()
    .reverse();
}

export function getDigestsGroupedByMonth(): Record<string, Digest[]> {
  const all = getAllDigests();
  const grouped: Record<string, Digest[]> = {};

  for (const digest of all) {
    const month = digest.date.slice(0, 7); // YYYY-MM
    if (!grouped[month]) grouped[month] = [];
    grouped[month].push(digest);
  }

  return grouped;
}
