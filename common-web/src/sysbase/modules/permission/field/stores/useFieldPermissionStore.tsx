import { create } from "zustand";
import { FieldPermissionType } from "../enums/FieldPermissionType";

interface FieldPermissionStoreProps {
  fieldPermissions: Map<string, Map<string, string>>;
  setFieldPermissions: (
    permissions: Map<string, Map<string, string>>,
  ) => void;
  getFieldPermission: (module: string, field: string) => string;
  isHiddenSysField: (module: string, field: string) => boolean;
}

const useFieldPermissionStore = create<FieldPermissionStoreProps>(
  (set, get) => ({
    fieldPermissions: new Map<string, Map<string, string>>([
      [
        "Post",
        new Map([
          ["createTime", FieldPermissionType.HIDDEN],
          ["updateTime", FieldPermissionType.HIDDEN],
          ["createBy", FieldPermissionType.HIDDEN],
          ["createByName", FieldPermissionType.HIDDEN],
          ["updateBy", FieldPermissionType.HIDDEN],
          ["updateByName", FieldPermissionType.HIDDEN],
          ["tenantId", FieldPermissionType.HIDDEN],
          ["tenantName", FieldPermissionType.HIDDEN],
        ]),
      ],
    ]),
    setFieldPermissions: (permissions) =>
      set({ fieldPermissions: permissions }),
    getFieldPermission: (module, field) => {
      const permission = get().fieldPermissions.get(module);
      if (permission == null) return "";
      return permission.get(field) || "";
    },
    isHiddenSysField: (module, field) => {
      const permission = get().fieldPermissions.get(module);
      if (permission == null) return false;
      return permission.get(field) === FieldPermissionType.HIDDEN;
    },
  }),
);

export const setFieldPermissions =
  useFieldPermissionStore.getState().setFieldPermissions;
export const getFieldPermission =
  useFieldPermissionStore.getState().getFieldPermission;
export const isHiddenSysField =
  useFieldPermissionStore.getState().isHiddenSysField;
