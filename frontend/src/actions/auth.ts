"use server";

import { cookies } from "next/headers";

import axiosClient, { setAuthToken } from "@/api/axiosClient";
import { authApi } from "@/api/endPoints/auth";




export async function loginAction(email, password) {
    try {
        const response = await authApi.login({ email, password });

        const accessToken = response.data.data.token.access_token;
        const refreshToken = response.data.data.token.refresh_token;

        if (accessToken && refreshToken) {
            const cookieStore=await cookies();
            cookieStore.set("auth_token", accessToken, {
                httpOnly: true,
                secure: true,
                path: "/",
                maxAge: 60 * 60, // 1 heure
            });

            cookieStore.set("refresh_token", refreshToken, {
                httpOnly: true,
                secure: true,
                path: "/",
                maxAge: 60 * 60 * 24 * 7, // 7 jours
            });

            setAuthToken(accessToken);

            return { success: true };
        }

        return { success: false, error: "Token not received" };
    } catch (error) {
        return { success: false, error: error.response?.data?.message || "Une erreur est survenue." };
    }
}

export async function checkSession() {
    console.log("🔍 Vérification de la session...");
    const cookieStore = await cookies();
    let token = cookieStore.get("auth_token");

    if (!token) {
        console.log("⚠️ Aucun token trouvé, l'utilisateur est déconnecté.");
        return null;
    }

    try {
        const response = await authApi.checkUser() ;// Si 401, l'intercepteur se déclenche
        console.log("✅ Données de l'utilisateur :", response.data);
        return response.data;
    } catch (error) {
        console.log("❌ Impossible de récupérer les données utilisateur.");
        return null;
    }
}




export async function refreshToken() {
    const cookieStore = await cookies();
    const refresh_token = cookieStore.get("refresh_token");

    if (!refresh_token) return null;

    try {
        const response = await authApi.refresh({ refresh_token: refresh_token.value });

        const newAccessToken = response.data.data.access_token;
        const newRefreshToken = response.data.data.refresh_token;

        if (newAccessToken && newRefreshToken) {
           
            cookieStore.set("auth_token", newAccessToken, {
                httpOnly: true,
                secure: true,
                path: "/",
                maxAge: 60 * 60,
            });

            cookieStore.set("refresh_token", newRefreshToken, {
                httpOnly: true,
                secure: true,
                path: "/",
                maxAge: 60 * 60 * 24 * 7,
            });

            setAuthToken(newAccessToken);

            return newAccessToken;
        }
    } catch (error) {
        console.error("Erreur de rafraîchissement du token", error);
        logoutAction();
        return null;
    }
}

export async function registerAction(email, password) {
    try {
        const response = await authApi.register ( { 
        
            email, 
            password 
        });

        const accessToken = response.data.data.token.access_token;
        const refreshToken = response.data.data.token.refresh_token;

        if (accessToken && refreshToken) {
            const cookieStore = await cookies();
            cookieStore.set("auth_token", accessToken, {
                httpOnly: true,
                secure: true,
                path: "/",
                maxAge: 60 * 60, // 1 heure
            });

            cookieStore.set("refresh_token", refreshToken, {
                httpOnly: true,
                secure: true,
                path: "/",
                maxAge: 60 * 60 * 24 * 7, // 7 jours
            });

            setAuthToken(accessToken);

            return { success: true };
        }

        return { success: false, error: "Token not received" };
    } catch (error) {
        return { success: false, error: error.response?.data?.message || "Une erreur est survenue." };
    }
}


export async function logoutAction() {
    try {
        await authApi.logout();
    } catch (error) {
        console.error("Erreur lors de la déconnexion:", error);
    }
    const cookieStore=await cookies();
    cookieStore.delete("auth_token");
    cookieStore.delete("refresh_token");
    setAuthToken(null);
}
