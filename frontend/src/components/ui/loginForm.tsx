"use client";
import { useState } from "react";
import { Mail, Eye, EyeOff } from "lucide-react";
import { Handler } from "@/hooks/handler";
import Link from "next/link";
import Image from "next/image";

export default function LoginForm() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const { handleAuth, error, success } = Handler();

    const handleSubmit = async (e) => {
        e.preventDefault();
        handleAuth(isLogin, email, password, confirmPassword);
    };

    return (
        <main className="h-screen flex items-center justify-center">
            <div className="flex w-[900px] border border-gray-300 shadow-lg rounded-lg overflow-hidden bg-white">
                {/* Image à gauche */}
                <div className="w-1/2 flex items-center justify-center">
                    <Image src="/meeting.jpg" alt="Illustration" width={450} height={450} priority className="h-full object-cover" />
                </div>

                {/* Formulaire à droite */}
                <div className="w-1/2 p-8 relative flex flex-col justify-center">
                    <Image src="/logo.png" alt="Djezzy Logo" width={80} height={80} className="absolute top-0 left-0" />

                    {/* Liens Login / Sign Up */}
                    <div className="absolute top-4 right-4 flex gap-4">
                        <span className={`cursor-pointer font-bold ${isLogin ? "text-black" : "text-gray-600 hover:text-gray-800"}`} 
                            onClick={() => setIsLogin(true)}>
                            Login
                        </span>
                        <span className={`cursor-pointer font-bold ${!isLogin ? "text-black" : "text-gray-600 hover:text-gray-800"}`} 
                            onClick={() => setIsLogin(false)}>
                            Sign Up
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold mb-4 mt-10">{isLogin ? "SIGN IN" : "SIGN UP"}</h2>
                    <p className="text-gray-500 text-sm mb-6">
                        {isLogin ? "Sign in to continue to our application" : "Create an account to access the platform"}
                    </p>
                    {error && <p className="text-red-500">{error}</p>}
                    {success && <p className="text-green-500">{success}</p>}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="relative">
                            <input 
                                type="email" 
                                placeholder="Email" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                className="w-full p-2 border border-gray-300 rounded bg-white focus:bg-white"
                                required 
                            />
                            <Mail className="absolute right-3 top-3 text-red-400" />
                        </div>
                        <div className="relative">
                            <input 
                                type={showPassword ? "text" : "password"} 
                                placeholder="Password" 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                className="w-full p-2 border border-gray-300 rounded bg-white"
                                required 
                            />
                            {showPassword ? (
                                <EyeOff className="absolute right-3 top-3 cursor-pointer text-red-500" onClick={() => setShowPassword(false)} />
                            ) : (
                                <Eye className="absolute right-3 top-3 cursor-pointer text-red-400" onClick={() => setShowPassword(true)} />
                            )}
                        </div>
                        {!isLogin && (
                            <input 
                                type="password" 
                                placeholder="Confirm Password" 
                                value={confirmPassword} 
                                onChange={(e) => setConfirmPassword(e.target.value)} 
                                className="w-full p-2 border border-gray-300 rounded bg-white"
                                required 
                            />
                        )}
                        <button type="submit" className="w-full bg-red-500 text-white p-2 rounded hover:bg-red-600">
                            {isLogin ? "Sign In" : "Sign Up"}
                        </button>
                    </form>

                    {isLogin && (
                        <div className="text-sm text-gray-600 mt-4">
                            <Link href="/forgot-password" className="hover:underline">Forgot password?</Link>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
