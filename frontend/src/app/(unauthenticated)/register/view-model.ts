import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerAction } from "@/actions/auth";
import { SignUpFormInputs } from "./model";

export function useRegister() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRegister = async (data: SignUpFormInputs) => {
    if (data.password !== data.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    const response = await registerAction(data);
    setLoading(false);
    if (response?.success) {
      router.push("/dashboard");
    } else {
      setError(response?.error || "Registration failed.");
    }
  };

  return { handleRegister, error, loading };
}
