import { BaseVO } from "@/sysbase/common/types/BaseVO";

export class SysOnlineUserVO extends BaseVO {
  /**
   * 名称
   */
  name: string;

  /**
   * 构造函数
   */
  constructor() {
    super();
    this.name = "";
  }
}
