import { notFound } from "next/navigation";
import Link from "next/link";
import { getDigestByDate, getAllDigestDates } from "@/lib/digests";
import DigestContent from "@/components/DigestContent";
import type { Metadata } from "next";

export function generateStaticParams() {
  const dates = getAllDigestDates();
  return dates.map((date) => ({ date }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ date: string }>;
}): Promise<Metadata> {
  return params.then(({ date }) => {
    const digest = getDigestByDate(date);
    if (!digest) return { title: "Digest Not Found" };

    return {
      title: `Digest for ${date}`,
      description: digest.summary.overview,
    };
  });
}

export default async function DigestPage({
  params,
}: {
  params: Promise<{ date: string }>;
}) {
  const { date } = await params;
  const digest = getDigestByDate(date);

  if (!digest) {
    notFound();
  }

  // Find prev/next dates for navigation
  const allDates = getAllDigestDates();
  const currentIndex = allDates.indexOf(date);
  const prevDate = currentIndex < allDates.length - 1 ? allDates[currentIndex + 1] : null;
  const nextDate = currentIndex > 0 ? allDates[currentIndex - 1] : null;

  return (
    <div>
      <DigestContent digest={digest} />

      {/* Navigation */}
      <div className="mt-12 flex items-center justify-between border-t border-gray-200 pt-6 dark:border-gray-800">
        {prevDate ? (
          <Link
            href={`/digest/${prevDate}`}
            className="text-sm text-amber-600 hover:underline dark:text-amber-400"
          >
            &larr; {prevDate}
          </Link>
        ) : (
          <span />
        )}
        {nextDate ? (
          <Link
            href={`/digest/${nextDate}`}
            className="text-sm text-amber-600 hover:underline dark:text-amber-400"
          >
            {nextDate} &rarr;
          </Link>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}
