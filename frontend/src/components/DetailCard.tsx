"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LucideIcon } from "lucide-react";
import { JSX } from "react";

interface DetailsCardProps {
  title: string;
  description?: string;
  avatarUrl?: string;
  avatarFallback?: string;
  details?: {
    icon: LucideIcon;
    label: string;
    value: string | number | JSX.Element;
    color?: string;
  }[];
  children?: React.ReactNode;
}

export default function DetailsCard({
  title,
  description,
  avatarUrl,
  avatarFallback,
  details,
  children,
}: DetailsCardProps) {
  return (
    //<div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 p-6">
    <Card className="w-full max-w-3xl bg-white dark:bg-gray-800 shadow-xl border border-gray-300 dark:border-gray-700 rounded-2xl overflow-hidden">
      {/* Header avec Avatar */}
      <CardHeader className="text-center py-6 bg-gray-200 dark:bg-gray-700 flex flex-col items-center">
        {avatarUrl ? (
          <Avatar className="w-20 h-20 border-4 border-gray-300 dark:border-gray-600 shadow-md mb-4">
            <AvatarImage src={avatarUrl} alt="Photo de profil" />
            <AvatarFallback className="text-xl font-bold text-gray-700 dark:text-gray-200">
              {avatarFallback}
            </AvatarFallback>
          </Avatar>
        ) : null}

        <CardTitle className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          {title}
        </CardTitle>

        {description && (
          <p className="text-lg text-gray-600 dark:text-gray-300 mt-2">
            {description}
          </p>
        )}
      </CardHeader>

      {/* Contenu avec détails */}
      <CardContent className="p-8 space-y-0 text-gray-800 dark:text-gray-300">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {details &&
            details.map(({ icon: Icon, label, value, color }, index) => (
              <div
                key={index}
                className="flex items-center gap-3 text-lg font-medium bg-gray-100 dark:bg-gray-700 p-3 rounded-lg shadow-sm"
              >
                <Icon className={`w-6 h-6 ${color || "text-gray-500"}`} />
                <p className="text-lg font-medium">{label} :</p>
                <div className="text-lg font-semibold">{value}</div>
              </div>
            ))}
        </div>
        {children}
      </CardContent>
    </Card>
    //</div>
  );
}
