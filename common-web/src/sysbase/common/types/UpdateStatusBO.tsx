/**
 * 基础业务类，用于提交数据到后端
 */
export class UpdateStatusBO {
  /**
   * 主键id
   */
  id: string;

  /**
   * 状态，0 停用，1 启用
   */
  status: number;

  constructor() {
    this.id = "";
    this.status = 0;
  }
}
