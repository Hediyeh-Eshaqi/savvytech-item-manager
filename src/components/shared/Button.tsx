// Imports
import React from "react";
import { FiLoader } from "react-icons/fi";

// Props Interface
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "success" | "primary" | "secondary" | "danger";
  loading?: boolean;
  className?: string;
}

// Variant Styles
const base =
  "px-4 py-2 rounded-lg font-medium transition-all duration-200 cursor-pointer flex items-center gap-2 focus:outline-none focus:ring-2 shadow";

const variants = {
  success: "bg-green-500 text-white hover:bg-green-600 focus:ring-green-400",
  primary: "bg-blue-500 text-white hover:bg-blue-600 focus:ring-blue-400",
  secondary: "bg-gray-300 text-gray-800 hover:bg-gray-400 focus:ring-gray-400",
  danger: "bg-red-500 text-white hover:bg-red-600 focus:ring-red-400",
};

// Component
const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  loading = false,
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {loading ? <FiLoader className="animate-spin" /> : children}
    </button>
  );
};

export default Button;
