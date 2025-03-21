import {
  Home,
  LineChart,
  Users,
  Layers,
  ShieldCheck,
  Grid,
  Menu,
  ClipboardList,
  CalendarCheck,
  NotebookPen,
  ChevronDown,
  Settings,
  CheckCircle,
  ArrowUpCircle,
  GitBranch,
  ListTodo,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import DjezzyLogo from "./ui/DjezzyLogo";

export function Sidebar({ isOpen }: { isOpen: boolean }) {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "h-screen bg-gray-100 shadow-sm flex flex-col dark:bg-gray-900 transition-all duration-300",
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
        <SidebarItem href="/dashboard" icon={<LineChart />} label="Dashboard" isOpen={isOpen} />
        <SidebarItem href="/myactivities" icon={<NotebookPen />} label="My Activities" isOpen={isOpen} />

        {/* Menu déroulant Settings */}
        <div className="relative">
          <button
            onClick={() => setIsSettingsOpen(!isSettingsOpen)}
            className={cn(
              "flex items-center font-bold gap-3 p-3 rounded-md w-full transition-all",
              "hover:bg-gray-200 dark:hover:bg-gray-700",
              isSettingsOpen || pathname.startsWith("/settings") ? "bg-gray-200 dark:bg-gray-700" : ""
            )}
          >
            <Settings />
            {isOpen && <span>Settings</span>}
            {isOpen && <ChevronDown className={`ml-auto transition-transform ${isSettingsOpen ? "rotate-180" : ""}`} />}
          </button>

          {isSettingsOpen && (
            <div className="mt-2 bg-gray-100 dark:bg-gray-800 rounded-md w-full p-2">
              <SidebarItem href="/services" icon={<Layers />} label="Services" isOpen={isOpen} />
              <SidebarItem href="/users" icon={<Users />} label="Users" isOpen={isOpen} />
              <SidebarItem href="/roles" icon={<ShieldCheck />} label="Roles" isOpen={isOpen} />
              <SidebarItem href="/activities" icon={<CalendarCheck />} label="Activities" isOpen={isOpen} />
              <SidebarItem href="/typeActivities" icon={<ClipboardList />} label="Activity Types" isOpen={isOpen} />
              <SidebarItem href="/tasks" icon={<ListTodo />} label="Tasks" isOpen={isOpen} />
              <SidebarItem href="/status" icon={<CheckCircle />} label="Status" isOpen={isOpen} />
              <SidebarItem href="/priority" icon={<ArrowUpCircle />} label="Priority" isOpen={isOpen} />
              <SidebarItem href="/channel" icon={<GitBranch />} label="Channel" isOpen={isOpen} />
            </div>
          )}
        </div>
      </nav>
    </aside>
  );
}

function SidebarItem({ href, icon, label, isOpen }: { href: string; icon: JSX.Element; label: string; isOpen: boolean }) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center font-bold gap-3 p-2.5 rounded-md transition-all",
        "hover:bg-gray-200 dark:hover:bg-gray-700",
        isActive ? "bg-gray-200 dark:bg-gray-700" : "",
        !isOpen && "justify-center"
      )}
    >
      {icon}
      {isOpen && <span>{label}</span>}
    </Link>
  );
}
