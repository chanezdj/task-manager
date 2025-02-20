"use client";
import { useState } from "react";
import { useRegister } from "@/hooks/useRegister";
import EmailInput from "./inputs/EmailInput";
import PasswordInput from "./inputs/PasswordInput";
import AuthImage from "./AuthImage";
import DjezzyLogo from "@/components/ui/DjezzyLogo";
import Link from "next/link";
import Button from "./Button";

export default function RegisterForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const { handleRegister, error } = useRegister();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        handleRegister(email, password, confirmPassword);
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
                    <h2 className="text-2xl font-bold mb-4 mt-10">SIGN UP</h2>
                    <p className="text-gray-500 text-sm mb-6">Create an account to access the platform</p>
                    {error && <p className="error-text">{error}</p>}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <EmailInput value={email} onChange={(e) => setEmail(e.target.value)} />
                        <PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} />
                        <PasswordInput value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm Password" />
                        <Button  type="submit"  label={"Sign Up"}/>
                    </form>
                    <div className="text-sm text-gray-600 mt-2">
                    Already have an account?<Link href="/login" className="text-red-500 hover:underline"> Sign In</Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
