import { BaseVO } from "@/sysbase/common/types/BaseVO";

/** 存储位置视图，长整型按字符串接收，避免精度丢失。 */
export class StorageProviderVO extends BaseVO {
  /** 存储位置名称 */
  name = "";
  /** 存储位置编码 */
  code = "";
  /** 存储类型 */
  type = "";
  /** 服务端点 */
  endpoint = "";
  /** 访问密钥 ID */
  accessKey = "";
  /** 存储桶名称 */
  bucket = "";
  /** 存储区域 */
  region = "";
  /** 路径访问模式 */
  pathStyle = false;
  /** 基础路径 */
  basePath = "";
  /** 排序 */
  sort = 0;
  /** 状态 */
  status = 0;
  /** 备注 */
  remark: string | null = null;
}
