"use client";

import { useNotificationsViewModel } from "@/app/(authenticated)/notification/view-model";

const NotificationList = () => {
  const { notifications, isLoading, error } = useNotificationsViewModel();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="p-6 border rounded-lg bg-white shadow-md w-[38rem] h-[1700px] overflow-y-auto">
      <h2 className="text-xl font-semibold mb-4 flex items-center border-b pb-3">
        Notifications
      </h2>

      <ul className="space-y-6">
        {notifications.length > 0 ? (
          notifications.map((notif) => (
            <li key={notif.id} className="border-b pb-5 text-base">
              <strong className="text-gray-900 block text-lg">{notif.data.title}</strong>
              
              {/* Texte en full width pour ne rien cacher */}
              <p className="text-gray-700 whitespace-normal break-words">{notif.data.message}</p>

              {notif.data.url && (
                <a
                  href={notif.data.url}
                  target="_blank"
                  className="inline-block mt-2 text-blue-600 hover:text-blue-800 font-medium underline"
                >
                 See more→
                </a>
              )}

              <p className="text-gray-500 text-sm mt-2">
                {new Intl.DateTimeFormat("fr-FR", {
                  dateStyle: "medium",
                  timeStyle: "short",
                }).format(new Date(notif.data.created_at || notif.created_at))}
              </p>
            </li>
          ))
        ) : (
          <p className="text-gray-500 text-center py-10">Notification not found</p>
        )}
      </ul>
    </div>
  );
};

export default NotificationList;
