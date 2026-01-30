export default function KpiCards({ data }) {
  const total = data.length;
  const atRisk = data.filter(d => d.behavior_type === "At-Risk").length;
  const highRisk = data.filter(d => d.severity_level >= 3).length;

  const topLocation = Object.entries(
    data.reduce((acc, d) => {
      const loc = d.location || "Unknown";
      acc[loc] = (acc[loc] || 0) + 1;
      return acc;
    }, {})
  ).sort((a, b) => b[1] - a[1])[0]?.[0];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <Card title="Total Near Misses" value={total} />
      <Card title="At-Risk %" value={`${Math.round((atRisk / total) * 100)}%`} />
      <Card title="High Risk (3+)" value={highRisk} />
      <Card title="Top Location" value={topLocation} />
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="
      bg-white dark:bg-gray-800
      rounded-xl p-4 shadow
      text-center
    ">
      <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
      <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">
        {value}
      </p>
    </div>
  );
}
