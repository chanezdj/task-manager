"use client";

import {
  getSRByMonthAction,
  getSRByWeightAction,
  getSRByChannelAction,
  getSRByStatus,
  AllByUserAction,
  getProjectByYearAction,
} from "@/actions/dashboard";
import { listServiceAction } from "@/actions/services";
import { listUsersAction } from "@/actions/users";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";
import { ByTypeWeightData } from "./model";
import { ServiceData } from "../services/model";
import { User } from "./model";
import { Task } from "./model";

export function useDashboard() {
  const [byTypeWeight, setByTypeWeight] = useState<ByTypeWeightData>({
    SR: [],
    PROJECT: [],
    OTHERS: [],
  });

  const [userId, setUserId] = useState<number | null>(null);

  const [srByMonth, setSrByMonth] = useState([]);
  const [srByWeight, setSrByWeight] = useState([]);
  const [srByChannel, setSrByChannel] = useState([]);
  const [srByStatus, setSrByStatus] = useState([]);
  const [projectByYear, setProjectByYear] = useState([]);
  const [loading, setLoading] = useState(true);
  const [allServices, setAllServices] = useState<ServiceData[]>([]);
  const { user } = useAuth();
  const [selectedService, setserviceSelected] = useState<number | undefined>(
    undefined
  );

  const [year, setYear] = useState(new Date().getFullYear());
  const [users, setUsers] = useState<User[]>([]);

  const [loadingByUser, setLoadingByUser] = useState(false);
  useEffect(() => {
    if (user && user?.service?.id) {
      setserviceSelected(user.service.id);
    }
  }, [user]);

  useEffect(() => {
    if (selectedService === undefined) return;
    async function fetchData() {
      try {
        setLoading(true);
        const [
          monthRes,
          weightRes,
          channelRes,
          statusRes,
          projectRes,
          //typeWeightRes,
          usersRes,
          ServicesRes,
        ] = await Promise.all([
          getSRByMonthAction(year, selectedService),
          getSRByWeightAction(year, selectedService),
          getSRByChannelAction(year, selectedService),
          getSRByStatus(year, selectedService),
          getProjectByYearAction(year, selectedService),
          // AllByUserAction(year, userId),

          listUsersAction(undefined, undefined, {
            service_id: selectedService,
          }),
          listServiceAction(),
        ]);
        const ServicesData = ServicesRes.data.data;
        setAllServices(ServicesData);

        if (monthRes.success) setSrByMonth(monthRes.data);
        if (weightRes.success) setSrByWeight(weightRes.data);
        if (channelRes.success) setSrByChannel(channelRes.data);
        if (statusRes.success) setSrByStatus(statusRes.data);
        // if (typeWeightRes.success) setByTypeWeight(typeWeightRes.data);
        if (usersRes.success) setUsers(usersRes.data.data);

        if (projectRes.success) {
          //console.log(projectRes.data);
          const formattedTasks = projectRes.data.map(
            (task: Task, index: number) => {
              const startDate = task.start ? new Date(task.start) : new Date();
              const endDate = task.end_date
                ? new Date(task.end_date)
                : task.due_date
                ? new Date(task.due_date)
                : new Date();

              const duration = Math.ceil(
                (+endDate - +startDate) / (1000 * 60 * 60 * 24)
              );

              return {
                id: task.id || index,
                name: task.name || "Sans titre",
                start: new Date(task.start ?? Date.now()),

                end: endDate,
                endtolip: task.end_date,
                due: task.due_date,
                launch: task.launch_date,
                duration,
                color: task.color,
                status: task.status || "not defined",
                type: "task", // ✅ IMPORTANT
                progress: 0,
                styles: {
                  backgroundColor: task.color,
                  backgroundSelectedColor: task.color,
                },
              };
            }
          );

          setProjectByYear(formattedTasks);
          //console.log("formattedTasks", formattedTasks);
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
    //console.log(userId);
  }, [year, selectedService]);

  useEffect(() => {
    async function fetchByTypeWeight() {
      try {
        setLoadingByUser(true);
        const res = await AllByUserAction(
          year,
          userId ?? undefined,
          selectedService
        );

        if (res.success) {
          setByTypeWeight(res.data);
        }
      } catch (error) {
        console.error("Error fetching byTypeWeight:", error);
      } finally {
        setLoadingByUser(false);
      }
    }

    fetchByTypeWeight();
  }, [userId, year, selectedService]); // ✅ met à jour uniquement quand l'user ou l'année change

  return {
    srByMonth,
    srByWeight,
    srByChannel,
    srByStatus,
    projectByYear,
    byTypeWeight,
    loadingByUser,
    loading,
    year,
    users,
    userId,
    setUserId,
    setYear,
    allServices,
    setserviceSelected,
    selectedService,
  };
}
