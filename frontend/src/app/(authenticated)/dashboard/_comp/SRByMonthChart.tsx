"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
  CartesianGrid,
} from "recharts";

interface Props {
  data: { month: number; total: number }[];
}

const monthLabels = [
  "",
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];
// SRByMonthChart.tsx
export default function SRByMonthChart({ data }: Props) {
  const formatted = data.map((item) => ({
    name: monthLabels[item.month],
    value: item.total,
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={formatted}
        margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
      >
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="name"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#6b7280" }}
        />
        <YAxis
          allowDecimals={false}
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#6b7280" }}
        />
        <Tooltip
          contentStyle={{
            borderRadius: "8px",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            border: "none",
          }}
          itemStyle={{ color: "#6366f1" }}
          labelStyle={{ fontWeight: "bold" }}
        />
        <Bar
          dataKey="value"
          fill="#007874"
          radius={[8, 8, 0, 0]}
          animationDuration={2000}
        >
          <LabelList
            dataKey="value"
            position="top"
            fill="#374151"
            formatter={(value: number) => value.toLocaleString()}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
