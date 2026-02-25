export default function StatusIndicator({
  severity,
}: {
  severity?: "info" | "warning" | "critical";
}) {
  const colors = {
    info: "bg-green-500",
    warning: "bg-yellow-500",
    critical: "bg-red-500",
  };

  const color = colors[severity || "info"];

  return (
    <span className="relative flex h-2.5 w-2.5">
      <span
        className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${color}`}
      />
      <span
        className={`relative inline-flex h-2.5 w-2.5 rounded-full ${color}`}
      />
    </span>
  );
}
