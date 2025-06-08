import {
  PieChart,
  Pie,
  Legend,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
interface CustomizedLabelProps {
  cx: number;
  cy: number;
  midAngle: number;
  innerRadius: number;
  outerRadius: number;
  percent: number;
  index: number;
}

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
}: CustomizedLabelProps) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};
interface Props {
  data: { label: string; total: number; color: string }[];
}

export default function SRByStatusChart({ data }: Props) {
  const total = data.reduce((sum, item) => sum + item.total, 0);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart width={400} height={400}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={renderCustomizedLabel}
          outerRadius={80}
          fill="#8884d8"
          dataKey="total"
          nameKey="label"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} stroke="#fff" />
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
          layout="vertical" // 👈 Affiche la légende en colonne (verticale)
          verticalAlign="middle" // 👈 Aligne verticalement au centre
          align="right" // 👈 Aligne la légende à droite
          wrapperStyle={{ paddingLeft: "20px" }} // 👈 Un petit espace à gauche de la légende
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
