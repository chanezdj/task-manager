import { Mail } from "lucide-react";

interface EmailInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string; // Ajout de la prop error pour afficher les messages d'erreur
}

export default function EmailInput({ error, ...props }: EmailInputProps) {
  return (
    <div className="relative">
      <input
        type="email"
        placeholder="Email"
        className="w-full p-2 border border-gray-300 rounded bg-white focus:outline-none focus:ring-2 focus:ring-red-400"
        {...props}
      />
      <Mail className="absolute right-3 top-3 text-red-400" />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
