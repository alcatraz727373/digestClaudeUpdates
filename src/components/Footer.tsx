export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 dark:border-gray-800">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-2 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>
            Auto-generated daily from public sources
          </p>
          <p>
            GitHub Releases, CHANGELOG, npm, Anthropic Blog, Status Page
          </p>
        </div>
      </div>
    </footer>
  );
}
