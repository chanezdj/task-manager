import Select from "react-select";
import { useTheme } from "next-themes"; 

interface ActivityTypeSelectorProps {
  selectedActivityType: number | null;
  setValue: (name: string, value: any, options?: any) => void;
  allActivitiesTypes: { id: number; name: string }[];
  error?: string;
}

export default function ActivityTypeSelector({
  selectedActivityType,
  setValue,
  allActivitiesTypes,
  error,
}: ActivityTypeSelectorProps) {
  // Transformer les options pour react-select
  const options = allActivitiesTypes.map((type) => ({
    value: type.id,
    label: type.name,
  }));
  const { theme } = useTheme();
  const isDarkMode = theme === "dark";

  return (
    <div className="flex flex-col">
      <label htmlFor="type_activity_id" className="text-sm font-medium">
        Type Activity
      </label>
      <Select
        id="type_activity_id"
        options={options}
        value={options.find((option) => option.value === selectedActivityType) || null}
        onChange={(selectedOption) =>
          setValue("type_activity_id", selectedOption ? selectedOption.value : null, {
            shouldValidate: true,
          })
        }
        className="mt-2"
        styles={{
            control: (provided, state) => ({
              ...provided,
              backgroundColor: isDarkMode ? "#000000" : "#ffffff", // 🔥 FULL NOIR en mode sombre
              borderColor: isDarkMode ? "#4B5563" : "#d1d5db", // Gris foncé en sombre
              color: isDarkMode ? "#E5E7EB" : "#111827",
              boxShadow: state.isFocused ? "0 0 0 2px #6B7280" : "none",
              "&:hover": {
                borderColor: isDarkMode ? "#9CA3AF" : "#6b7280",
              },
            }),
            menu: (provided) => ({
              ...provided,
              backgroundColor: isDarkMode ? "#000000" : "#ffffff", // 🔥 FULL NOIR en mode sombre
            }),
            singleValue: (provided) => ({
              ...provided,
              color: isDarkMode ? "#E5E7EB" : "#111827",
            }),
            option: (provided, state) => ({
              ...provided,
              backgroundColor: state.isSelected
                ? isDarkMode
                  ? "#1F2937"
                  : "#E5E7EB"
                : "transparent",
              color: isDarkMode ? "#E5E7EB" : "#111827",
              "&:hover": {
                backgroundColor: isDarkMode ? "#374151" : "#F3F4F6",
              },
            }),
          }}
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
