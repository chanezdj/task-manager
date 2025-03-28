"use client";

import { useState, useEffect, useCallback } from "react";
import { listNotificationsAction, markAsSeenAction } from "@/actions/users";
import { useRouter } from "next/navigation";

export const useNotificationsViewModel = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [unreadCount, setUnreadCount] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const fetchNotifications = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await listNotificationsAction();
      console.log("🔍 Notifications reçues :", result); // DEBUG
      if (result.success) {
        setNotifications(result.data.notifications);
        setUnreadCount(result.data.unread_count);
      } else {
        setError(result.error || "Erreur inconnue lors du chargement.");
      }
    } catch (err) {
      console.error("❌ Erreur lors du chargement des notifications :", err);
      setError("Impossible de charger les notifications.");
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const handleMarkAsSeen = async (id: string, url?: string) => {
    window.location.href = url;

    const result = await markAsSeenAction(id);
    if (result.success) {
      console.log("✅ Notification mise à jour !");
      // Rafraîchir la liste des notifications
      fetchNotifications();
    } else {
      console.error("❌ Erreur :", result.error);
    }
  };

  return {
    notifications,
    isLoading,
    error,
    handleMarkAsSeen,
    unreadCount,
    refreshNotifications: fetchNotifications,
  };
};
