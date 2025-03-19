import React from "react";
import Select from "react-select";
import { useTheme } from "next-themes"; // Mode sombre

type SelectComponentProps = {
  options: { value: number; label: string }[]; // Liste des options
  value: number | number[] | null; // Valeur sélectionnée (simple ou multiple)
  onChange: (value: number | number[] | null) => void; // Callback au changement
  isMulti?: boolean; // Mode multi-sélection
  label: string; // Nom du champ (ex: "Activity", "User")
  error?: string; // Message d'erreur
};

const SelectComponent: React.FC<SelectComponentProps> = ({
  options,
  value,
  onChange,
  isMulti = false,
  label,
  error,
}) => {
  const { theme } = useTheme(); // Détecte le mode sombre
  const isDarkMode = theme === "dark";

  // Trouver l'option sélectionnée
  const selectedOption = isMulti
    ? options.filter((option) => (value as number[])?.includes(option.value))
    : options.find((option) => option.value === value);

  return (
    <div>
      <label className="block font-medium text-gray-800 dark:text-gray-200">
        {label}
      </label>
      <Select
        options={options}
        isMulti={isMulti} // Activer/désactiver la multi-sélection
        value={selectedOption || null}
        onChange={(selected) =>
          onChange(
            isMulti
              ? (selected as { value: number; label: string }[]).map(
                  (s) => s.value
                )
              : (selected as { value: number; label: string })?.value || null
          )
        }
        placeholder={label ? `Select a ${label}...` : "select a service..."}
        className="w-full"
        styles={{
          control: (provided, state) => ({
            ...provided,
            backgroundColor: isDarkMode ? "#000000" : "#ffffff",
            borderColor: isDarkMode ? "#4B5563" : "#d1d5db",
            color: isDarkMode ? "#E5E7EB" : "#111827",
            boxShadow: state.isFocused ? "0 0 0 2px #6B7280" : "none",
            "&:hover": { borderColor: isDarkMode ? "#9CA3AF" : "#6b7280" },
          }),
          menu: (provided) => ({
            ...provided,
            backgroundColor: isDarkMode ? "#000000" : "#ffffff",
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
            "&:hover": { backgroundColor: isDarkMode ? "#374151" : "#F3F4F6" },
          }),
        }}
      />
      {error && <p className="text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
};

export default SelectComponent;
