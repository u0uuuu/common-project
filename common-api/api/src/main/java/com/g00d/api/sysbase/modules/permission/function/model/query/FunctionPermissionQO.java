package com.g00d.api.sysbase.modules.permission.function.model.query;

import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.common.model.query.BaseQuery;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 查询类-功能权限
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class FunctionPermissionQO extends BaseQuery {

    // ======================================================
    // 业务字段

    /**
     * 父级id
     */
    @JsonSerialize(using = ToStringSerializer.class)
    private Long parentId;

    /**
     * 名称
     */
    private String name;

    /**
     * 图标
     */
    private String icon;

    /**
     * 类型：目录、菜单、页面元素、后端接口、内链、外链
     */
    private String type;

    /**
     * 权限标识
     */
    private String permissionKey;

    /**
     * 路由地址
     */
    private String route;

    /**
     * 路由参数
     */
    private String routeParam;

    /**
     * 链接地址
     */
    private String link;

    /**
     * 显示顺序
     */
    private Integer sort;

    /**
     * 是否缓存
     */
    private Boolean cache;

    /**
     * 是否显示
     */
    private Boolean visible;

    /**
     * 进场动画
     */
    private String enterAnimate;

    /**
     * 离场动画
     */
    private String leaveAnimate;

    /**
     * 是否显示动画
     */
    private Boolean showAnimate;

    /**
     * 状态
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
