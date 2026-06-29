export type UserRole = "ADMIN" | "EJECUTIVO";

export type UserPermission = "create" | "update" | "delete" | "view";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  permission: UserPermission[];
}

export const getStoredUser = (): AuthUser | null => {
  if (typeof window === "undefined") return null;

  const user = localStorage.getItem("user");
  return user ? (JSON.parse(user) as AuthUser) : null;
};

export const hasPermission = (perm: string): boolean => {
  const user = getStoredUser();
  return user?.permission?.includes(perm as any) ?? false;
};

export const hasRole = (role: string): boolean => {
  const user = getStoredUser();
  return user?.role === role;
};

export const isAdmin = (): boolean => {
  const user = getStoredUser();
  return user?.role === "ADMIN";
};
