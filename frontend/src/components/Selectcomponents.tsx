import React from "react";
import Select from "react-select";
import { useTheme } from "next-themes";

type SelectComponentProps = {
  options: { value: number; label: string }[];
  value: number | number[] | null;
  onChange: (value: number | number[] | null) => void;
  isMulti?: boolean;
  label?: string;
  error?: string;
  className?: string;
  menuPlacement?: "auto" | "bottom" | "top";
  menuPosition?: "fixed" | "absolute";
  menuPortalTarget?: HTMLElement | null;
  placeholder?: string;
  isDisabled?: boolean;
};

const SelectComponent: React.FC<SelectComponentProps> = ({
  options,
  value,
  onChange,
  isMulti = false,
  label,
  error,
  className = "",
  menuPlacement = "auto",
  menuPosition = "absolute",
  menuPortalTarget,
  placeholder,
  isDisabled = false,
}) => {
  const { theme } = useTheme();
  const isDarkMode = theme === "dark";

  const selectedOption = isMulti
    ? options.filter((option) => (value as number[])?.includes(option.value))
    : options.find((option) => option.value === value);

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}
      <Select
        options={options}
        isMulti={isMulti}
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
        placeholder={placeholder || `Select ${label || "option"}...`}
        className="react-select-container"
        classNamePrefix="react-select"
        menuPlacement={menuPlacement}
        menuPosition={menuPosition}
        menuPortalTarget={menuPortalTarget}
        isDisabled={isDisabled}
        styles={{
          control: (provided, state) => ({
            ...provided,
            backgroundColor: isDarkMode ? "#1f2937" : "#ffffff",
            borderColor: error ? "#ef4444" : isDarkMode ? "#4b5563" : "#d1d5db",
            minHeight: "44px",
            boxShadow: state.isFocused
              ? `0 0 0 2px ${isDarkMode ? "#3b82f6" : "#60a5fa"}`
              : "none",
            "&:hover": {
              borderColor: error
                ? "#ef4444"
                : isDarkMode
                ? "#9ca3af"
                : "#9ca3af",
            },
          }),
          menu: (provided) => ({
            ...provided,
            backgroundColor: isDarkMode ? "#1f2937" : "#ffffff",
            zIndex: 9999,
          }),
          menuPortal: (provided) => ({
            ...provided,
            zIndex: 9999,
          }),
          option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isSelected
              ? isDarkMode
                ? "#3b82f6"
                : "#3b82f6"
              : state.isFocused
              ? isDarkMode
                ? "#374151"
                : "#f3f4f6"
              : "transparent",
            color: state.isSelected
              ? "#ffffff"
              : isDarkMode
              ? "#e5e7eb"
              : "#111827",
            "&:active": {
              backgroundColor: isDarkMode ? "#4b5563" : "#e5e7eb",
            },
          }),
          singleValue: (provided) => ({
            ...provided,
            color: isDarkMode ? "#e5e7eb" : "#111827",
          }),
          multiValue: (provided) => ({
            ...provided,
            backgroundColor: isDarkMode ? "#374151" : "#e5e7eb",
          }),
          multiValueLabel: (provided) => ({
            ...provided,
            color: isDarkMode ? "#ffffff" : "#111827",
          }),
          multiValueRemove: (provided) => ({
            ...provided,
            color: isDarkMode ? "#9ca3af" : "#6b7280",
            ":hover": {
              backgroundColor: isDarkMode ? "#ef4444" : "#ef4444",
              color: "#ffffff",
            },
          }),
          input: (provided) => ({
            ...provided,
            color: isDarkMode ? "#e5e7eb" : "#111827",
          }),
          placeholder: (provided) => ({
            ...provided,
            color: isDarkMode ? "#9ca3af" : "#9ca3af",
          }),
        }}
      />
      {error && (
        <p className="text-sm font-medium text-destructive mt-1">{error}</p>
      )}
    </div>
  );
};

export default SelectComponent;
