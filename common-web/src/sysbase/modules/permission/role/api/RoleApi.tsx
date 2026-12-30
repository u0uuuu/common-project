import type { ApiResult } from "@/sysbase/common/types/ApiResult";
import axios, { type AxiosResponse } from "axios";
import type { RolePermissionVO } from "../types/RolePermissionVO";
import { getRequestPath } from "@/sysbase/modules/config/stores/useServerConfigStore";
import { roleOption } from "../options/RoleOption";
import type { RoleDataScopeVO } from "../types/RoleDataScopeVO";

export class RoleApi {
  /**
   * 查询权限
   */
  public static async queryPermission(
    roleId: string,
  ): Promise<ApiResult<RolePermissionVO>> {
    const requestPath = getRequestPath(
      roleOption.apiRootPath + "/permission/query",
    );
    const req: AxiosResponse<ApiResult<RolePermissionVO>> = await axios.post(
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
    rolePermissionDTO: object,
  ): Promise<ApiResult<void>> {
    const requestPath = getRequestPath(
      roleOption.apiRootPath + "/permission/assign",
    );
    const req: AxiosResponse<ApiResult<void>> = await axios.post(
      requestPath,
      rolePermissionDTO,
    );
    const ret = req.data;
    return ret;
  }

  /**
   * 查询数据范围
   */
  public static async queryDataScope(
    roleId: string,
  ): Promise<ApiResult<RoleDataScopeVO>> {
    const requestPath = getRequestPath(
      roleOption.apiRootPath + "/data-scope/query",
    );
    const req: AxiosResponse<ApiResult<RoleDataScopeVO>> = await axios.post(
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
    roleDataScopeDTO: object,
  ): Promise<ApiResult<void>> {
    const requestPath = getRequestPath(
      roleOption.apiRootPath + "/data-scope/update",
    );
    const req: AxiosResponse<ApiResult<void>> = await axios.post(
      requestPath,
      roleDataScopeDTO,
    );
    const ret = req.data;
    return ret;
  }
}
