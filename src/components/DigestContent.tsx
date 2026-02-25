"use client";

import { useState } from "react";
import SourceBadge from "./SourceBadge";
import StatusIndicator from "./StatusIndicator";
import type { Digest, ContentItem } from "@/lib/types";
import { SOURCE_LABELS } from "@/lib/constants";

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T12:00:00Z");
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function SourceSection({
  source,
  items,
}: {
  source: string;
  items: ContentItem[];
}) {
  const [open, setOpen] = useState(false);
  const label = SOURCE_LABELS[source] || source;

  return (
    <div className="rounded-lg border border-gray-200 dark:border-gray-700">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-4 py-3 text-left"
      >
        <div className="flex items-center gap-2">
          <SourceBadge source={source} />
          <span className="text-sm font-medium text-gray-900 dark:text-white">
            {label}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            ({items.length})
          </span>
        </div>
        <svg
          className={`h-4 w-4 text-gray-500 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {open && (
        <div className="border-t border-gray-200 px-4 py-3 dark:border-gray-700">
          <div className="space-y-4">
            {items.map((item, i) => (
              <div key={i}>
                <div className="mb-1 flex items-center gap-2">
                  {item.severity && (
                    <StatusIndicator severity={item.severity} />
                  )}
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-amber-700 hover:underline dark:text-amber-400"
                  >
                    {item.title}
                  </a>
                  {item.version && (
                    <span className="rounded bg-gray-100 px-1.5 py-0.5 text-xs font-mono text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                      {item.version}
                    </span>
                  )}
                </div>
                <div className="prose prose-sm max-w-none text-gray-600 dark:text-gray-400">
                  <pre className="whitespace-pre-wrap text-xs leading-relaxed">
                    {item.body.slice(0, 1000)}
                    {item.body.length > 1000 && "..."}
                  </pre>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function DigestContent({ digest }: { digest: Digest }) {
  const grouped: Record<string, ContentItem[]> = {};
  for (const item of digest.items) {
    if (!grouped[item.source]) grouped[item.source] = [];
    grouped[item.source].push(item);
  }

  return (
    <article>
      {/* Date heading */}
      <div className="mb-6">
        <time className="text-sm text-gray-500 dark:text-gray-400">
          {formatDate(digest.date)}
        </time>
        <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
          Generated {new Date(digest.generatedAt).toLocaleString()}
        </p>
      </div>

      {/* Overview */}
      <div className="mb-8 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
        <p className="text-gray-700 dark:text-gray-300">
          {digest.summary.overview}
        </p>
      </div>

      {/* Unavailable sources warning */}
      {digest.sourcesUnavailable.length > 0 && (
        <div className="mb-6 rounded-lg border border-yellow-200 bg-yellow-50 p-4 dark:border-yellow-800 dark:bg-yellow-950/30">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            Some sources were unavailable:{" "}
            {digest.sourcesUnavailable
              .map((s) => SOURCE_LABELS[s] || s)
              .join(", ")}
          </p>
        </div>
      )}

      {/* Source sections */}
      {Object.keys(grouped).length > 0 ? (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            Sources
          </h3>
          {Object.entries(grouped).map(([source, items]) => (
            <SourceSection key={source} source={source} items={items} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 dark:text-gray-400">
          No updates found for this digest.
        </p>
      )}
    </article>
  );
}
