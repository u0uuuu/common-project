import { BaseVO } from "@/sysbase/common/types/BaseVO";

export class SysFileVO extends BaseVO {
  /**
   * 父级ID
   */
  parentId: string = "-1";

  /**
   * 文件名
   */
  name: string = "";

  /**
   * 扩展名
   */
  extension: string = "";

  /**
   * 文件大小
   */
  size: string = "";

  /**
   * 类型: 文件、文件夹
   */
  type: string = "";

  /**
   * 存储位置
   */
  storageType: string = "";

  /**
   * 路径
   */
  objectKey: string = "";

  /**
   * 哈希值
   */
  hash: string = "";

  /**
   * 备注
   */
  remark: string = "";
}
