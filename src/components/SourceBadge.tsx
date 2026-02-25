import { SOURCE_LABELS, SOURCE_COLORS } from "@/lib/constants";

export default function SourceBadge({ source }: { source: string }) {
  const label = SOURCE_LABELS[source] || source;
  const colors = SOURCE_COLORS[source] || {
    bg: "bg-gray-100",
    text: "text-gray-800",
    darkBg: "dark:bg-gray-800",
    darkText: "dark:text-gray-200",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colors.bg} ${colors.text} ${colors.darkBg} ${colors.darkText}`}
    >
      {label}
    </span>
  );
}
