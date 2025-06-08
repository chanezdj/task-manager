"use client";
import { useDashboard } from "@/app/(authenticated)/dashboard/view-model";
import SRByMonthChart from "@/app/(authenticated)/dashboard/_comp/SRByMonthChart";
import SRByWeightChart from "@/app/(authenticated)/dashboard/_comp/SRByWeightChart";
import SRByChannelChart from "@/app/(authenticated)/dashboard/_comp/SRByChannelChart";
import ProjectTimelineChart from "./_comp/ProjectByYearChart";
import SRByStatusChart from "./_comp/SRByStatusChart";
import TypeWeightChart from "@/app/(authenticated)/dashboard/_comp/ByTypeWeight";
import { LoaderIcon } from "lucide-react";
//import { Select, SelectItem } from "@/components/ui/select";

import SelectComponent from "@/components/Selectcomponents";
import ExportPDFButton from "./_comp/exportdashboard";

export default function DashboardPage() {
  const {
    srByMonth,
    srByWeight,
    srByChannel,
    loading,
    srByStatus,
    projectByYear,
    year,
    byTypeWeight,
    setYear,
    users,
    userId,
    allServices,
    setserviceSelected,
    selectedService,
    setUserId,
    loadingByUser,
  } = useDashboard();

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <LoaderIcon className="w-8 h-8 animate-spin text-emerald-600" />
      </div>
    );

  return (
    <div className="p-6 space-y-8 w-full">
      {" "}
      {/* Suppression de max-w-7xl */}
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 sticky top-0 z-20 bg-white/95 dark:bg-gray-800/95 py-1 border-b border-gray-300 dark:border-gray-700">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
            Program Analytics Dashboard
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
            program of year performance overview
          </p>
        </div>

        <div className="flex flex-col gap-2">
          {/* Export en haut */}
          <div className="flex justify-end">
            <ExportPDFButton />
          </div>

          {/* Ligne horizontale : Select + Year */}
          <div className="flex flex-wrap items-center gap-4">
            <SelectComponent
              options={allServices.map((service) => ({
                value: service.id as number,
                label: service.name,
              }))}
              value={selectedService ?? null}
              onChange={(value) =>
                setserviceSelected((value as number | null) ?? undefined)
              }
              placeholder="Select service"
              className="h-10 text-sm"
            />

            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Year:
              </label>
              <input
                type="number"
                value={year}
                onChange={(e) => setYear(parseInt(e.target.value))}
                className="w-28 px-3 py-2 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                min={2000}
                max={3000}
              />
            </div>
          </div>
        </div>
      </header>
      <div id="dashboard-to-export" className="w-full">
        <div className="grid grid-cols-1 gap-8 w-full">
          {/* Full-width Timeline - 100% */}
          <section className="w-full bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
            <div className="mb-5 pb-3 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-3">
                <span className="bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400 px-3 py-1.5 rounded-md text-sm font-medium">
                  TIMELINE
                </span>
                Project Evolution
              </h2>
            </div>
            <div className="h-[400px] w-full">
              <ProjectTimelineChart data={projectByYear} />
            </div>
          </section>

          {/* First Row: Monthly Service-Request (60%) + Status (40%) */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 w-full">
            <section className="lg:col-span-3 bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
              <div className="mb-5 pb-3 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Monthly Service request Development
                </h2>
              </div>
              <div className="h-[350px] w-full">
                <SRByMonthChart data={srByMonth} />
              </div>
            </section>

            <section className="lg:col-span-2 bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
              <div className="mb-5 pb-3 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Service-Request Status Distribution
                </h2>
              </div>
              <div className="h-[350px] w-full">
                <SRByStatusChart data={srByStatus} />
              </div>
            </section>
          </div>

          {/* Second Row: Channels (60%) + Weight (40%) */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 w-full">
            <section className="lg:col-span-3 bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
              <div className="mb-5 pb-3 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Service-Request By Channels
                </h2>
              </div>
              <div className="h-[300px] w-full">
                <SRByChannelChart data={srByChannel} />
              </div>
            </section>

            <section className="lg:col-span-2 bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
              <div className="mb-5 pb-3 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Service-Request Weight Distribution
                </h2>
              </div>
              <div className="h-[300px] w-full">
                <SRByWeightChart data={srByWeight} />
              </div>
            </section>
          </div>

          {/* Full-width Program Analysis - 100% */}
          <section className="w-full bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
            <div className="mb-5 pb-3 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Overview of Activities by Type and Weight (Global / by Actor)
              </h2>
            </div>
            <div className="h-[450px] w-full">
              {loadingByUser ? (
                <div className="flex justify-center items-center h-full">
                  <LoaderIcon className="w-8 h-8 animate-spin text-emerald-600" />
                </div>
              ) : (
                <TypeWeightChart
                  data={byTypeWeight}
                  users={users}
                  selectedUserId={userId}
                  onUserChange={setUserId}
                />
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
