import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginAction } from "@/actions/auth";

export function useLogin() {
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);

    const handleLogin = async (email: string, password: string) => {
        const response = await loginAction(email, password);
        if (response?.success) {
            router.push("/dashboard");
        } else {
            setError(response?.error || "Email or password incorrect.");
        }
    };

    return { handleLogin, error };
}
