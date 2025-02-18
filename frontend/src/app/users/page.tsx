"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { login, checkSession } from "@/actions/auth";
import Link from "next/link";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);

    useEffect(() => {
        checkSession().then((user) => {
            if (user) router.push("/users");
        });
    }, []);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError(null);

        const success = await login(email, password);
        if (success) {
            router.push("/users");
        } else {
            setError("Connexion échouée. Vérifiez vos identifiants.");
        }
    };

    return (
        <div>
            <h1>Connexion</h1>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <form onSubmit={handleLogin}>
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="submit">Se connecter</button>
            </form>
            <p className="mt-4">
                Pas de compte ?{" "}
                <Link href="/register" className="text-blue-600 hover:underline">
                    Inscrivez-vous ici
                </Link>
            </p>
        </div>
    );
}
