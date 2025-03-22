"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { LucideIcon, Lock } from "lucide-react";

interface DetailsCardProps {
  title: string;
  description?: string;
  avatarUrl?: string;
  avatarFallback?: string;
  details: { icon: LucideIcon; label: string; value: string | number | JSX.Element; color?: string }[];
  permissions?: string[];
  historySections?: { title: string; content: JSX.Element }[];
}

export default function DetailsCard({ title, description, avatarUrl, avatarFallback, details, permissions, historySections }: DetailsCardProps) {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 p-6">
      <Card className="w-full max-w-3xl bg-white dark:bg-gray-800 shadow-xl border border-gray-300 dark:border-gray-700 rounded-2xl overflow-hidden">
        
        {/* Header avec Avatar */}
        <CardHeader className="text-center py-6 bg-gray-200 dark:bg-gray-700 flex flex-col items-center">
          {avatarUrl && (
            <Avatar className="w-20 h-20 border-4 border-gray-300 dark:border-gray-600 shadow-md mb-4">
              <AvatarImage src={avatarUrl} alt="Photo de profil" />
              <AvatarFallback className="text-xl font-bold text-gray-700 dark:text-gray-200">
                {avatarFallback}
              </AvatarFallback>
            </Avatar>
          )}
          <CardTitle className="text-3xl font-bold text-gray-900 dark:text-gray-100">{title}</CardTitle>
          {description && <p className="text-lg text-gray-600 dark:text-gray-300 mt-2">{description}</p>}
        </CardHeader>

        {/* Contenu avec détails */}
        <CardContent className="p-8 space-y-6 text-gray-800 dark:text-gray-300">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {details.map(({ icon: Icon, label, value, color = "text-blue-600" }, index) => (
              label === "Created at" || label === "Last updated" ? (
                <div className={`flex items-center gap-3 text-lg font-medium bg-gray-100 dark:bg-gray-700 p-3 rounded-lg shadow-sm ${label === "Created at" || label === "Last updated" ? "col-span-2" : ""}`}>
  <Icon className={`w-6 h-6 ${color}`} />
  <p className="text-lg font-medium">{label} :</p>
  <div className="text-lg font-semibold">{value}</div>
</div>

              ) : (
                <div key={index} className="flex items-center gap-3 text-lg font-medium bg-gray-100 dark:bg-gray-700 p-3 rounded-lg shadow-sm">
                  <Icon className={`w-6 h-6 ${color}`} />
                  <p className="text-lg font-medium">{label} :</p>
                  <div className="text-lg font-semibold">{value}</div>
                </div>
              )
            ))}
          </div>

          {/* Section Permissions */}
          {permissions && permissions.length > 0 && (
  <>
    <hr className="border-gray-400 my-4" />
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Lock className="w-6 h-6 text-gray-700 dark:text-gray-300" />
        <p className="text-xl font-bold">Permissions :</p>
      </div>
      <div className="flex flex-wrap gap-3">
        {permissions.map((perm, index) => (
          <span
            key={index}
            className="bg-gray-200 dark:bg-gray-700 px-4 py-2 rounded-lg shadow-md text-lg text-gray-600 dark:text-gray-100"
          >
            {perm}
          </span>
        ))}
      </div>
    </div>
  </>
)}
          {/* Section Historique */}
          {historySections && historySections.length > 0 && (
            <>
              <hr className="border-gray-400 my-4" />
              {historySections.map((section, index) => (
                <div key={index} className="mt-6">
                  <h2 className="text-xl font-semibold text-center">{section.title}</h2>
                  <div className="mt-4">{section.content}</div>
                </div>
              ))}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
