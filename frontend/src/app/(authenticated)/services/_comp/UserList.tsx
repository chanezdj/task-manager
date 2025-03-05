"use client";

import Select from "react-select";

export default function UserSelect({ users, selectedUsers, onChange }) {
  // Transformation des données pour react-select
  const options = users.map((user) => ({
    value: user.id,
    label: user.email,
  }));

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
          borderColor: "#d1d5db", // gray-300
          boxShadow: state.isFocused ? "0 0 0 2px #d1d5db" : "none", // focus:ring-2 gray-300
          "&:hover": { borderColor:  "#6b7280" }, // Bordure gray-300 au survol
        }),
      }}
    
    />
    </div>
  );
}
