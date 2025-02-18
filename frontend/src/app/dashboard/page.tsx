"use client";
import { useEffect, useState } from "react";
import { checkSession, logoutAction } from "@/actions/auth";

export default function Dashboard() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            const data = await checkSession();
            
            if (data) setUser(data);
           
            setLoading(false);
        };
        fetchUser();
    }, []);
  
    const handleLogout = async () => {
        await logoutAction();
        window.location.href = "/login"; // Assure une redirection propre après logout
    };

    if (loading) return <p>Chargement...</p>;

    return user ? (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="text-2xl font-bold">Bonjour, {user.email} !</h1>
            <p>Bienvenue sur votre tableau de bord.</p>
            <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded mt-4">
                Déconnexion
            </button>
        </div>
    ) : null;
}
