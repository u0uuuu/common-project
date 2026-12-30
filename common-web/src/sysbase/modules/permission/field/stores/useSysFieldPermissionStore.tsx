import { create } from "zustand";
import { SysFieldPermissionType } from "../enums/SysFieldPermissionType";

interface SysFieldPermissionStoreProps {
  sysFieldPermissions: Map<string, Map<string, string>>;
  setSysFieldPermissions: (
    permissions: Map<string, Map<string, string>>,
  ) => void;
  getSysFieldPermission: (module: string, field: string) => string;
  isHiddenSysField: (module: string, field: string) => boolean;
}

const useSysFieldPermissionStore = create<SysFieldPermissionStoreProps>(
  (set, get) => ({
    sysFieldPermissions: new Map<string, Map<string, string>>([
      [
        "SysPost",
        new Map([
          ["createTime", SysFieldPermissionType.HIDDEN],
          ["updateTime", SysFieldPermissionType.HIDDEN],
          ["createBy", SysFieldPermissionType.HIDDEN],
          ["createByName", SysFieldPermissionType.HIDDEN],
          ["updateBy", SysFieldPermissionType.HIDDEN],
          ["updateByName", SysFieldPermissionType.HIDDEN],
          ["tenantId", SysFieldPermissionType.HIDDEN],
          ["tenantName", SysFieldPermissionType.HIDDEN],
        ]),
      ],
    ]),
    setSysFieldPermissions: (permissions) =>
      set({ sysFieldPermissions: permissions }),
    getSysFieldPermission: (module, field) => {
      const permission = get().sysFieldPermissions.get(module);
      if (permission == null) return "";
      return permission.get(field) || "";
    },
    isHiddenSysField: (module, field) => {
      const permission = get().sysFieldPermissions.get(module);
      if (permission == null) return false;
      return permission.get(field) === SysFieldPermissionType.HIDDEN;
    },
  }),
);

export const setSysFieldPermissions =
  useSysFieldPermissionStore.getState().setSysFieldPermissions;
export const getFieldPermission =
  useSysFieldPermissionStore.getState().getSysFieldPermission;
export const isHiddenSysField =
  useSysFieldPermissionStore.getState().isHiddenSysField;
