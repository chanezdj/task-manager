import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginAction, registerAction } from "@/actions/auth";

export function Handler() {
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const handleAuth = async (isLogin: boolean, email: string, password: string, confirmPassword?: string) => {
        setError(null);
        setSuccess(null);

        if (isLogin) {
            const response = await loginAction(email, password);
            if (response?.success) {
                router.push("/dashboard");
            } else {
                setError(response?.error || "Email ou mot de passe incorrect.");
            }
        } else {
            if (password !== confirmPassword) {
                setError("❌ Les mots de passe ne correspondent pas.");
                return;
            }
            const response = await registerAction(email, password);
            if (response?.success) {
                setSuccess("✅ Votre compte a été bien créé");
                router.push("/dashboard");
            } else {
                setError(response?.error || "Échec de l'inscription.");
            }
        }
    };

    return { handleAuth, error, success };
}
