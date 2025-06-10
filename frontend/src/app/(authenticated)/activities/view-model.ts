import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  listActivitiesAction,
  deleteActivityAction,
  getActivityByIdAction,
  updateActivityAction,
  createActivityAction,
} from "@/actions/activities";
import { useParams } from "next/navigation";
import { ActivityData, ActivityDetailsType, ActivitySchema } from "./model";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { listServiceAction } from "@/actions/services";
import { listTypeActivities } from "@/actions/typeActivities";
import { useAuth } from "@/context/AuthContext";
import { listStatusAction } from "@/actions/statuses";
import { Service, ServiceData } from "../services/model";
import { StatusType } from "../status/model";
import { TypeActivity } from "../typeActivities/model";
type FiltersType = {
  title: string;
  service_id?: number | undefined;
  typeActivity_id?: number;
  status_id?: number;
  month: string;
  year: number;
};

export function useActivityList(typeFilter?: string) {
  const router = useRouter();
  const pathname = usePathname();
  const [allActivitiesTypes, setAllActivitiesTypes] = useState<TypeActivity[]>(
    []
  );
  const [allServices, setAllServices] = useState<ServiceData[]>([]);

  const [allStatus, setAllStatus] = useState<StatusType[]>([]);
  const [activities, setActivities] = useState<ActivityDetailsType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [activityToDelete, setActivityToDelete] =
    useState<ActivityDetailsType | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const currentYear = new Date().getFullYear();
  const { permissions, loadingp, user } = useAuth();

  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(8);
  const [totalPages, setTotalPages] = useState(1);
  const canEdit = !loadingp && permissions.includes("edit-activity");
  const canDelete = !loadingp && permissions.includes("delete-activity");
  const canCreate = !loadingp && permissions.includes("create-activity");
  const actor_id = !loadingp && user?.service_id;
  const canCreateOnly =
    !loadingp && !canCreate && permissions.includes("create-my-activity");
  const canEditOnly =
    !loadingp && !canEdit && permissions.includes("edit-my-activity");
  const canDeleteOnly =
    !loadingp && !canDelete && permissions.includes("delete-my-activity");
  const showActionsColumn = canDelete || canEdit;
  const showOnly = canEditOnly || canDeleteOnly;
  const [visibleColumns, setVisibleColumns] = useState({
    ID: false,
    Title: true,
    Description: true,
    StartDate: true,
    DueDate: true,
    EndDate: true,
    Status: true,
    ServiceId: true,
    TypeActivityId: true,
    mandays: true,
    weight: true,
    launch_date: true,
  });

  const [filters, setFilters] = useState(<FiltersType>{
    title: "",
    service_id: undefined,
    typeActivity_id: undefined,
    status_id: undefined,
    month: "",
    year: currentYear,
  });
  const [filtersDraft, setFiltersDraft] = useState<FiltersType>({
    title: "",
    service_id: undefined,
    typeActivity_id: undefined,
    status_id: undefined,
    month: "",
    year: currentYear,
  });
  useEffect(() => {
    if (user && user.service_id) {
      setFiltersDraft((prev) => ({
        ...prev,
        service_id: user.service_id,
      }));
      setFilters((prev) => ({
        ...prev,
        service_id: user.service_id,
      }));
    }
  }, [user]);

  useEffect(() => {
    async function fetchActivities() {
      setLoading(true);
      let serviceId = undefined;

      if (
        typeof pathname === "string" &&
        pathname.startsWith("/myactivities")
      ) {
        if (user?.service_id) {
          serviceId = user.service_id;
        }

        // if (pathname.includes("/myactivities/myprojects")) {
        //   console.log("Display My Projects", serviceId);
        // } else if (pathname.includes("/myactivities/mysrs")) {
        //   console.log("Display My SRs", serviceId);
        // } else if (pathname.includes("/myactivities/myqtd")) {
        //   console.log("Display My QTD Activities", serviceId);
        // } else {
        //   console.log("Display General My Activities", serviceId);
        // }
      }

      try {
        //console.log("filters", filters);
        const [ServicesRes, activityTypeRes, statusesRes, result] =
          await Promise.all([
            listServiceAction(),
            listTypeActivities(),
            listStatusAction(),
            listActivitiesAction(
              currentPage,
              perPage,
              serviceId,
              typeFilter ? { typeActivity: typeFilter } : filters
            ),
          ]);
        const ServicesData = ServicesRes.data.data;
        // console.log(ServicesData);
        const activityTypeData = activityTypeRes.data;
        const StatusData = statusesRes.data;

        setAllServices(ServicesData);

        setAllStatus(StatusData);
        setAllActivitiesTypes(activityTypeData);

        if (result.success && Array.isArray(result.data.data)) {
          setActivities(result.data.data);

          setTotalPages(result.data.meta.last_page);
        } else {
          setError(result.error || "Données invalides reçues.");
        }
      } catch (err) {
        setError("Une erreur s'est produite lors du chargement des activités.");
        console.error("Erreur de chargement :", err);
      }
      setLoading(false);
    }
    if (!loadingp && user) {
      fetchActivities();
    }
  }, [currentPage, perPage, filters, user, loadingp, pathname, typeFilter]);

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
  const handleFilterChange = (
    key: string | "date",
    value: number | number[] | null | string
  ) => {
    setFiltersDraft((prev) => {
      if (key === "date") {
        let date: Date;

        if (Array.isArray(value)) {
          // Si c'est un tableau [year, month], on l'utilise pour construire la date
          const [year, month] = value;
          date = new Date(year, month - 1); // mois en JS commence à 0
        } else if (value !== null) {
          date = new Date(value); // string ou number
        } else {
          date = new Date(); // valeur par défaut : maintenant
        }

        return {
          ...prev,
          month: (date.getMonth() + 1).toString(), // +1 pour avoir le vrai mois
          year: date.getFullYear(),
        };
      }

      return { ...prev, [key]: value };
    });
  };

  const applyFilters = () => {
    setFilters(filtersDraft);
  };

  const filteredActivities = activities.filter((activity) =>
    activity.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleUpdateActivity = (id: number) => {
    router.push(`/activities/update/${id}`);
  };

  const handleCreateActivity = () => {
    router.push(`/activities/create`);
  };

  const handleViewActivity = (id: number) => {
    router.push(`/activities/show/${id}`);
  };

  const handleDeleteActivity = async (
    activityToDelete: ActivityDetailsType
  ) => {
    if (!activityToDelete) return;
    try {
      //console.log("delete called,", activityToDelete);
      const response = await deleteActivityAction(activityToDelete.id);
      setActivities((prev) =>
        prev.filter(
          (activity: ActivityDetailsType) => activity.id !== activityToDelete.id
        )
      );
      if (response.success) {
      }
      setOpenDeleteDialog(false);
      setOpenSuccessDialog(true);
      window.location.reload();
    } catch (err) {
      setError("Erreur lors de la suppression de l'activité.");
      console.error("Erreur lors de la suppression :", err);
    } finally {
      setActivityToDelete(null);
    }
  };

  return {
    activities,
    loading,
    error,
    allActivitiesTypes,
    allServices,
    allStatus,
    showFilters,
    filters,
    setFilters,
    setShowFilters,
    handleUpdateActivity,
    handleCreateActivity,
    handleDeleteActivity,
    handleViewActivity,
    handleFilterChange,
    activityToDelete,
    setActivityToDelete,
    filteredActivities,
    search,
    actor_id,
    setSearch,
    openSuccessDialog,
    setOpenSuccessDialog,
    openDeleteDialog,
    setOpenDeleteDialog,
    visibleColumns,
    setVisibleColumns,
    canEdit,
    canCreate,
    canCreateOnly,
    canDeleteOnly,
    canEditOnly,
    canDelete,
    showActionsColumn,
    showOnly,
    currentPage,
    filtersDraft,
    applyFilters,
    totalPages,
    perPage,
    setPerPage,
    setCurrentPage,
    nextPage,
    prevPage,
  };
}

export function useActivityForm() {
  const { id } = useParams();

  const router = useRouter();
  const isUpdate = !!id;
  const [allServices, setAllServices] = useState<Service[]>([]);
  const [allStatus, setAllStatus] = useState<Service[]>([]);
  const [allActivitiesTypes, setAllActivitiesTypes] = useState<TypeActivity[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { loadingp, user } = useAuth();

  const service_id = (!loadingp && user?.service_id) ?? null;
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ActivityData>({
    resolver: zodResolver(ActivitySchema),
    defaultValues: {
      title: "",
      description: "",
      start_date: "",
      due_date: "",
      //end_date: "",
      launch_date: "",
      service_id: undefined,
      type_activity_id: undefined,
      status_id: undefined,
    },
  });
  const selectedService = watch("service_id");
  const selectedActivityType = watch("type_activity_id");
  const selectedStatus = watch("status_id");

  useEffect(() => {
    async function fetchData() {
      try {
        const [servicesRes, activityTypeRes, statusesRes] = await Promise.all([
          listServiceAction(),
          listTypeActivities(),
          listStatusAction(),
        ]);

        const servicesData = servicesRes.data.data;
        const activityTypeData = activityTypeRes.data;
        const StatusData = statusesRes.data;
        setAllServices(servicesData);

        setAllStatus(StatusData);
        setAllActivitiesTypes(activityTypeData);

        if (isUpdate) {
          const effectiveId = Array.isArray(id) ? id[0] : id;
          const activityRes = await getActivityByIdAction(effectiveId);
          const activityData = activityRes.data.data;

          setValue("title", activityData.title);
          setValue("description", activityData.description);
          setValue("start_date", activityData.start_date);
          setValue("due_date", activityData.due_date);
          //setValue("end_date", activityData.end_date);
          setValue("launch_date", activityData.launch_date);
          setValue("service_id", activityData.service.id);
          setValue(
            "status_id",
            activityData.status ? activityData.status.id : null
          );

          setValue("type_activity_id", activityData.type_activity.id);
        } else {
          if (typeof service_id === "number") {
            setValue("service_id", service_id);
          }
        }
      } catch (err) {
        console.error("Erreur lors du chargement des données :", err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [id, isUpdate, service_id, setValue]);

  async function onSubmit(data: ActivityData) {
    setIsSubmitting(true);
    try {
      let res; // Déclare `res` avant le bloc conditionnel

      if (isUpdate) {
        //console.log("is called update", data);
        const effectiveId = Array.isArray(id) ? id[0] : id;
        res = await updateActivityAction(effectiveId, data);
      } else {
        res = await createActivityAction(data);
      }

      // Vérifie si `res` est défini avant de l'utiliser
      if (res && res.success) {
        // console.log("✅ Mise à jour réussie :", res.data);
        router.push("/activities");
      } else {
        console.log("❌ Erreur lors de la mise à jour :");
        // if (res?.error?.response) {
        //   console.log("Détails de la réponse : ", res?.error.response.data); // Affiche la réponse complète
        // }
      }
      setIsSubmitting(false);
    } catch (err) {
      console.error("❌ Erreur dans onSubmit :", err);
      // if (err.response) {
      //   console.log("Détails de l'erreur : ", err.response.data); // Affiche la réponse complète en cas d'erreur
      // }
    }
  }

  return {
    register,
    handleSubmit,
    onSubmit,
    setValue,
    selectedService,
    selectedActivityType,
    allActivitiesTypes,
    allServices,
    errors,
    isUpdate,
    allStatus,
    selectedStatus,
    isSubmitting,
    isLoading,
  };
}
