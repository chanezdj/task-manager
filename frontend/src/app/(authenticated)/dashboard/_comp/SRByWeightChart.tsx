"use client";

import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface Props {
  data: { label: string; total: number }[];
}

const COLORS = ["#ef4444", "#f59e0b", "#10b981", "#3b82f6", "#8b5cf6"];

export default function SRByWeightChart({ data }: Props) {
  const total = data.reduce((sum, item) => sum + item.total, 0);

  return (
    <div className="p-4 rounded-xl bg-white shadow-lg border border-gray-100">
      <h2 className="text-lg font-semibold mb-4 text-gray-700">
        SRs By Weight
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="total"
            nameKey="label"
            cx="50%"
            cy="50%"
            outerRadius={90}
            innerRadius={60}
            paddingAngle={2}
            label={({ label, percent }) =>
              `${label}: ${(percent * 100).toFixed(1)}%`
            }
            labelLine={false}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
                stroke="#fff"
              />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number) => [
              value.toLocaleString(),
              `${((Number(value) / total) * 100).toFixed(1)}%`,
            ]}
            contentStyle={{
              borderRadius: "8px",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
              border: "none",
            }}
          />
          <Legend
            layout="horizontal"
            verticalAlign="bottom"
            align="center"
            wrapperStyle={{ paddingTop: "20px" }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
