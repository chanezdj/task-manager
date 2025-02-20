"use client";

import { Loader } from "lucide-react";
import React from "react";


interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  loading?: boolean;
}

const Button: React.FC<ButtonProps> = ({ label,loading, className, ...props }) => {
  return (
    <button
      className={`w-full bg-red-500 text-white p-2 rounded hover:bg-red-600 ${className}`}
      {...props}
      disabled={loading || props.disabled}
    >
      {label}{loading && <Loader className="animate-spin h-5 w-5" /> }
      </button>
  );
};

export default Button;
