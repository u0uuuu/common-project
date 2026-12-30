import { create } from "zustand";

interface RolePermissionStoreProps {
  //角色
  roles: string[];
  hasRole: (role: string) => boolean;
  setRoles: (roles: string[]) => void;
}

const useRolePermissionStore = create<RolePermissionStoreProps>(
  (set, get) => ({
    //角色
    roles: ["admin", "user"],
    hasRole: (role) => {
      if (role == null || role == "") return true;
      return get().roles.includes(role);
    },
    setRoles: (roles) => set({ roles: roles }),
  }),
);

export const hasRole = useRolePermissionStore.getState().hasRole;
export const setRoles = useRolePermissionStore.getState().setRoles;
