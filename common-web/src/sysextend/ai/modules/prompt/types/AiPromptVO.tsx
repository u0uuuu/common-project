import { BaseVO } from "@/sysbase/common/types/BaseVO";

/**
 * 视图类-AI提示词
 */
export class AiPromptVO extends BaseVO {
  // ======================================================
  // 业务字段

  /**
   * 名称
   */
  name: string = "";

  /**
   * 编码
   */
  code: string = "";

  /**
   * 分类id
   */
  categoryId: string = "";

  /**
   * 类型
   */
  type: string = "";

  /**
   * 内容
   */
  content: string = "";

  /**
   * 描述
   */
  description: string = "";

  /**
   * 状态
   */
  status: number = 0;

  /**
   * 备注
   */
  remark: string = "";

  // ======================================================
  // 关联字段

  /**
   * 关联的标签id列表
   */
  tagIds: string[] = [];

  // ======================================================
  // 附加字段

  /**
   * 状态Loading
   */
  statusLoading: boolean = false;

  // ======================================================
}
