import { useMemo } from "react";

export default function Insights({ data }) {
  const insights = useMemo(() => {
    if (!data.length) return null;

    const causeCount = {};
    data.forEach(d => {
      const cause = d.action_cause || "Unknown";
      causeCount[cause] = (causeCount[cause] || 0) + 1;
    });

    const topCause = Object.entries(causeCount).sort(
      (a, b) => b[1] - a[1]
    )[0];

    return {
      topCause: topCause?.[0],
      total: data.length,
    };
  }, [data]);

  if (!insights) return null;

  return (
    <div
      className="
        mt-6
        rounded-2xl
        border
        border-blue-500/30
        bg-gradient-to-r
        from-blue-900/40
        to-gray-900/40
        p-5
        shadow-lg
      "
    >
      <h3 className="text-lg font-semibold text-blue-200 mb-3">
        🔍 Key Safety Insights
      </h3>

      <ul className="space-y-2 text-sm text-gray-100">
        <li className="flex gap-2">
          <span className="text-blue-400">•</span>
          <span>
            <b className="text-white">Most common cause:</b>{" "}
            <span className="text-blue-300">{insights.topCause}</span>
          </span>
        </li>

        <li className="flex gap-2">
          <span className="text-blue-400">•</span>
          <span>
            <b className="text-white">Total incidents analyzed:</b>{" "}
            <span className="text-blue-300">{insights.total}</span>
          </span>
        </li>
      </ul>
    </div>
  );
}
