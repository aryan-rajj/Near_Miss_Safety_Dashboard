import {
  PieChart,
  Pie,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { groupCount } from "../../data/processData";

const COLORS = [
  "#22c55e",
  "#3b82f6",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
];

export default function SeverityPie({ data, dark }) {
  const chartData = groupCount(data, "severity_level");

  return (
    <div className="card p-5">
      <h2 className="section-title">Severity Distribution</h2>

      <ResponsiveContainer width="100%" height={320}>
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius={65}
            outerRadius={110}
            paddingAngle={3}
            stroke={dark ? "#1f2937" : "#ffffff"}
          >
            {chartData.map((_, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip
            contentStyle={{
              background: dark ? "#111827" : "#ffffff",
              border: "none",
              color: dark ? "#e5e7eb" : "#111827",
              borderRadius: "8px",
            }}
          />

          <Legend
            wrapperStyle={{
              color: dark ? "#e5e7eb" : "#374151",
              fontSize: "13px",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
