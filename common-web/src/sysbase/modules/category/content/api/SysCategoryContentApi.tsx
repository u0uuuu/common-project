import { CommonApi } from "@/sysbase/common/api/CommonApi";
import {
  sysCategoryContentOption,
  type VO,
} from "../options/SysCategoryContentOption";

/** 分类内容的通用增删改查由 CommonApi 处理。 */
export class SysCategoryContentApi {
  /** 按标题加载可供选择的上级分类，包含停用节点以便编辑回显。 */
  static async tree(titleCode: string) {
    // 不允许在尚未选择标题时混合多个分类树。
    if (!titleCode) return [];
    const result = await CommonApi.queryTree<VO>(
      sysCategoryContentOption.apiRootPath,
      { titleCode },
    );
    return result.data;
  }

  /** 按标题获取启用的分类内容，供业务表单选择。 */
  static async listEnabled(titleCode: string) {
    // 未选择标题时不发起无范围查询。
    if (!titleCode?.trim()) return [];
    // 按标题编码精确筛选，只返回启用项。
    const result = await CommonApi.queryList<VO>(
      sysCategoryContentOption.apiRootPath,
      { titleCode: titleCode.trim(), status: 1 },
    );
    return result.data;
  }
}
