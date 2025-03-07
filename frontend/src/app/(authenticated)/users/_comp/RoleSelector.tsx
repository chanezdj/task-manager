"use client";

import Select from "react-select";
import { FieldErrors } from "react-hook-form";
import { useTheme } from "next-themes"; // 🔥 Gestion propre du mode sombre

interface Role {
  id: number;
  name: string;
}

interface RoleSelectorProps {
  allRoles: Role[];
  selectedRoles: number[];
  setValue: (field: string, value: number[]) => void;
  errors?: FieldErrors<{ roles: string }>;
}

export default function RoleSelector({
  allRoles,
  selectedRoles,
  setValue,
  errors,
}: RoleSelectorProps) {
  const { theme } = useTheme();
  const isDarkMode = theme === "dark"; // 🔥 Détection propre du mode sombre

  return (
    <div>
      <label className="block font-medium mb-2 text-gray-900 dark:text-gray-200">
        Roles:
      </label>

      <Select
        isMulti
        options={allRoles.map((role) => ({
          value: role.id,
          label: role.name,
        }))}
        value={selectedRoles
          .map((id) => allRoles.find((r) => r.id === id))
          .filter(Boolean)
          .map((role) => ({
            value: role!.id,
            label: role!.name,
          }))}
        onChange={(selectedOptions) => {
          setValue(
            "roles",
            selectedOptions ? selectedOptions.map((option) => option.value) : []
          );
        }}
        placeholder="Select roles..."
        className="w-full"
        styles={{
          control: (provided, state) => ({
            ...provided,
            backgroundColor: isDarkMode ? "#000000" : "#ffffff", // 🔥 FULL NOIR en mode sombre
            borderColor: state.isFocused
              ? isDarkMode
                ? "#6b7280"
                : "#d1d5db"
              : isDarkMode
              ? "#374151"
              : "#d1d5db",
            boxShadow: state.isFocused ? "0 0 0 2px #6b7280" : "none",
            color: isDarkMode ? "#f9fafb" : "#111827",
            "&:hover": {
              borderColor: isDarkMode ? "#4b5563" : "#6b7280",
            },
          }),
          menu: (provided) => ({
            ...provided,
            backgroundColor: isDarkMode ? "#000000" : "#ffffff", // 🔥 Menu bien noir en sombre
          }),
          option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isFocused
              ? isDarkMode
                ? "#374151"
                : "#f3f4f6"
              : isDarkMode
              ? "#000000"
              : "#ffffff",
            color: isDarkMode ? "#f9fafb" : "#111827",
          }),
          singleValue: (provided) => ({
            ...provided,
            color: isDarkMode ? "#f9fafb" : "#111827",
          }),
        }}
      />

      {errors?.roles && <p className="text-red-600 dark:text-red-400">{errors.roles.message}</p>}
    </div>
  );
}
