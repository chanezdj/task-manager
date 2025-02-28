"use client";
import { useEffect, useState } from "react";
import { checkSession, logoutAction } from "@/actions/auth";
import {  User,userSchema } from "@/lib/definitions/ModelUser";
import Button from "@/components/ui/Buttonl";
export default function Dashboard() {
    const [user, setUser] = useState<User | null>(null);

    const [loading, setLoading] = useState(true);
    const [isLoggingOut, setIsLoggingOut] = useState(false); // 🟠 État pour le loading du bouton

    useEffect(() => {
        const fetchUser = async () => {
            const data = await checkSession();
            const parsedData = userSchema.safeParse(data);
    
            if (parsedData.success) {
                setUser(parsedData.data);
            
            }else{
                console.error("Erreur de validation Zod:", parsedData.error);
            }
           
            setLoading(false);
        };
        fetchUser();
    }, []);
  
    const handleLogout = async () => {
        setIsLoggingOut(true)
        await logoutAction();
        window.location.href = "/login"; // Assure une redirection propre après logout
    };

    if (loading) return <p>Chargement...</p>;

    return user ? (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="text-2xl font-bold">Bonjour, {user.email } !</h1>
            <p>Bienvenue sur votre tableau de bord.</p>
            <Button onClick={handleLogout} loading={isLoggingOut} className=" px-4 py-2 rounded mt-4" label="logout"></Button>
         
        </div>
    ) : null;
}
