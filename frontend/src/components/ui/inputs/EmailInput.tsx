import { Mail } from "lucide-react";

interface EmailInputProps {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function EmailInput({ value, onChange }: EmailInputProps) {
    return (
        <div className="relative">
            <input
                type="email"
                placeholder="Email"
                value={value}
                onChange={onChange}
                className="w-full p-2 border border-gray-300 rounded bg-white focus:bg-white"
                required
            />
            <Mail className="absolute right-3 top-3 text-red-400" />
        </div>
    );
}
