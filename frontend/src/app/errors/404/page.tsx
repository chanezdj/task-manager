"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import error from "@/assets/images/404.jpg";
import Image from "next/image";

export default function ForbiddenPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-white">
      <Image
        src={error} // Assurez-vous que l'image est bien dans "public/assets/images/"
        alt="404 Not found"
        width={1100}
        height={1100}
        className="mb-4"
      />
      <p className="text-lg font-semibold text-gray-700 mb-6">
          Oops! The page you are looking for doesn’t exist or has been moved.
        </p>
    
      <Button className="mt-4 bg-red-600" onClick={() => router.push("/dashboard")}>
        Back to dashboard
      </Button>
    </div>
  );
}
