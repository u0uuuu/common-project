import { create } from "zustand";

interface ViewPermissionStoreProps {
  viewPermissions: string[];
  hasViewPermission: (permission: string) => boolean;
  setViewPermissions: (permissions: string[]) => void;

  getCreateViewPermissionKey: (module: string) => string;
  getDeleteViewPermissionKey: (module: string) => string;
  getEditViewPermissionKey: (module: string) => string;
  getOperateViewPermissionKey: (module: string) => string;

  hasCreateViewPermission: (module: string) => boolean;
  hasDeleteViewPermission: (module: string) => boolean;
  hasEditViewPermission: (module: string) => boolean;
  hasOperateViewPermission: (module: string) => boolean;
}

const useViewPermissionStore = create<ViewPermissionStoreProps>((set, get) => ({
  viewPermissions: [
    "view:User:create",
    "view:User:delete",
    "view:User:edit",
    "view:User:operate",

    "view:Dept:create",
    "view:Dept:delete",
    "view:Dept:edit",
    "view:Dept:operate",

    "view:SysViewPermission:create",
    "view:SysViewPermission:delete",
    "view:SysViewPermission:edit",
    "view:SysViewPermission:operate",

    "view:FunctionPermission:create",
    "view:FunctionPermission:delete",
    "view:FunctionPermission:edit",
    "view:FunctionPermission:operate",

    "view:FieldPermission:create",
    "view:FieldPermission:delete",
    "view:FieldPermission:edit",
    "view:FieldPermission:operate",

    "view:Post:create",
    "view:Post:delete",
    "view:Post:edit",
    // "view:Post:operate",

    "view:Role:create",
    "view:Role:delete",
    "view:Role:edit",
    "view:Role:operate",

    "view:DictTitle:create",
    "view:DictTitle:delete",
    "view:DictTitle:edit",
    "view:DictTitle:operate",

    "view:DictContent:create",
    "view:DictContent:delete",
    "view:DictContent:edit",
    "view:DictContent:operate",

    "view:SaasTenant:create",
    "view:SaasTenant:delete",
    "view:SaasTenant:edit",
    "view:SaasTenant:operate",

    "view:SaasPlan:create",
    "view:SaasPlan:delete",
    "view:SaasPlan:edit",
    "view:SaasPlan:operate",

    "view:PanoramaScene:create",
    "view:PanoramaScene:delete",
    "view:PanoramaScene:edit",
    "view:PanoramaScene:operate",

    "view:ProjectCategory:create",
    "view:ProjectCategory:delete",
    "view:ProjectCategory:edit",
    "view:ProjectCategory:operate",

    "view:SysDesignTheme:create",
    "view:SysDesignTheme:delete",
    "view:SysDesignTheme:edit",
    "view:SysDesignTheme:operate",

    "view:SysSystemTheme:create",
    "view:SysSystemTheme:delete",
    "view:SysSystemTheme:edit",
    "view:SysSystemTheme:operate",

    "view:AiProvider:create",
    "view:AiProvider:delete",
    "view:AiProvider:edit",
    "view:AiProvider:operate",

    "view:AiModel:create",
    "view:AiModel:delete",
    "view:AiModel:edit",
    "view:AiModel:operate",

    "view:AiApikey:create",
    "view:AiApikey:delete",
    "view:AiApikey:edit",
    "view:AiApikey:operate",
  ],

  hasViewPermission: (permission) => {
    return true;
    if (permission == null || permission == "") return true;
    return get().viewPermissions.includes(permission);
  },
  setViewPermissions: (permissions) => set({ viewPermissions: permissions }),

  getCreateViewPermissionKey: (module) => `view:${module}:create`,
  getDeleteViewPermissionKey: (module) => `view:${module}:delete`,
  getEditViewPermissionKey: (module) => `view:${module}:edit`,
  getOperateViewPermissionKey: (module) => `view:${module}:operate`,

  hasCreateViewPermission: (module) =>
    get().hasViewPermission(get().getCreateViewPermissionKey(module)),
  hasDeleteViewPermission: (module) =>
    get().hasViewPermission(get().getDeleteViewPermissionKey(module)),
  hasEditViewPermission: (module) =>
    get().hasViewPermission(get().getEditViewPermissionKey(module)),
  hasOperateViewPermission: (module) =>
    get().hasViewPermission(get().getOperateViewPermissionKey(module)),
}));

export const hasViewPermission =
  useViewPermissionStore.getState().hasViewPermission;
export const hasCreateViewPermission =
  useViewPermissionStore.getState().hasCreateViewPermission;
export const hasDeleteViewPermission =
  useViewPermissionStore.getState().hasDeleteViewPermission;
export const hasEditViewPermission =
  useViewPermissionStore.getState().hasEditViewPermission;
export const hasOperateViewPermission =
  useViewPermissionStore.getState().hasOperateViewPermission;

export const getCreateViewPermissionKey =
  useViewPermissionStore.getState().getCreateViewPermissionKey;
export const getDeleteViewPermissionKey =
  useViewPermissionStore.getState().getDeleteViewPermissionKey;
export const getEditViewPermissionKey =
  useViewPermissionStore.getState().getEditViewPermissionKey;
export const getOperateViewPermissionKey =
  useViewPermissionStore.getState().getOperateViewPermissionKey;
