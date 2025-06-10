import {
  LineChart,
  Users,
  Layers,
  ShieldCheck,
  ClipboardList,
  CalendarCheck,
  ChevronDown,
  Settings,
  CheckCircle,
  GitBranch,
  ListTodo,
  Workflow,
  FileCheck2,
  FolderKanban,
  Gauge,
  ArrowUpCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { JSX, useState } from "react";
import { usePathname } from "next/navigation";
import DjezzyLogo from "./ui/DjezzyLogo";

export function Sidebar({ isOpen }: { isOpen: boolean }) {
  const [openSubmenus, setOpenSubmenus] = useState<Record<string, boolean>>({
    settings: false,
  });
  const pathname = usePathname();

  const toggleSubmenu = (menu: string) => {
    setOpenSubmenus((prev) => ({
      ...prev,
      [menu]: !prev[menu],
    }));
  };

  const mainItems = [
    {
      href: "/dashboard",
      icon: <LineChart size={20} />,
      label: "Dashboard",
    },
    {
      href: "/myactivities/myprojects",
      icon: <FolderKanban size={20} />,
      label: "Projects",
    },
    {
      href: "/myactivities/mysrs",
      icon: <FileCheck2 size={20} />,
      label: "Services-request",
    },
    {
      href: "/myactivities/myqtd",
      icon: <Workflow size={20} />,
      label: "Daily Activities",
    },
    {
      href: "/activities",
      icon: <CalendarCheck size={20} />,
      label: "All activities",
    },
    {
      href: "/users",
      icon: <Users size={20} />,
      label: "Actors",
    },
    {
      href: "/tasks",
      icon: <ListTodo size={20} />,
      label: "Tasks",
    },
  ];

  const settingsItems = [
    {
      href: "/roles",
      icon: <ShieldCheck size={20} />,
      label: "Roles",
    },
    {
      href: "/services",
      icon: <Layers size={20} />,
      label: "Services",
    },
    {
      href: "/typeActivities",
      icon: <ClipboardList size={20} />,
      label: "Activity Types",
    },

    {
      href: "/status",
      icon: <CheckCircle size={20} />,
      label: "Status",
    },
    {
      href: "/weight",
      icon: <Gauge size={20} />,
      label: "Weight",
    },
    {
      href: "/channel",
      icon: <GitBranch size={20} />,
      label: "Channels",
    },
    {
      href: "/priority",
      icon: <ArrowUpCircle size={20} />,
      label: "Priorities",
    },
  ];

  return (
    <aside
      className={cn(
        "h-screen bg-gray-100 dark:bg-gray-900 flex flex-col",
        "transition-all duration-300 ease-in-out",
        isOpen ? "w-64" : "w-20"
      )}
    >
      {/* Logo Section - version alignée */}
      <div
        className={cn(
          "h-16 flex items-center",
          isOpen ? "pl-4 pr-4" : "pl-4 pr-0 justify-center"
        )}
      >
        <div className="h-16 flex items-center px-4 space-x-14">
          <DjezzyLogo //className="w-8 h-8"
          />
          <span
            className={cn(
              "text-lg font-bold  text-gray-700 transition-opacity duration-300 whitespace-nowrap overflow-hidden",
              !isOpen && "opacity-0 hidden"
            )}
          >
            Planit Djezzy
          </span>
        </div>
      </div>

      {/* Navigation avec scroll personnalisé */}
      <nav className="flex-1 flex flex-col p-2 overflow-y-auto scrollbar-thin scrollbar-thumb-red-500 scrollbar-track-transparent scrollbar-thumb-rounded-full scrollbar-left">
        <div className="space-y-1">
          {mainItems.map((item) => (
            <SidebarItem
              key={item.href}
              href={item.href}
              icon={item.icon}
              label={item.label}
              isOpen={isOpen}
            />
          ))}
        </div>

        {/* Settings Dropdown */}
        <div className="mt-auto pt-4">
          <button
            onClick={() => toggleSubmenu("settings")}
            className={cn(
              "flex items-center gap-3 p-3 rounded-lg w-full",
              "hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors",
              "text-gray-700 dark:text-gray-300 font-medium",
              (openSubmenus.settings || pathname.startsWith("/settings")) &&
                "bg-gray-100 dark:bg-gray-800"
            )}
          >
            <div className="flex items-center justify-center w-6 h-6">
              <Settings size={20} strokeWidth={1.8} />
            </div>
            {isOpen && (
              <>
                <span className="flex-1 text-left">Settings</span>
                <ChevronDown
                  size={18}
                  strokeWidth={1.8}
                  className={cn(
                    "transition-transform duration-200",
                    openSubmenus.settings ? "rotate-180" : ""
                  )}
                />
              </>
            )}
          </button>

          {openSubmenus.settings && isOpen && (
            <div className="mt-1 ml-2 pl-6 space-y-1 border-l-2 border-gray-200 dark:border-gray-700">
              {settingsItems.map((item) => (
                <SidebarItem
                  key={item.href}
                  href={item.href}
                  icon={item.icon}
                  label={item.label}
                  isOpen={isOpen}
                  isSubItem
                />
              ))}
            </div>
          )}
        </div>
      </nav>
    </aside>
  );
}

function SidebarItem({
  href,
  icon,
  label,
  isOpen,
  isSubItem = false,
}: {
  href: string;
  icon: JSX.Element;
  label: string;
  isOpen: boolean;
  isSubItem?: boolean;
}) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 p-3 rounded-lg",
        "hover:bg-gray-200   hover:text-red-600 hover:font-bold dark:hover:bg-gray-800 transition-colors",
        isActive
          ? "bg-gray-200  text-red-600 font-bold dark:bg-primary-900/30 dark:text-primary-400"
          : "text-gray-700 dark:text-gray-300",
        !isOpen && "justify-center",
        isSubItem && "text-sm py-2"
      )}
    >
      <div
        className={cn(
          "flex items-center justify-center w-6 h-6",
          isActive && "text-primary-600 dark:text-primary-400"
        )}
      >
        {icon}
      </div>
      {isOpen && <span className="flex-1">{label}</span>}
    </Link>
  );
}
