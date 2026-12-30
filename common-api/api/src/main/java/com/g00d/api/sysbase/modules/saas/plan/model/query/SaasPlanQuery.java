package com.g00d.api.sysbase.modules.saas.plan.model.query;

import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询类-Saas套餐
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class SaasPlanQuery extends BaseQuery {

    // ======================================================
    // 业务字段

    /**
     * Saas套餐名称
     */
    private String name;

    /**
     * Saas套餐编码
     */
    private String code;

    /**
     * Saas套餐类型
     */
    private String type;

    /**
     * 用户数限制
     */
    private Long userLimit;

    /**
     * 部门数限制
     */
    private Long deptLimit;

    /**
     * 岗位数限制
     */
    private Long postLimit;

    /**
     * 角色数限制
     */
    private Long roleLimit;

    /**
     * Saas套餐价格
     */
    private String price;

    /**
     * 状态,0停用1启用
     */
    private Integer status;

    /**
     * 备注
     */
    private String remark;

    // ======================================================
    // 关联字段

    // ======================================================
    // 附加字段

    // ======================================================

}
