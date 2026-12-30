package com.g00d.api.sysbase.modules.system.dept.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.common.model.entity.BaseTenantEntity;
import com.g00d.api.sysbase.modules.system.dept.model.vo.SysDeptVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 实体类-部门
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysDeptVO.class)
@TableName("sysbase_sys_dept")
public class SysDeptEntity extends BaseTenantEntity {

    // ======================================================
    // 业务字段

    /**
     * 父级部门id
     */
    @JsonSerialize(using = ToStringSerializer.class)
    private Long parentId;

    /**
     * 部门名称
     */
    private String name;

    /**
     * 部门编码
     */
    private String code;

    /**
     * 排序
     */
    private Integer sort;

    /**
     * 部门描述
     */
    private String description;

    /**
     * 部门负责人
     */
    private String header;

    /**
     * 部门联系电话
     */
    private String phone;

    /**
     * 部门邮箱地址
     */
    private String mail;

    /**
     * 状态
     */
    private Integer status;

    /**
     * 备注
     */
    private String remark;

    // ======================================================
    // 附加字段

    // ======================================================

}
