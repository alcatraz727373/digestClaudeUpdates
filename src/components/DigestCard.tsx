import Link from "next/link";
import SourceBadge from "./SourceBadge";
import type { Digest } from "@/lib/types";

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T12:00:00Z");
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function DigestCard({ digest }: { digest: Digest }) {
  const activeSources = Object.entries(digest.summary.sourceBreakdown)
    .filter(([, count]) => count > 0)
    .map(([source]) => source);

  return (
    <Link href={`/digest/${digest.date}`} className="block">
      <article className="digest-card">
        <div className="mb-2 flex items-center justify-between">
          <time className="text-sm text-gray-500 dark:text-gray-400">
            {formatDate(digest.date)}
          </time>
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-900 dark:text-amber-200">
            {digest.items.length} update{digest.items.length !== 1 ? "s" : ""}
          </span>
        </div>

        {digest.items.length > 0 && (
          <ul className="mb-3 space-y-1">
            {digest.items.slice(0, 2).map((item, i) => (
              <li
                key={i}
                className="text-sm text-gray-700 dark:text-gray-300"
              >
                <span className="mr-1.5 text-amber-500">&#8226;</span>
                {item.title}
              </li>
            ))}
          </ul>
        )}

        {activeSources.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {activeSources.map((source) => (
              <SourceBadge key={source} source={source} />
            ))}
          </div>
        )}
      </article>
    </Link>
  );
}
