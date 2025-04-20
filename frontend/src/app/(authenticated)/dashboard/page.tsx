"use client";
import { useDashboard } from "@/app/(authenticated)/dashboard/view-model";
import SRByMonthChart from "@/app/(authenticated)/dashboard/_comp/SRByMonthChart";
import SRByWeightChart from "@/app/(authenticated)/dashboard/_comp/SRByWeightChart";
import SRByChannelChart from "@/app/(authenticated)/dashboard/_comp/SRByChannelChart";
import SRByStatusChart from "./_comp/SRByStatusChart";
import { LoaderIcon } from "lucide-react";

export default function DashboardPage() {
  const {
    srByMonth,
    srByWeight,
    srByChannel,
    loading,
    srByStatus,
    year,
    setYear,
  } = useDashboard();

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <LoaderIcon className="w-8 h-8 animate-spin text-gray-400" />
      </div>
    );

  return (
    <div className="p-6 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 sticky top-0 z-10 bg-white/80 backdrop-blur-sm pb-6">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard </h1>
        <div className="flex items-center gap-2">
          <label
            htmlFor="year-select"
            className="text-sm font-medium text-gray-700"
          >
            Year:
          </label>
          <input
            id="year-select"
            type="number"
            value={year}
            onChange={(e) => setYear(parseInt(e.target.value))}
            className="border border-gray-300 px-3 py-2 rounded-md text-sm w-24 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            min={2000}
            max={3000}
          />
        </div>
      </div>

      {/* Disposition organique */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Premier graphique - Pleine largeur */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold mb-6 text-gray-800">
            Évolution mensuelle
          </h2>
          <div className="h-[400px]">
            <SRByMonthChart data={srByMonth} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold mb-6 text-gray-800">
            Répartition by status
          </h2>
          <div className="h-[350px]">
            <SRByStatusChart data={srByStatus} />
          </div>
        </div>
      </div>

      {/* Deuxième ligne - Deux graphiques côte à côte */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold mb-6 text-gray-800">
            Répartition par canal
          </h2>
          <div className="h-[350px]">
            <SRByChannelChart data={srByChannel} />
          </div>
        </div>

        <SRByWeightChart data={srByWeight} />
      </div>
    </div>
  );
}
