"use client";

import Select from "react-select";
import { useTheme } from "next-themes"; 
export default function UserSelect({ users, selectedUsers, onChange }) {
  // Transformation des données pour react-select
  const options = users.map((user) => ({
    value: user.id,
    label: user.email,
  }));
  const { theme } = useTheme();
  const isDarkMode = theme === "dark";
  return (
    <div>
      <label className="block font-medium mb-2">Users List:</label>
    
    <Select
      isMulti
      options={options}
      value={options.filter((opt) => selectedUsers.includes(opt.value))}
      onChange={(selectedOptions) => {
        onChange(selectedOptions.map((opt) => opt.value));
      }}
      placeholder="select users..."
      className="w-full"
      classNamePrefix="react-select"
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
    </div>
  );
}
