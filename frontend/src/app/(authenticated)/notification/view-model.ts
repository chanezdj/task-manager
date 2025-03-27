"use client";

import { useState, useEffect } from "react";
import { listNotificationsAction } from "@/actions/users";
import { Notification, NotificationSchema } from "./model";
import { z } from "zod";

export const useNotificationsViewModel = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  console.log("Notifications:", notifications, "Loading:", isLoading);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNotifications = async () => {
      setIsLoading(true);
      try {
        const result = await listNotificationsAction();
        console.log("🔍 Notifications reçues :", result.data); // DEBUG
        if (result.success) {
          // Validation des données avec Zod
          

          const parsedData = z
  .array(NotificationSchema)
  .parse(result.data);

          

          setNotifications(parsedData);
        } else {
          setError(result.error || "Erreur inconnue lors du chargement.");
        }
      } catch (err) {
        console.error("❌ Erreur lors du chargement des notifications :", err);
        setError("Impossible de charger les notifications.");
      }
      setIsLoading(false);
    };

    fetchNotifications();
  }, []);

  return { notifications, isLoading, error };
};
