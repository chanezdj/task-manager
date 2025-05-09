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

export default function SRByChannelChart({ data = [] }: Props) {
  const formatted = data.map((item) => ({
    name: item.channel,
    value: item.total,
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={formatted}
        layout="vertical"
        margin={{ top: 20, right: 20, left: 20, bottom: 20 }}
      >
        <CartesianGrid strokeDasharray="3 3" horizontal={false} />
        <XAxis
          type="number"
          allowDecimals={false}
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#6b7280" }}
        />
        <YAxis
          dataKey="name"
          type="category"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#6b7280" }}
          width={120} // Augmentation de la largeur pour les libellés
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
          fill="#0edcd8"
          radius={[0, 8, 8, 0]}
          animationDuration={2000}
        >
          <LabelList
            dataKey="value"
            position="right"
            fill="#374151"
            formatter={(value: number) => value.toLocaleString()}
            offset={10} // Décalage des valeurs par rapport aux barres
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
