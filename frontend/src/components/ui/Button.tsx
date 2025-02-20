"use client";

import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

const Button: React.FC<ButtonProps> = ({ label, className, ...props }) => {
  return (
    <button
      className={`w-full bg-red-500 text-white p-2 rounded hover:bg-red-600 ${className}`}
      {...props}
    >
      {label}
    </button>
  );
};

export default Button;
