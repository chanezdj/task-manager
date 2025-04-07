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
  ClipboardCheck,
  Workflow,
  FileCheck2,
  FolderKanban,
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
      <div className="h-16 flex items-center px-4 space-x-14">
        <DjezzyLogo className="w-8 h-8" />
        <span
          className={cn(
            "text-lg font-bold transition-opacity duration-300 whitespace-nowrap overflow-hidden",
            !isOpen && "opacity-0 hidden"
          )}
        >
          Planit Djezzy
        </span>
      </div>

      <nav className="flex flex-col gap-2 p-3 mt-4">
        <SidebarItem
          href="/dashboard"
          icon={
            <LineChart
              size={20}
              strokeWidth={1.5}
              className="text-gray-600 dark:text-gray-300"
            />
          }
          label="Dashboard"
          isOpen={isOpen}
        />

        <SidebarItem
          href="/myactivities/myprojects"
          icon={
            <FolderKanban
              size={20}
              strokeWidth={1.5}
              className="text-gray-600 dark:text-gray-300"
            />
          }
          label="Projects"
          isOpen={isOpen}
        />

        <SidebarItem
          href="/myactivities/mysrs"
          icon={
            <FileCheck2
              size={20}
              strokeWidth={1.5}
              className="text-gray-600 dark:text-gray-300"
            />
          }
          label="SRs"
          isOpen={isOpen}
        />

        <SidebarItem
          href="/myactivities/myqtd"
          icon={
            <Workflow
              size={20}
              strokeWidth={1.5}
              className="text-gray-600 dark:text-gray-300"
            />
          }
          label="Daily Activities "
          isOpen={isOpen}
        />

        {/* <SidebarItem
          href="/myactivities"
          icon={
            <ClipboardCheck
              size={20}
              strokeWidth={1.5}
              className="text-gray-600 dark:text-gray-300"
            />
          }
          label="Service Activities"
          isOpen={isOpen}
        /> */}

        <SidebarItem
          href="/activities"
          icon={
            <CalendarCheck
              size={20}
              strokeWidth={1.5}
              className="text-gray-600 dark:text-gray-300"
            />
          }
          label="All Activities"
          isOpen={isOpen}
        />

        <SidebarItem
          href="/users"
          icon={
            <Users
              size={20}
              strokeWidth={1.5}
              className="text-gray-600 dark:text-gray-300"
            />
          }
          label="Actors"
          isOpen={isOpen}
        />

        {/* Menu déroulant Settings */}
        <div className="relative">
          <button
            onClick={() => setIsSettingsOpen(!isSettingsOpen)}
            className={cn(
              "flex items-center font-bold gap-3 p-3 rounded-md w-full transition-all",
              "hover:bg-gray-200 dark:hover:bg-gray-700",
              isSettingsOpen || pathname.startsWith("/settings")
                ? "bg-gray-200 dark:bg-gray-700"
                : ""
            )}
          >
            <Settings
              size={20}
              strokeWidth={1.5}
              className="text-gray-600 dark:text-gray-300"
            />
            {isOpen && <span>Settings</span>}
            {isOpen && (
              <ChevronDown
                size={18}
                strokeWidth={1.5}
                className={`ml-auto transition-transform ${
                  isSettingsOpen ? "rotate-180" : ""
                }`}
              />
            )}
          </button>

          {isSettingsOpen && (
            <div className="mt-2 bg-gray-100 dark:bg-gray-800 rounded-md w-full p-2">
              <SidebarItem
                href="/services"
                icon={
                  <Layers
                    size={20}
                    strokeWidth={1.5}
                    className="text-gray-600 dark:text-gray-300"
                  />
                }
                label="Services"
                isOpen={isOpen}
              />

              <SidebarItem
                href="/roles"
                icon={
                  <ShieldCheck
                    size={20}
                    strokeWidth={1.5}
                    className="text-gray-600 dark:text-gray-300"
                  />
                }
                label="Roles"
                isOpen={isOpen}
              />

              <SidebarItem
                href="/typeActivities"
                icon={
                  <ClipboardList
                    size={20}
                    strokeWidth={1.5}
                    className="text-gray-600 dark:text-gray-300"
                  />
                }
                label="Activity Types"
                isOpen={isOpen}
              />
              <SidebarItem
                href="/tasks"
                icon={
                  <ListTodo
                    size={20}
                    strokeWidth={1.5}
                    className="text-gray-600 dark:text-gray-300"
                  />
                }
                label="Tasks"
                isOpen={isOpen}
              />
              <SidebarItem
                href="/status"
                icon={
                  <CheckCircle
                    size={20}
                    strokeWidth={1.5}
                    className="text-gray-600 dark:text-gray-300"
                  />
                }
                label="Status"
                isOpen={isOpen}
              />
              <SidebarItem
                href="/priority"
                icon={
                  <ArrowUpCircle
                    size={20}
                    strokeWidth={1.5}
                    className="text-gray-600 dark:text-gray-300"
                  />
                }
                label="Wieght"
                isOpen={isOpen}
              />
              <SidebarItem
                href="/channel"
                icon={
                  <GitBranch
                    size={20}
                    strokeWidth={1.5}
                    className="text-gray-600 dark:text-gray-300"
                  />
                }
                label="Channels"
                isOpen={isOpen}
              />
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
}: {
  href: string;
  icon: JSX.Element;
  label: string;
  isOpen: boolean;
}) {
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
