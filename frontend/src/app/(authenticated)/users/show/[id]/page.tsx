"use client";
import { useParams } from "next/navigation";
import UserDetails from "@/app/(authenticated)/users/_comp/profileDetail";

export default function UserShow() {
  const params = useParams(); // Récupère l'ID depuis l'URL
  const userId = typeof params === "string" ? parseInt(params, 10) : null;

  return <UserDetails userId={userId} />;
}
