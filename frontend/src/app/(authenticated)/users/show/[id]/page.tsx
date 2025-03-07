"use client";
import { useParams } from "next/navigation";
import UserDetails from "@/app/(authenticated)/users/_comp/profileDetail";

export default function UserShow() {
  const params = useParams(); // Récupère l'ID depuis l'URL
  const userId = params.id ? parseInt(params.id as string, 10) : null;
  console.log("id rccupre est : ", userId);
  return <UserDetails userId={userId} />;
}
