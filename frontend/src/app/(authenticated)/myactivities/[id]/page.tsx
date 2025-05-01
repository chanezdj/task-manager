"use client";

import ActivityDetails from "@/app/(authenticated)/activities/_comp/ActivityDetails";
import { useParams } from "next/navigation";
import DetailsTasks from "../_comp/DetailsTask";
import { Button } from "@/components/ui/Button";
import { FileText } from "lucide-react";
import { generateActivityReport } from "@/lib/pdfGenerator";
import { cn } from "@/lib/utils";

export default function ActivityDetailPage() {
  const params = useParams();
  const activityId = params?.id ? parseInt(params.id as string, 10) : null;

  if (!activityId) {
    return <p>Loading...</p>;
  }

  const handleExportPDF = async () => {
    await generateActivityReport(activityId);
  };

  return (
    <div className="w-full max-w-[80vw] mx-auto">
      {/* Bouton et détails groupés avec espacement serré */}
      <div className="mb-6">
        {" "}
        {/* Marge uniquement en bas */}
        <div className="flex justify-end mb-2">
          {" "}
          {/* Réduction de la marge à mb-2 */}
          <Button
            onClick={handleExportPDF}
            className={cn(
              "gap-2 px-4 py-2 rounded-lg transition-all duration-300",
              "bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600",
              "shadow-md hover:shadow-lg active:shadow-inner",
              "text-white font-medium tracking-wide"
            )}
          >
            <FileText className="w-5 h-5" />
            Generate Report
          </Button>
        </div>
        <ActivityDetails activityId={activityId} /> {/* Collé sous le bouton */}
      </div>

      {/* Section Tâches */}
      <div>
        <h2 className="text-xl font-bold text-gray-700 mb-4 text-center">
          Activity Tasks
        </h2>
        <DetailsTasks activityId={activityId} />
      </div>
    </div>
  );
}
