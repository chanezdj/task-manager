import Image from "next/image";
import Link from "next/link";
import { Home, Users, Layers, ShieldCheck, Grid } from "lucide-react";
import { cn } from "@/lib/utils";
import DjezzyLogo from "./ui/DjezzyLogo";
import { ReactNode } from "react";

export function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-white border-r shadow-sm flex flex-col">
      {/* Box pour Logo et Nom (même style que la Navbar) */}
      <div className="h-16 bg-white border-b flex items-center justify-center gap-3 shadow-sm px-4">
        <DjezzyLogo />

        <span className="text-xl font-bold text-gray-800">Taskapp</span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2 p-4">
        <SidebarItem
          href="/dashboard"
          icon={<Home className="w-6 h-6" />}
          label=" Home "
        />
        <SidebarItem
          href="/dashboard"
          icon={<Grid className="w-6 h-6" />}
          label="Dashboard"
        />
        <SidebarItem
          href="/users"
          icon={<Users className="w-6 h-6" />}
          label="Users"
        />
        <SidebarItem
          href="/services"
          icon={<Layers className="w-6 h-6" />}
          label="Services"
        />
        <SidebarItem
          href="/roles"
          icon={<ShieldCheck className="w-6 h-6" />}
          label="Roles"
        />
      </nav>
    </aside>
  );
}

/* Composant réutilisable pour les liens */
function SidebarItem({
  href,
  icon,
  label,
}: {
  href: string;
  icon: ReactNode;
  label: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 p-3 rounded-md transition-colors",
        "hover:bg-gray-100 text-gray-700 font-medium hover:text-red-500"
      )}
    >
      {icon}
      <span className="text-base">{label}</span>
    </Link>
  );
}
