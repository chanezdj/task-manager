"use client";

import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  ResponsiveContainer,
  Legend,
  TooltipProps,
} from "recharts";

interface DataItem {
  label: string;
  total: number;
  total_mandays: number;
  color: string;
}

interface Props {
  data: DataItem[];
}

export default function SRByWeightChart({ data }: Props) {
  const total = data.reduce((sum, item) => sum + item.total, 0);

  const tooltipFormatter: TooltipProps<number, string>["formatter"] = (
    value,
    name,
    props
  ) => {
    if (!props || !props.payload) return [value, name];

    const totalMandays = props.payload.total_mandays ?? 0;
    const percent = ((Number(value) / total) * 100).toFixed(1);

    return [`${totalMandays} mandays`, ` ${percent}% : ${value} SRs `];
  };

  return (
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
          label={({ percent, payload }) =>
            `${(percent * 100).toFixed(1)}%  :(${payload.total_mandays} MD)`
          }
          labelLine={false}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} stroke="#fff" />
          ))}
        </Pie>

        <Tooltip
          formatter={tooltipFormatter}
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
  );
}
