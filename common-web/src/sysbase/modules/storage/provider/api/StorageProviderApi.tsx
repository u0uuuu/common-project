import { CommonApi } from "@/sysbase/common/api/CommonApi";
import { storageProviderOption } from "../options/StorageProviderOption";
import type { StorageProviderVO } from "../types/StorageProviderVO";
import { ApiResultCode } from "@/sysbase/common/enums/ApiResultCode";

export class StorageProviderApi {
  /** 加载策略表单的存储位置选项，保留停用项用于历史数据回显。 */
  static async options() {
    // 按当前请求上下文查询存储位置，失败时提示用户重新加载。
    const result = await CommonApi.queryList<StorageProviderVO>(
      storageProviderOption.apiRootPath,
      {},
    );
    if (result.code !== ApiResultCode.Ok) throw new Error(result.msg);
    // 保持雪花 ID 为字符串，禁用已停用的选项。
    return result.data.map((row) => ({
      label:
        row.name +
        " (" +
        row.code +
        ")" +
        (row.status === 1 ? "" : " · 已停用"),
      value: row.id,
      disabled: row.status !== 1,
    }));
  }
}
