import {
  Home,
  Users,
  Layers,
  ShieldCheck,
  Grid,
  Menu,
  ClipboardList,
  CalendarCheck,
  NotebookPen,
} from "lucide-react";
import { cn } from "@/lib/utils";

import Link from "next/link";
import DjezzyLogo from "./ui/DjezzyLogo";

export function Sidebar({ isOpen }: { isOpen: boolean }) {
  return (
    <aside
      className={cn(
        "h-screen bg-gray-100 shadow-sm flex flex-col  dark:bg-gray-900 transition-all h-screen transition-all duration-300",
        isOpen ? "w-52" : "w-16"
      )}
    >
      {/* Logo + Task App sur une seule ligne */}
      <div className="h-16 flex items-center px-4 space-x-14">
        <DjezzyLogo className="w-8 h-8" />
        <span
          className={cn(
            "text-lg font-bold transition-opacity duration-300 whitespace-nowrap overflow-hidden",
            !isOpen && "opacity-0 hidden"
          )}
        >
          Task App
        </span>
      </div>

      <nav className="flex flex-col gap-2 p-3 mt-4">
        <SidebarItem
          href="/dashboard"
          icon={<Home />}
          label="Dashboard"
          isOpen={isOpen}
        />
        <SidebarItem
          href="/services"
          icon={<Layers />}
          label="Services"
          isOpen={isOpen}
        />
       
        <SidebarItem
          href="/users"
          icon={<Users />}
          label="Users"
          isOpen={isOpen}
        />
        <SidebarItem
          href="/roles"
          icon={<ShieldCheck />}
          label="Roles"
          isOpen={isOpen}
        />
        <SidebarItem
          href="/typeActivities"
          icon={<ClipboardList />}
          label="Activity Types"
          isOpen={isOpen}
        />
         <SidebarItem
          href="/activities"
          icon={<NotebookPen />}
          label="Activities"
          isOpen={isOpen}
        />
        <SidebarItem
          href="/myactivities"
          icon={< CalendarCheck/>}
          label="My Activities"
          isOpen={isOpen}
        />
        <SidebarItem
          href="/status"
          icon={< CalendarCheck/>}
          label="Status"
          isOpen={isOpen}
        />
  
        <SidebarItem
          href="/priority"
          icon={< CalendarCheck/>}
          label="Priority"
          isOpen={isOpen}
        />
       <SidebarItem
          href="/channel"
          icon={< CalendarCheck/>}
          label="Channel"
          isOpen={isOpen}
        />
       
      </nav>
    </aside>
  );
}

function SidebarItem({ href, icon, label, isOpen }: any) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center font-bold gap-3 p-2.5 rounded-md",
        "hover:bg-gray-200 dark:hover:bg-transparent",
        !isOpen && "justify-center"
      )}
    >
      {icon}
      {isOpen && <span>{label}</span>}
    </Link>
  );
}
