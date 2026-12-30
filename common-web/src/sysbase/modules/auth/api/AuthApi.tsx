import type { ApiResult } from "@/sysbase/common/types/ApiResult";
import type { LoginBO } from "../types/LoginBO";
import { getRequestPath } from "../../config/stores/useServerConfigStore";
import axios, { type AxiosResponse } from "axios";
import type { LoginVO } from "../types/LoginVO";
import type { SystemInfoVO } from "../types/SystemInfoVO";

export class AuthApi {
  /**
   * 登录
   * @param loginBO 登录信息
   */
  public static async login(
    loginBO: LoginBO,
  ): Promise<ApiResult<LoginVO>> {
    const requestPath = getRequestPath("/api/v1" + "/auth/login");
    const req: AxiosResponse<ApiResult<LoginVO>> = await axios.post(
      requestPath,
      loginBO,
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
