import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Typage pour un utilisateur
interface User {
  id: number;
  firstname: string;
  lastname: string;
}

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

const renderCustomizedLabel = (props: any) => {
  const { x, y, width, height, value } = props;

  return (
    <text
      x={x + width / 2}
      y={y + height / 2}
      fill="#fff" // Couleur blanche pour un meilleur contraste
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
  const formattedData = ["SR", "PROJECT", "OTHERS"].map((type) => {
    const entries = data[type];
    const row: Record<string, any> = { type };
    entries.forEach((item) => {
      row[item.name] = item.total;
    });
    return row;
  });

  const uniqueWeights = Array.from(
    new Set(
      ["SR", "PROJECT", "OTHERS"].flatMap((type) =>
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
            selectedUserId === null ? "bg-red-600 text-white" : "bg-gray-200 dark:bg-gray-700 dark:text-white"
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
