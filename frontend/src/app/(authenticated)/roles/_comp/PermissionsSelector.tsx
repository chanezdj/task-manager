"use client";

import { useState } from "react";
import Select from "react-select";

export default function PermissionSelector({ allPermissions, selectedPermissions, setValue, errors }) {
    
    
 
    return (
    <div >
      <label className="block font-medium mb-2">Permissions:</label>

      <Select isMulti options={allPermissions.map(permission => ({
    value: permission.id,
    label: permission.name
  }))}
  value={selectedPermissions.map(id => ({
    value: id,
    label: allPermissions.find(p => p.id === id)?.name
  }))}
  onChange={(selectedOptions) => {
    setValue("permissions", selectedOptions.map(option => option.value));
  }}
  placeholder="Select permissions..."
  className="w-full"
  styles={{
    control: (provided, state) => ({
      ...provided,
      borderColor: "#d1d5db", // gray-300
      boxShadow: state.isFocused ? "0 0 0 2px #d1d5db" : "none", // focus:ring-2 gray-300
      "&:hover": { borderColor:  "#6b7280" }, // Bordure gray-300 au survol
    }),
  }}

  />
    </div>
  );
}
