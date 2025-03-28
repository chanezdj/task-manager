"use client";

import { useState } from "react";
import { useNotificationsViewModel } from "@/app/(authenticated)/notification/view-model";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";

const NotificationList = () => {
  const { notifications, isLoading, error, handleMarkAsSeen } =
    useNotificationsViewModel();
  const [filter, setFilter] = useState("all");

  if (isLoading)
    return (
      <div className="p-6 border rounded-lg bg-white shadow-md w-[38rem] max-h-[500px] overflow-y-auto">
        <div className="flex justify-between items-center border-b pb-3">
          <h2 className="text-xl font-semibold">Notifications</h2>
          <div className="flex gap-2">
            <Button
              variant={filter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("all")}
            >
              Tous
            </Button>
            <Button
              variant={filter === "unread" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("unread")}
            >
              Non lus
            </Button>
          </div>
        </div>
        <div className="space-y-4 mt-4">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="animate-pulse space-y-2">
              <div className="h-5 bg-gray-300 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );

  if (error) return <p className="text-red-500">{error}</p>;

  const filteredNotifications =
    filter === "all"
      ? notifications
      : notifications.filter((notif) => !notif.read_at);

  return (
    <div className="p-6 border rounded-lg bg-white shadow-md w-[38rem] flex flex-col">
      <h2 className="text-xl font-semibold mb-4 flex items-center border-b pb-3">
        Notifications
      </h2>

      <div className="flex gap-2 mb-4">
        <button
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            filter === "all"
              ? "text-red-600 bg-red-100"
              : "text-gray-800 bg-white hover:bg-gray-200"
          }`}
          onClick={() => setFilter("all")}
        >
          All
        </button>

        {/* Bouton "Non lus" */}
        <button
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            filter === "unread"
              ? "text-red-700 bg-red-100"
              : "text-gray-800 bg-white hover:bg-gray-200"
          }`}
          onClick={() => setFilter("unread")}
        >
          Unread
        </button>
      </div>
      <ScrollArea className="h-[500px] w-full mt-1">
        <ul className="space-y-4 pr-2">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notif) => (
              <li
                key={notif.id}
                className={`p-4 border rounded-lg shadow-sm cursor-pointer transition-all ${
                  notif.read_at ? "bg-white" : "bg-gray-100"
                } hover:bg-gray-300`}
                onClick={() => {
                  handleMarkAsSeen(notif.id);
                  if (notif.data.url) {
                    window.location.href = notif.data.url;
                  }
                }}
              >
                <p className="text-base text-gray-700">
                  <span
                    className={`${
                      notif.read_at ? "text-gray-900" : "text-red-700"
                    } font-medium`}
                  >
                    {notif.data.title}
                  </span>
                  : {notif.data.message}
                </p>
                <p className="text-gray-500 text-sm mt-2">
                  {new Intl.DateTimeFormat("fr-FR", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }).format(new Date(notif.created_at))}
                </p>
              </li>
            ))
          ) : (
            <p className="text-gray-500 text-center py-10">
              Aucune notification trouvée
            </p>
          )}
        </ul>
      </ScrollArea>
    </div>
  );
};

export default NotificationList;
