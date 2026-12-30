import type { ApiResult } from "@/sysbase/common/types/ApiResult";
import type { SysLoginBO } from "../types/SysLoginBO";
import { getRequestPath } from "../../config/stores/useServerConfigStore";
import axios, { type AxiosResponse } from "axios";
import type { SysLoginVO } from "../types/SysLoginVO";
import type { SystemInfoVO } from "../types/SystemInfoVO";

export class SysAuthApi {
  /**
   * 登录
   * @param sysLoginBO 登录信息
   */
  public static async login(
    sysLoginBO: SysLoginBO,
  ): Promise<ApiResult<SysLoginVO>> {
    const requestPath = getRequestPath("/api/v1" + "/auth/login");
    const req: AxiosResponse<ApiResult<SysLoginVO>> = await axios.post(
      requestPath,
      sysLoginBO,
    );

    const ret = req.data;
    return ret;
  }

  /**
   * 获取登录页信息
   * @param host 前端域名
   */
  public static async getLoginPageInfo(
    host: string,
  ): Promise<ApiResult<SystemInfoVO>> {
    const requestPath = getRequestPath("/api/v1" + "/auth/login/page/info");
    const req: AxiosResponse<ApiResult<SystemInfoVO>> = await axios.post(
      requestPath,
      null,
      {
        params: {
          host,
        },
      },
    );

    const ret = req.data;
    return ret;
  }
}
