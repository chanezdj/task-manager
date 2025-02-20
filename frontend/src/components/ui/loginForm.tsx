"use client";
import { useState } from "react";
import { useLogin } from "@/hooks/useLogin";
import EmailInput from "./inputs/EmailInput";
import PasswordInput from "./inputs/PasswordInput";
import AuthImage from "./AuthImage";
import DjezzyLogo from "./DjezzyLogo";
import Link from "next/link";
import Button from "./Button";



export default function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    
    const { handleLogin, error } = useLogin();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        handleLogin(email, password);
    };

    return (
        <main className="h-screen flex items-center justify-center">
            <div className="flex w-[900px] border border-gray-300 shadow-lg rounded-lg overflow-hidden bg-white">
                {/* Image à gauche */}
                <div className="w-1/2 flex items-center justify-center">
                    <AuthImage />
                </div>

                {/* Formulaire à droite */}
                <div className="w-1/2 p-8 relative flex flex-col justify-center">
                    <DjezzyLogo/>

                    <h2 className="text-2xl font-bold mb-4 mt-10">SIGN IN</h2>
                    <p className="text-gray-500 text-sm mb-6">Sign in to continue to our application</p>
                    {error && <p className="text-red-500">{error}</p>}

                    <form onSubmit={handleSubmit} className="space-y-4">
                     
                            <EmailInput value={email} onChange={(e) => setEmail(e.target.value)} />
                            <PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} />
                           
        
                    <Button type="submit" label={"Sign In"} />
                    </form>

                   
                    <div className="text-sm text-gray-600 mt-2">
                        Don&apos;t have an account? <Link href="/register" className="text-red-500 hover:underline">Sign Up</Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
