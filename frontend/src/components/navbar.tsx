"use client";

import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import avatar from "@/assets/images/avatar.png";
import { Button } from "@/components/ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu";
import {
  Bell,
  LogOut,
  Eye,
  ChevronRight,
  Sun,
  Moon,
  PanelLeft,
  User,
  Pencil,
} from "lucide-react";
import { logoutAction } from "@/actions/auth";
import Link from "next/link";
import { useTheme } from "next-themes";
import NotificationList from "@/app/(authenticated)/notification/_comp/Notificationlist";
import { useNotificationsViewModel } from "@/app/(authenticated)/notification/view-model";

const getBreadcrumbs = (pathname: string) => {
  const pathSegments = pathname.split("/").filter((seg) => seg);
  return pathSegments.map((seg, index) => {
    const href = "/" + pathSegments.slice(0, index + 1).join("/");
    return {
      name: seg.charAt(0).toUpperCase() + seg.slice(1),
      href,
    };
  });
};

interface NavbarProps {
  isSidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export function Navbar({ isSidebarOpen, setSidebarOpen }: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const breadcrumbs = getBreadcrumbs(pathname);
  const { theme, setTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);

  const { unreadCount, refreshNotifications } = useNotificationsViewModel();
  // Nombre de notifications non lues

  const handleLogout = async () => {
    await logoutAction();
    router.push("/login");
  };
  const handleOpenNotifications = () => {
    setShowNotifications(!showNotifications);
    if (!showNotifications) {
      refreshNotifications(); // Actualiser le nombre de notifications non lues
    }
  };

  return (
    <header className="w-full flex items-center justify-between px-6 py-4 bg-white dark:bg-gray-900 relative">
      {/* Sidebar + Breadcrumb */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSidebarOpen(!isSidebarOpen)}
          className="p-2 rounded-md transition-all active:bg-gray-200 dark:active:bg-gray-200 hover:bg-gray-100 dark:hover:bg-gray-200"
        >
          <PanelLeft className="w-6 h-6 text-gray-600 dark:text-gray-200" />
        </button>

        <nav className="flex items-center gap-2 text-xl font-semibold text-gray-800 dark:text-white">
          <Link href="/dashboard" className="text-red-600 hover:underline">
            Home
          </Link>
          {breadcrumbs.length > 0 && (
            <ChevronRight className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          )}
          {breadcrumbs.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <Link href={item.href} className="hover:underline">
                {item.name}
              </Link>
              {index < breadcrumbs.length - 1 && (
                <ChevronRight className="w-5 h-5 text-gray-500 dark:text-gray-400" />
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Icons et Profil */}
      <div className="flex items-center gap-4">
        {/* Mode Light/Dark */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-3 min-w-[50px] min-h-[50px]"
        >
          {theme === "light" ? (
            <Sun className="w-6 h-6 text-gray-600 dark:text-gray-200" />
          ) : (
            <Moon className="w-6 h-6 text-gray-600 dark:text-gray-200" />
          )}
        </Button>

        {/* Notifications avec badge rouge */}
        {/* Notifications avec badge rouge */}
        <div className="relative">
          <Button
            variant="ghost"
            className="p-3 min-w-[50px] min-h-[50px]"
            onClick={handleOpenNotifications}
          >
            <Bell className="!w-6 !h-6 text-gray-600 dark:text-gray-200 hover:text-gray-800 dark:hover:text-white" />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-1 transform translate-x-2 -translate-y-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </Button>

          {/* Boîte des notifications fixée en position */}
          {showNotifications && (
            <div
              className="absolute top-full right-0 mt-2 z-50 w-[38rem] bg-white shadow-lg rounded-lg border border-gray-200 
        max-h-[700px] overflow-y-auto overflow-x-hidden"
            >
              <NotificationList />
            </div>
          )}
        </div>

        {/* Menu Profil */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Avatar className="cursor-pointer">
              <AvatarImage src={avatar.src} alt="Utilisateur" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            side="bottom"
            className="w-52 bg-white dark:bg-gray-800 text-gray-800 dark:text-white"
          >
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <User className="w-5 h-5 mr-2" />
                My Profile
              </DropdownMenuSubTrigger>

              <DropdownMenuSubContent
                className="w-48"
                //side="bottom"
                //align="start"
              >
                <DropdownMenuItem asChild>
                  <Link href="/users/MyProfile">
                    <Eye className="w-5 h-5 mr-2" />
                    View My Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/users/MyProfile/update">
                    <Pencil className="w-5 h-5 mr-2" />
                    Edit My Profile
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>

            <DropdownMenuItem onClick={handleLogout}>
              <LogOut className="w-5 h-5 mr-2" /> Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
