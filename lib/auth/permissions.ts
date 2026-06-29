import { hasRole, hasPermission } from "./auth";

export const canCreate = () => hasRole("ADMIN") && hasPermission("create");

export const canUpdate = () => hasRole("ADMIN") && hasPermission("update");

export const canDelete = () => hasRole("ADMIN") && hasPermission("delete");

export const canView = () => hasRole("ADMIN") && hasPermission("view");
