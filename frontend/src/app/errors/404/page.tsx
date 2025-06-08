"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button"; // Make sure the path is correct
import error from "@/assets/images/404.jpg";
import Image from "next/image";

export default function NotFoundPage() {
  const router = useRouter();

  return (
    <div className="flex items-center justify-center min-h-screen p-6 bg-white">
      {/* Left side - Image */}
      <div className="w-1/2 flex justify-center">
        <Image
          src={error}
          alt="404 Not Found"
          width={800}
          height={800}
          className="object-contain"
        />
      </div>

      {/* Right side - Text content */}
      <div className="flex flex-col items-start justify-center w-1/2 space-y-6 pl-4">
        <h1 className="text-5xl font-bold">
          <span className="text-violet-500">Oops!</span> Page not found
        </h1>
        <p className="text-xl text-gray-700">
          The page you are looking for does not exist or might have been moved.
        </p>
        <Button
          className="mt-4 bg-violet-500 text-white hover:bg-blue-700"
          onClick={() => router.push("/dashboard")}
        >
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
}
