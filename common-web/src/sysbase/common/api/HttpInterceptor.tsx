import { useSysAuthStore } from "@/sysbase/modules/auth/stores/SysAuthStore";
import axios from "axios";
import { RouterUtil } from "../utils/RouterUtil";
import { MessageUtil } from "../utils/MessageUtil";
import { ApiResultCode } from "../enums/ApiResultCode";
import type { ApiResult } from "../types/ApiResult";

// 添加请求拦截器
axios.interceptors.request.use(
  (config) => {
    // 在请求发送之前做些什么
    config.headers["satoken"] = useSysAuthStore.getState().accessToken;
    return config;
  },
  (error) => {
    // 请求错误时做些什么
    return Promise.reject(error);
  },
);

// 添加响应拦截器
axios.interceptors.response.use(
  (response) => {
    if (response.data.code == ApiResultCode.Ok) {
      return response; // 直接返回数据
    } else if (response.data.code == ApiResultCode.TokenInvalid) {
      MessageUtil.error("登录信息过期，请重新登录");
      RouterUtil.push("/login");
    }
    return response;
  },
  (error) => {
    const result: ApiResult<null> = {
      code: error.response?.data?.code ?? error.response?.status ?? -1,
      msg: error.response?.data?.msg || error.message || "网络请求异常",
      data: null,
    };

    if (
      error.response &&
      error.response.status === ApiResultCode.TokenInvalid
    ) {
      console.log("未授权，跳转登录");
    }
    return result;
  },
);
