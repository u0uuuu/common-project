import { BaseVO } from "@/sysbase/common/types/BaseVO";

/**
 * 视图类-字典标题
 */
export class SysDictTitleVO extends BaseVO {

    // ======================================================
    // 业务字段

    /**
     * 字典标题名称
     */
    name: string = "";

    /**
     * 字典标题编码
     */
    code: string = "";

    /**
     * 字典标题类型
     */
    type: string = "";

    /**
     * 显示顺序
     */
    sort: number = 0;

    /**
     * 状态,0停用1启用
     */
    status: number = 0;

    /**
     * 字典标题描述
     */
    description: string = "";

    /**
     * 备注
     */
    remark: string = "";

    // ======================================================
    // 附加字段

    /**
     * 状态Loading
     */
    statusLoading: boolean = false;
    // ======================================================

}