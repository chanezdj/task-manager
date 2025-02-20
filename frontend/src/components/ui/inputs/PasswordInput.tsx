import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

interface PasswordInputProps {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
}

export default function PasswordInput({ value, onChange, placeholder = "Password" }: PasswordInputProps) {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="relative">
            <input
                type={showPassword ? "text" : "password"}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="w-full p-2 border border-gray-300 rounded bg-white"
                required
            />
            {showPassword ? (
                <EyeOff className="absolute right-3 top-3 cursor-pointer text-red-500" onClick={() => setShowPassword(false)} />
            ) : (
                <Eye className="absolute right-3 top-3 cursor-pointer text-red-400" onClick={() => setShowPassword(true)} />
            )}
        </div>
    );
}
