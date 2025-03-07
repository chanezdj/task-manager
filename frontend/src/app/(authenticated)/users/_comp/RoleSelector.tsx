"use client";

import { useState } from "react";
import Select from "react-select";

interface Role {
  id: number;
  name: string;
}

interface RoleSelectorProps {
  allRoles: Role[];
  selectedRoles: number[];
  setValue: (field: string, value: number[]) => void;
  errors: any; // Typing selon tes erreurs spécifiques, ici générique
}

export default function RoleSelector({
  allRoles,
  selectedRoles,
  setValue,
  errors,
}: RoleSelectorProps) {
  return (
    <div>
      <label className="block font-medium mb-2">Roles:</label>

      <Select
        isMulti
        options={allRoles.map((role) => ({
          value: role.id,
          label: role.name,
        }))}
        value={selectedRoles.map((id) => ({
          value: id,
          label: allRoles.find((r) => r.id === id)?.name || "",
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
            borderColor: "#d1d5db", // gray-300
            boxShadow: state.isFocused ? "0 0 0 2px #d1d5db" : "none", // focus:ring-2 gray-300
            "&:hover": { borderColor: "#6b7280" }, // Bordure gray-300 au survol
          }),
        }}
      />

      {/* Affichage des erreurs */}
      {errors?.roles && <p className="text-red-600">{errors.roles.message}</p>}

    </div>
  );
}
