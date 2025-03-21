"use client";

import { useParams } from "next/navigation";
import DetailTask from "@/app/(authenticated)/tasks/_comp/detailtask";

export default function TaskPage() {
  const { taskId } = useParams();

 
  

  // Convertir taskId en nombre
  const taskIdNumber = Number(taskId);
  
  

  if (isNaN(taskIdNumber)) {
    
    return <p className="text-red-500">Invalid Task ID.</p>;
  }

  return <DetailTask taskId={taskIdNumber} />;
}
