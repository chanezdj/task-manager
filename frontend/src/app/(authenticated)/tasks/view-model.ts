"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { listChannelAction } from "@/actions/channels";
import { listUsersAction } from "@/actions/users";
import { listStatusAction } from "@/actions/statuses";
import { listPriorityAction } from "@/actions/priorities";
import {
  createTaskAction,
  updateTaskAction,
  getTaskByIdAction,
  deleteTaskAction,
  listTaskAction,
} from "@/actions/task";
import { listActivitiesAction } from "@/actions/activities";

import { TaskData, taskSchema, TaskType } from "./model";
import { useAuth } from "@/context/AuthContext";

import { listTypeActivities } from "@/actions/typeActivities";

import { listServiceAction } from "@/actions/services";
import { ActivityDetailsType } from "../activities/model";
import { UserData } from "@/lib/definitions/ModelUser";
import { StatusType } from "../status/model";
import { PriorityType } from "../priority/model";
import { ChannelType } from "../channel/model";
import { ServiceData } from "../services/model";
import { TypeActivity } from "../typeActivities/model";

export function useTaskAction() {
  const [tasks, setTasks] = useState<TaskType[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<TaskType[]>([]);

  const router = useRouter();
  //const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [allActivitiesTypes, setAllActivitiesTypes] = useState<TypeActivity[]>(
    []
  );
  const [allUsers, setAllUsers] = useState<UserData[]>([]);
  const [allServices, setAllServices] = useState<ServiceData[]>([]);
  const [selectedService, setserviceSelected] = useState();
  const [allStatus, setAllStatus] = useState<StatusType[]>([]);
  const [allChannels, setAllChannels] = useState<ChannelType[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<TaskType | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const [visibleColumns, setVisibleColumns] = useState({
    title: true,
    description: true,
    start_date: true,
    due_date: true,
    end_date: true,

    status: true,
    priority: true,
    user: true,
    activity: false,
    channels: true,
    type_activity: false,
    progress: false,
    mandays: false,
  });
  interface Filters {
    [key: string]: string | undefined | number;

    activity_title: string;
    type_activity?: number;
    user_id?: number;
    status_id?: number;
    service_id?: number;
    channel_id?: number;
  }

  const [filters, setFilters] = useState<Filters>({
    activity_title: "",
    type_activity: undefined,
    user_id: undefined,
    status_id: undefined,
    service_id: undefined,
    channel_id: undefined,
  });

  const [filtersDraft, setFiltersDraft] = useState<Filters>({
    activity_title: "",
    type_activity: undefined,
    user_id: undefined,
    status_id: undefined,
    service_id: undefined,
    channel_id: undefined,
  });
  const { permissions, loadingp, user } = useAuth();
  const canEdit = !loadingp && permissions.includes("edit-task");
  const canDelete = !loadingp && permissions.includes("delete-task");
  const canCreate = !loadingp && permissions.includes("create-task");
  const showActionsColumn = canDelete || canEdit;
  const actor_id = !loadingp && user?.service_id;

  // const selectedService = watch("service_id");
  // const selectedActivityType = watch("type_activity_id");
  // const selectedStatus = watch("status_id");

  const handleUpdateTask = (taskId: string) => {
    router.push(`/tasks/update/${taskId}`);
  };
  const handleViewTask = (taskId: string) => {
    router.push(`/tasks/show/${taskId}`);
  };
  const handleCreateTask = () => {
    router.push(`/tasks/create`);
  };
  //Fonction de mise à jour des filtre
  const handleFilterChange = (
    name: keyof Filters,
    value: number | undefined | string
  ) => {
    setFiltersDraft((prevFilters) => ({
      ...prevFilters,
      [name]: value,
    }));
  };

  const applyFilters = () => {
    setFilters((prev) => ({
      ...prev,
      ...filtersDraft,
    }));
  };
  useEffect(() => {
    if (user && user?.service_id) {
      const serviceId = user.service_id;
      setFiltersDraft((prev) => ({
        ...prev,
        service_id: serviceId,
      }));
      setFilters((prev) => ({
        ...prev,
        service_id: serviceId,
      }));
    }
  }, [user]);

  useEffect(() => {
    async function fetchTasks() {
      setLoading(true);
      //console.log("filtre par ", filters);
      const [
        UsersRes,
        activityTypeRes,
        statusesRes,
        channelRes,
        result,
        ServicesRes,
      ] = await Promise.all([
        listUsersAction(undefined, undefined, {
          service_id: filters.service_id,
        }),
        listTypeActivities(),
        listStatusAction(),
        listChannelAction(),

        listTaskAction(filters, undefined, currentPage, perPage),
        listServiceAction(),
      ]);

      const ServicesData = ServicesRes.data.data;
      setAllServices(ServicesData);
      const UsersData = UsersRes.data.data;

      const activityTypeData = activityTypeRes.data;
      const StatusData = statusesRes.data;
      const channelData = channelRes.data;
      setAllUsers(UsersData);
      setAllChannels(channelData);
      setAllStatus(StatusData);
      setAllActivitiesTypes(activityTypeData);

      if (result.success) {
        setTasks(result.data.data);
        //console.log("task", result.data.data);
        setFilteredTasks(result.data.data);
        setTotalPages(result.data.meta.last_page);
      } else {
        setError(result.error || "Invalid data received.");
      }
      setLoading(false);
    }
    fetchTasks();
  }, [currentPage, perPage, filters]);

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Filter users based on search
  //useEffect(() => {
  //   if (!search) {
  //     setFilteredTasks(tasks);
  //   } else {
  //     const lowercasedSearch = search.toLowerCase();
  //     setFilteredTasks(
  //       tasks.filter(
  //         (task) =>
  //           task.activity.title.toLowerCase().includes(lowercasedSearch) ||
  //           task.user.lastname.toLowerCase().includes(lowercasedSearch) ||
  //           task.user.firstname.toLowerCase().includes(lowercasedSearch) ||
  //           task.title.toLowerCase().includes(lowercasedSearch) ||
  //           task.status.name.toLowerCase().includes(lowercasedSearch) ||
  //           task.activity.type_activity.name
  //             .toLowerCase()
  //             .includes(lowercasedSearch)
  //       )
  //     );
  //   }
  // }, [search, tasks]);
  const handleDeleteTask = async (taskId: string) => {
    setLoading(true);
    const result = await deleteTaskAction(taskId);

    if (result.success) {
      const updatedtasks = tasks.filter(
        (task) => task.id.toString() !== taskId
      );
      setTasks(updatedtasks);
      setFilteredTasks(updatedtasks); // Mise à jour correcte

      setTaskToDelete(null); // Fermer le modal après suppression
      setOpenSuccessDialog(true);
      window.location.reload();
    } else {
      setError(result.error || "An error occurred.");
    }
    setLoading(false);
  };

  return {
    tasks,
    filteredTasks,
    setserviceSelected,
    loading,
    allUsers,
    allStatus,
    allActivitiesTypes,
    error,
    visibleColumns,
    allChannels,
    showFilters,
    allServices,
    selectedService,
    setShowFilters,
    setVisibleColumns,
    handleUpdateTask,
    handleDeleteTask,
    handleFilterChange,
    filters,
    setFilters,
    applyFilters,
    filtersDraft,
    actor_id,
    setTaskToDelete,
    setOpenDeleteDialog,
    setOpenSuccessDialog,
    taskToDelete,
    openDeleteDialog,
    openSuccessDialog,

    canEdit,
    canDelete,
    canCreate,
    showActionsColumn,
    handleViewTask,
    handleCreateTask,
    perPage,
    setPerPage,
    currentPage,
    prevPage,
    nextPage,

    setCurrentPage,
    totalPages,
  };
}

export function useUpdateTask() {
  const { id, taskId } = useParams();
  const stringId = id?.toString();
  const stringTaskId = taskId?.toString();
  const isUpdate = !!taskId;

  const router = useRouter();
  const [allActivities, setAllActvities] = useState<ActivityDetailsType[]>([]);
  const [allUsers, setAllUsers] = useState<UserData[]>([]);
  const [allStatus, setAllStatus] = useState<StatusType[]>([]);
  const [allPriorities, setAllPriorities] = useState<PriorityType[]>([]);
  const [allChannels, setAllChannels] = useState<ChannelType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // React Hook Form avec validation Zod
  const {
    setValue,
    watch,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskData>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: "",
      description: "",
      start_date: "",
      due_date: "",
      end_date: "",

      status_id: undefined,
      priority_id: undefined,
      user_id: undefined,
      activity_id: undefined,
      channels: [],
      progress: undefined,
      mandays: 0,
    },
  });

  const selectedChannels = watch("channels");
  const selectedStatus = watch("status_id");
  const selectedPriority = watch("priority_id");
  const selectedUser = watch("user_id");
  const selectedActivity = watch("activity_id");
  const { user, loadingp } = useAuth();
  const actor_id = !loadingp && user?.service_id;

  useEffect(() => {
    async function fetchData() {
      try {
        const filters = user?.service_id ? { service_id: user.service_id } : {};
        const [channelsRes, actvityRes, statusRes, priorityRes, usersRes] =
          await Promise.all([
            listChannelAction(),
            listActivitiesAction(undefined, undefined, actor_id as number),
            listStatusAction(),
            listPriorityAction(),
            listUsersAction(undefined, undefined, filters),
          ]);

        const channelData = channelsRes.data;
        const activitiesData = actvityRes.data.data;

        const statusData = statusRes.data;
        const prioritiesData = priorityRes.data;
        const userData = usersRes.data.data;
        setAllChannels(channelData);
        setAllActvities(activitiesData);
        setAllStatus(statusData);
        setAllPriorities(prioritiesData);
        setAllUsers(userData);
        //console.log("new ", userData);

        if (isUpdate && stringTaskId) {
          // console.log("is update yes ", isUpdate);
          const taskRes = await getTaskByIdAction(stringTaskId);

          const taskData = taskRes.data;
          //console.log("data update", taskData);
          // Récupérer les anciennes valeurs
          setValue("activity_id", taskData.activity.id);
          setValue("user_id", taskData.user.id);
          setValue("title", taskData.title);
          setValue("description", taskData.description);
          setValue("start_date", taskData.start_date);
          setValue("due_date", taskData.due_date);
          setValue("end_date", taskData.end_date);
          setValue("status_id", taskData.status.id);
          setValue("priority_id", taskData.priority.id);

          setValue("progress", taskData.progress);
          setValue("mandays", taskData.mandays);
          //console.log("task service_id récupéré :", taskData.service_id);
          setValue(
            "channels",
            taskData.channels.map((channel: ChannelType) => channel.id)
          );
        }
      } catch (err) {
        console.error("Erreur lors du chargement des données :", err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [
    taskId,
    setValue,
    actor_id,
    isUpdate,
    user?.service_id,
    stringId,
    stringTaskId,
  ]);

  async function onSubmit(data: TaskData) {
    //console.log("Submitting data:", data);
    setIsSubmitting(true);
    try {
      if (isUpdate && stringTaskId) {
        await updateTaskAction(stringTaskId, data);
      } else {
        await createTaskAction(data);
      }

      if (id) {
        router.push(`/myactivities/${id}/Activitytasks/`);
      } else {
        router.push("/tasks");
      }
      setIsSubmitting(false);
    } catch (err) {
      console.error("Erreur lors de l'enregistrement :", err);
    }
  }
  //   console.log("📌 handleSubmit from useForm:", handleSubmit);
  //   console.log("📌 onSubmit function:", onSubmit);

  return {
    register,
    handleSubmit,
    onSubmit,
    setValue,
    selectedChannels,
    selectedActivity,
    selectedPriority,
    selectedStatus,
    selectedUser,
    allActivities,
    allChannels,
    allPriorities,
    allStatus,
    allUsers,
    isLoading,
    isUpdate,
    isSubmitting,

    errors,
  };
}
