import React from "react";
import Select from "react-select";
import { useTheme } from "next-themes"; // Gestion du mode sombre

type ServiceSelectorProps = {
  allServices: { id: number; name: string }[];
  selectedService: number | null;
  onServiceChange: (value: number | null) => void;
  error?: string;
};

const ServiceSelector: React.FC<ServiceSelectorProps> = ({
  allServices,
  selectedService,
  onServiceChange,
  error,
}) => {
  const { theme } = useTheme(); // Détecte le mode sombre

  const isDarkMode = theme === "dark";

  const serviceOptions = allServices.map((service) => ({
    value: service.id,
    label: service.name,
  }));

  const selectedOption = serviceOptions.find(
    (option) => option.value === selectedService
  );

  return (
    <div>
      <label
        htmlFor="service_id"
        className="block font-medium text-gray-800 dark:text-gray-200"
      >
        Service
      </label>
      <Select
        id="service_id"
        options={serviceOptions}
        onChange={(selectedOption: any) =>
          onServiceChange(selectedOption ? selectedOption.value : null)
        }
        value={selectedOption || null}
        placeholder="Select a service..."
        className="w-full"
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
      {error && <p className="text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
};

export default ServiceSelector;
