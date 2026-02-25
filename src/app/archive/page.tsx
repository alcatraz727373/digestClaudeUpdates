import { getDigestsGroupedByMonth } from "@/lib/digests";
import DigestCard from "@/components/DigestCard";
import EmptyState from "@/components/EmptyState";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Archive",
  description: "Browse all Claude Code daily digests by month.",
};

function formatMonth(yearMonth: string): string {
  const [year, month] = yearMonth.split("-");
  const date = new Date(Number(year), Number(month) - 1);
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long" });
}

export default function ArchivePage() {
  const grouped = getDigestsGroupedByMonth();
  const months = Object.keys(grouped).sort().reverse();

  if (months.length === 0) {
    return (
      <div>
        <h1 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
          Archive
        </h1>
        <EmptyState />
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold text-gray-900 dark:text-white">
        Archive
      </h1>

      <div className="space-y-10">
        {months.map((month) => (
          <section key={month}>
            <h2 className="mb-4 text-lg font-semibold text-gray-700 dark:text-gray-300">
              {formatMonth(month)}
            </h2>
            <div className="space-y-3">
              {grouped[month].map((digest) => (
                <DigestCard key={digest.date} digest={digest} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
