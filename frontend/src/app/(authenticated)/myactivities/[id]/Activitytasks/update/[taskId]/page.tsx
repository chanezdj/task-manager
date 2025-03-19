"use client";
import TaskFormPage from "@/app/(authenticated)/tasks/_comp/TaskForm";
import { useAuth } from "@/context/AuthContext";
import { useParams } from "next/navigation";

const CreateActivityTaskPage = () => {
  const { id } = useParams(); // Récupération des paramètres de l'URL
  const auth = useAuth(); // Récupération de l'utilisateur connecté

  // Conversion en nombre pour éviter les erreurs de type
  const activityId = id ? Number(id) : undefined;

  return (
    <TaskFormPage
      activityId={activityId}
      userId={auth?.user?.id}
      disableActivitySelection={true}
      disableUserSelection={true}
    />
  );
};

export default CreateActivityTaskPage;
