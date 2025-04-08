"use client";

import { useState } from "react";
import { useNotificationsViewModel } from "@/app/(authenticated)/notification/view-model";
import { ScrollArea } from "@/components/ui/scroll-area";

const NotificationList = () => {
  const { notifications, isLoading, error, handleMarkAsSeen } =
    useNotificationsViewModel();
  const [filter, setFilter] = useState("all");

  if (isLoading)
    return (
      <div className="p-6 border rounded-lg bg-white dark:bg-zinc-900 dark:border-zinc-700 shadow-md w-[38rem] max-h-[500px] overflow-y-auto">
        <div className="flex justify-between items-center border-b dark:border-zinc-700 pb-3">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">
            Notifications
          </h2>
        </div>
        <div className="space-y-4 mt-4">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="animate-pulse space-y-2">
              <div className="h-5 bg-gray-300 dark:bg-zinc-700 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 dark:bg-zinc-600 rounded w-full"></div>
              <div className="h-4 bg-gray-200 dark:bg-zinc-600 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );

  if (error) return <p className="text-red-500 dark:text-red-400">{error}</p>;

  const filteredNotifications =
    filter === "all"
      ? notifications
      : notifications.filter((notif) => !notif.read_at);

  return (
    <div className="p-6 border rounded-lg bg-white dark:bg-zinc-900 dark:border-zinc-700 shadow-md w-[38rem] flex flex-col">
      <h2 className="text-xl font-semibold mb-4 flex items-center border-b dark:border-zinc-700 pb-3 text-zinc-900 dark:text-white">
        Notifications
      </h2>

      <div className="flex gap-2 mb-4">
        <button
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            filter === "all"
              ? "text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-950"
              : "text-gray-800 dark:text-white bg-white dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700"
          }`}
          onClick={() => setFilter("all")}
        >
          All
        </button>

        <button
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            filter === "unread"
              ? "text-red-700 dark:text-red-400 bg-red-100 dark:bg-red-950"
              : "text-gray-800 dark:text-white bg-white dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700"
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
                  notif.read_at
                    ? "bg-white dark:bg-zinc-800"
                    : "bg-gray-100 dark:bg-zinc-700"
                } hover:bg-gray-300 dark:hover:bg-zinc-600 border-gray-200 dark:border-zinc-700`}
                onClick={() => {
                  handleMarkAsSeen(notif.id);
                  if (notif.data.url) {
                    window.location.href = notif.data.url;
                  }
                }}
              >
                <p className="text-base text-gray-700 dark:text-zinc-200">
                  <span
                    className={`${
                      notif.read_at
                        ? "text-gray-900 dark:text-white"
                        : "text-red-700 dark:text-red-400"
                    } font-medium`}
                  >
                    {notif.data.title}
                  </span>
                  : {notif.data.message}
                </p>
                <p className="text-gray-500 dark:text-zinc-400 text-sm mt-2">
                  {new Intl.DateTimeFormat("fr-FR", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }).format(new Date(notif.created_at))}
                </p>
              </li>
            ))
          ) : (
            <p className="text-gray-500 dark:text-zinc-400 text-center py-10">
             Notifications not found
            </p>
          )}
        </ul>
      </ScrollArea>
    </div>
  );
};

export default NotificationList;
