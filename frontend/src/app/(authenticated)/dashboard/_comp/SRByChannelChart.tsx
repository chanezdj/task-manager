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
  data: { channel: string; total: number }[];
}

export default function SRByChannelChart({ data }: Props) {
  const formatted = data.map((item) => ({
    name: item.channel,
    value: item.total,
  }));

  return (
    <div className="p-4 rounded-xl bg-white shadow-lg border border-gray-100">
      <h2 className="text-lg font-semibold mb-4 text-gray-700">
        SRs By Channel
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={formatted}
          margin={{ top: 20, right: 20, left: 0, bottom: 20 }}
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
            itemStyle={{ color: "#10b981" }}
            labelStyle={{ fontWeight: "bold" }}
          />
          <Bar
            dataKey="value"
            fill="#10b981"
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
    </div>
  );
}
