import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { trendByMonth } from "../../data/processData";

export default function TrendChart({ data, dark }) {
  const chartData = trendByMonth(data);

  return (
    <div className="card p-5">
      <h2 className="section-title">Near Miss Trend</h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid
            stroke={dark ? "#374151" : "#e5e7eb"}
            strokeDasharray="4 4"
            vertical={false}
          />

          <XAxis
            dataKey="date"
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

          <Line
            type="monotone"
            dataKey="count"
            stroke="#3b82f6"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
