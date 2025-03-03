import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginAction } from "@/actions/auth";

export function useLogin() {
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false); // Ajout du loader

    const handleLogin = async (email: string, password: string) => {
        setLoading(true); // Commence le chargement
        console.log("appel login actions");
        const response = await loginAction(email, password);
        console.log("tsort de login actions");
        setLoading(false); // Arrête le chargement après la réponse

        if (response?.success) {
            router.push("/dashboard");
        } else {
            setError(response?.error || "Email or password incorrect.");
        }
    };

    return { handleLogin, error, loading };
}
