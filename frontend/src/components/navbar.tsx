"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import avatar from "@/assets/images/avatar.png";
import { Button } from "@/components/ui/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { Bell, Search, LogOut, Settings } from "lucide-react";
import { logoutAction } from "@/actions/auth";

export function Navbar() {
  const router = useRouter();

  const handleLogout = async () => {
    await logoutAction();

    router.push("/login");
  };

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6 shadow-sm">
      {/* Barre de recherche */}
      <div className="relative flex items-center">
        <Search className="absolute left-3 w-5 h-5 text-red-500" />
        <Input
          type="text"
          placeholder="Search..."
          className="w-[300px] md:w-[400px] pl-10 border-red-500"
        />
      </div>

      {/* Icône notification + Profil */}
      <div className="flex items-center gap-4">
        {/* Icône Notification */}
        <Button variant="ghost" className="p-3 min-w-[50px] min-h-[50px]">
          <Bell className="!w-6 !h-6 text-gray-600 hover:text-gray-800" />
        </Button>

        {/* Avatar avec menu déroulant */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Avatar className="cursor-pointer">
              <AvatarImage src={avatar.src} alt="Utilisateur" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem>
              <Settings className="w-5 h-5 mr-2 " /> Settings
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleLogout}>
              <LogOut className="w-5 h-5 mr-2 " /> Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
