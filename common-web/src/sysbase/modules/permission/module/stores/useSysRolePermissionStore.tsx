import { create } from "zustand";

interface SysRolePermissionStoreProps {
  //角色
  roles: string[];
  hasRole: (role: string) => boolean;
  setRoles: (roles: string[]) => void;
}

const useSysRolePermissionStore = create<SysRolePermissionStoreProps>(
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

export const hasRole = useSysRolePermissionStore.getState().hasRole;
export const setRoles = useSysRolePermissionStore.getState().setRoles;
