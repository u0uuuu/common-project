import { CommonApi } from "@/sysbase/common/api/CommonApi";
import {
  sysCategoryTitleOption,
  type VO,
} from "../options/SysCategoryTitleOption";

/** 分类标题的通用增删改查由 CommonApi 处理。 */
export class SysCategoryTitleApi {
  /** 获取管理页可见的全部标题，停用项仍可用于历史内容回显和筛选。 */
  static async listOptions() {
    // 复用标题查询权限，只提供有权读取编码的标题。
    const result = await CommonApi.queryList<VO>(
      sysCategoryTitleOption.apiRootPath,
      {},
    );
    return result.data
      .filter((item) => item.code)
      .map((item) => ({
        label: (item.name || item.code) + (item.status === 0 ? "（停用）" : ""),
        value: item.code,
      }));
  }
}
