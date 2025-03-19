"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import error from "@/assets/images/error403.png";
import Image from "next/image";

export default function ForbiddenPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-white">
      <Image
        src={error} // Assurez-vous que l'image est bien dans "public/assets/images/"
        alt="403 Forbidden"
        width={1100}
        height={1100}
        className="mb-4"
      />
    
      <Button className="mt-4 bg-red-600" onClick={() => router.push("/dashboard")}>
        Back to dashboard
      </Button>
    </div>
  );
}
