import { useAuth } from "@/context/AuthContext";

export default function HasPermission({
  permission,
  children,
}: {
  permission: string;
  children: React.ReactNode;
}) {
  const { permissions } = useAuth();

  console.log(
    "Permissions in HasPermission:",
    permissions,
    Array.isArray(permissions)
  );
  const permissionsArray = Array.isArray(permissions)
    ? permissions
    : Object.values(permissions);
  return permissionsArray.includes(permission) ? children : null;
}
