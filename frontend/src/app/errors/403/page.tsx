"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

export default function ForbiddenPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-3xl font-bold text-red-500">🚫 Accès refusé</h1>
      <p className="mt-2 text-gray-600">
        Vous n’avez pas la permission d’accéder à cette page.
      </p>
      <Button className="mt-4" onClick={() => router.push("/dashboard")}>
        Retour à l'accueil
      </Button>
    </div>
  );
}
