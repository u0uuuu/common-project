import { BaseVO } from "@/sysbase/common/types/BaseVO";

/** 配置视图，主键和审计字段沿用通用视图。 */
export class ConfigVO extends BaseVO {
  /** 配置键，同一租户内唯一。 */
  configKey: string = "";

  /** 配置值，允许空字符串并保留原始空白和换行。 */
  configValue: string = "";
}
