import { BaseVO } from "@/sysbase/common/types/BaseVO";

/** 存储策略视图，长整型按字符串接收，避免精度丢失。 */
export class StoragePolicyVO extends BaseVO {
  /** 存储策略名称 */
  name = "";
  /** 存储策略编码 */
  code = "";
  /** 存储位置 */
  storageProviderId = "";
  /** 路径模板 */
  pathTemplate = "";
  /** 单文件最大字节数 */
  maxFileSize = "";
  /** 允许的扩展名 */
  allowedExtensions = "";
  /** 排序 */
  sort = 0;
  /** 存储位置名称 */
  storageProviderName = "";
  /** 备注 */
  remark: string | null = null;
}
