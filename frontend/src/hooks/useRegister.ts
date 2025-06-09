// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { registerAction } from "@/actions/auth";

// export function useRegister() {
//     const router = useRouter();
//     const [error, setError] = useState<string | null>(null);
//     const [loading, setLoading] = useState(false);

//     const handleRegister = async (email: string, password: string, confirmPassword: string) => {
//         if (password !== confirmPassword) {
//             setError("Passwords do not match.");
//             return;
//         }
//         setLoading(true);
//         const response = await registerAction({ email, password });
//         setLoading(false);
//         if (response?.success) {
//             router.push("/dashboard");
//         } else {
//             setError(response?.error || "Registration failed.");
//         }
//     };

//     return { handleRegister, error ,loading};
// }
