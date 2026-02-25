import { getLatestDigest, getAllDigests } from "@/lib/digests";
import DigestContent from "@/components/DigestContent";
import DigestCard from "@/components/DigestCard";
import EmptyState from "@/components/EmptyState";

export default function HomePage() {
  const latest = getLatestDigest();
  const allDigests = getAllDigests();
  const recentDigests = allDigests.slice(1, 6); // Skip the latest, show next 5

  if (!latest) {
    return <EmptyState />;
  }

  return (
    <div>
      {/* Latest digest */}
      <section className="mb-12">
        <h1 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
          Latest Digest
        </h1>
        <DigestContent digest={latest} />
      </section>

      {/* Recent digests */}
      {recentDigests.length > 0 && (
        <section>
          <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
            Recent Digests
          </h2>
          <div className="space-y-3">
            {recentDigests.map((digest) => (
              <DigestCard key={digest.date} digest={digest} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
