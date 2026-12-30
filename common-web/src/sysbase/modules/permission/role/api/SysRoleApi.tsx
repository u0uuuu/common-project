import type { ApiResult } from "@/sysbase/common/types/ApiResult";
import axios, { type AxiosResponse } from "axios";
import type { SysRolePermissionVO } from "../types/SysRolePermissionVO";
import { getRequestPath } from "@/sysbase/modules/config/stores/useServerConfigStore";
import { sysRoleOption } from "../options/SysRoleOption";
import type { SysRoleDataScopeVO } from "../types/SysRoleDataScopeVO";

export class SysRoleApi {
  /**
   * 查询权限
   */
  public static async queryPermission(
    roleId: string,
  ): Promise<ApiResult<SysRolePermissionVO>> {
    const requestPath = getRequestPath(
      sysRoleOption.apiRootPath + "/permission/query",
    );
    const req: AxiosResponse<ApiResult<SysRolePermissionVO>> = await axios.post(
      requestPath,
      null,
      { params: { roleId } },
    );
    const ret = req.data;
    return ret;
  }

  /**
   * 分配权限
   */
  public static async assignPermission(
    sysRolePermissionDTO: object,
  ): Promise<ApiResult<void>> {
    const requestPath = getRequestPath(
      sysRoleOption.apiRootPath + "/permission/assign",
    );
    const req: AxiosResponse<ApiResult<void>> = await axios.post(
      requestPath,
      sysRolePermissionDTO,
    );
    const ret = req.data;
    return ret;
  }

  /**
   * 查询数据范围
   */
  public static async queryDataScope(
    roleId: string,
  ): Promise<ApiResult<SysRoleDataScopeVO>> {
    const requestPath = getRequestPath(
      sysRoleOption.apiRootPath + "/data-scope/query",
    );
    const req: AxiosResponse<ApiResult<SysRoleDataScopeVO>> = await axios.post(
      requestPath,
      null,
      { params: { roleId } },
    );
    const ret = req.data;
    return ret;
  }

  /**
   * 更新数据范围
   */
  public static async updateDataScope(
    sysRoleDataScopeDTO: object,
  ): Promise<ApiResult<void>> {
    const requestPath = getRequestPath(
      sysRoleOption.apiRootPath + "/data-scope/update",
    );
    const req: AxiosResponse<ApiResult<void>> = await axios.post(
      requestPath,
      sysRoleDataScopeDTO,
    );
    const ret = req.data;
    return ret;
  }
}
