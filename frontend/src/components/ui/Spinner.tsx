// 📌 src/components/ui/Spinner.js
import { LoaderCircle } from "lucide-react";

export default function Spinner() {
  return (
    <div className="flex justify-center items-center h-20">
      <LoaderCircle className="w-10 h-10 animate-spin text-gray-500" />
    </div>
  );
}
