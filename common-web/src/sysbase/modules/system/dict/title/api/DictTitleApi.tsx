import type { DictTitleVO } from "../types/DictTitleVO";
import { dictTitleOption } from "../options/DictTitleOption";
import { ApiResultCode } from "@/sysbase/common/enums/ApiResultCode";
import { CommonApi } from "@/sysbase/common/api/CommonApi";

export class DictTitleApi {
  /**
   * 获取字典标题名称
   * @param dictCode 字典标题编码
   * @returns 字典标题名称
   */
  public static async getDictName(dictCode: string) {
    // 按标题编码查询，供内容页显示所属标题。
    const apiResult = await CommonApi.queryList<DictTitleVO>(
      dictTitleOption.apiRootPath,
      { code: dictCode },
    );
    // 查询成功时读取标题名称，失败时返回空字符串。
    if (apiResult.code === ApiResultCode.Ok) {
      return apiResult.data[0].name;
    }
    return "";
  }
}
