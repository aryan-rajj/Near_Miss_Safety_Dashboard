import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { groupCount } from "../../data/processData";

export default function LocationBar({ data, dark }) {
  const chartData = groupCount(data, "location");

  return (
    <div className="card p-5">
      <h2 className="section-title">Near Miss by Location</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid
            stroke={dark ? "#374151" : "#e5e7eb"}
            strokeDasharray="3 3"
            vertical={false}
          />

          <XAxis
            tick={{ fill: dark ? "#9ca3af" : "#374151", fontSize: 12 }}
            axisLine={false}
          />

          <YAxis
            tick={{ fill: dark ? "#9ca3af" : "#374151", fontSize: 12 }}
            axisLine={false}
          />

          <Tooltip
            contentStyle={{
              background: dark ? "#111827" : "#ffffff",
              border: "none",
              color: dark ? "#e5e7eb" : "#111827",
              borderRadius: "8px",
            }}
          />

          <Bar
            dataKey="value"
            radius={[6, 6, 0, 0]}
            fill={dark ? "#ef4444" : "#dc2626"}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
