// src/components/ServiceSelector.tsx
import React from "react";
import Select from "react-select";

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
  // Transformer les services en format { value, label } pour react-select
  const serviceOptions = allServices.map((service) => ({
    value: service.id,
    label: service.name,
  }));

  // Si aucun service n'est sélectionné, afficher un placeholder
  const selectedOption = serviceOptions.find(
    (option) => option.value === selectedService
  );

  return (
    <div>
      <label htmlFor="service_id" className="block font-medium">
        Service
      </label>
      <Select
        id="service_id"
        options={serviceOptions}
        onChange={(selectedOption: any) =>
          onServiceChange(selectedOption ? selectedOption.value : null)
        }
        value={selectedOption || null} // Rendre le `value` dynamique
        placeholder="Select a service..." // Placeholder spécifique aux services
        className="w-full"
        styles={{
          control: (provided, state) => ({
            ...provided,
            borderColor: "#d1d5db", // gray-300
            boxShadow: state.isFocused ? "0 0 0 2px #d1d5db" : "none", // focus:ring-2 gray-300
            "&:hover": { borderColor: "#6b7280" }, // Bordure gray-300 au survol
          }),
        }}
      />
      {error && <p className="text-red-600">{error}</p>}
    </div>
  );
};

export default ServiceSelector;
