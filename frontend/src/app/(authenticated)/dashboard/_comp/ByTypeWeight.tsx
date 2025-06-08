import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import { User } from "../model";

// Typage pour le graphique (inchangé)
interface WeightData {
  name: string;
  total: number;
  color: string;
}

interface TypeWeightChartProps {
  data: {
    SR: WeightData[];
    PROJECT: WeightData[];
    OTHERS: WeightData[];
  };
  onUserChange: (userId: number | null) => void;
  users: User[];
  selectedUserId: number | null;
}

type CustomLabelProps = {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  value?: number | string;
};

const renderCustomizedLabel = ({
  x = 0,
  y = 0,
  width = 0,
  height = 0,
  value,
}: CustomLabelProps) => {
  return (
    <text
      x={x + width / 2}
      y={y + height / 2}
      fill="#fff"
      textAnchor="middle"
      dominantBaseline="middle"
      fontSize={18}
    >
      {value}
    </text>
  );
};

const TypeWeightChart: React.FC<TypeWeightChartProps> = ({
  data,
  onUserChange,
  users,
  selectedUserId,
}) => {
  // console.log("users", users);
  type FormattedRow = {
    type: "SR" | "PROJECT" | "OTHERS";
    [key: string]: string | number;
  };

  const activityTypes = ["SR", "PROJECT", "OTHERS"] as const;
  type ActivityType = (typeof activityTypes)[number];

  const formattedData: FormattedRow[] = activityTypes.map(
    (type: ActivityType) => {
      const entries = data[type];
      const row: FormattedRow = { type };
      entries.forEach((item) => {
        row[item.name] = item.total;
      });
      return row;
    }
  );

  const uniqueWeights = Array.from(
    new Set(
      activityTypes.flatMap((type: ActivityType) =>
        data[type].map((w) => w.name)
      )
    )
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onUserChange(null)}
          className={`px-3 py-1 rounded ${
            selectedUserId === null
              ? "bg-red-600 text-white"
              : "bg-gray-200 dark:bg-gray-700 dark:text-white"
          }`}
        >
          All users
        </button>
        {Array.isArray(users) &&
          users.map((user) => (
            <button
              key={user.id}
              onClick={() => onUserChange(user.id)}
              className={`px-3 py-1 rounded ${
                selectedUserId === user.id
                  ? "bg-red-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 dark:text-white"
              }`}
            >
              {user.firstname} {user.lastname}
            </button>
          ))}
      </div>

      <div className="w-full h-96">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={formattedData}>
            <XAxis dataKey="type" />
            <YAxis />
            <Tooltip />
            <Legend />
            {uniqueWeights.map((weight) => {
              const color =
                data.SR.concat(data.PROJECT, data.OTHERS).find(
                  (w) => w.name === weight
                )?.color || "#ccc";
              return (
                <Bar
                  key={weight}
                  dataKey={weight}
                  fill={color}
                  label={renderCustomizedLabel}
                />
              );
            })}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TypeWeightChart;
