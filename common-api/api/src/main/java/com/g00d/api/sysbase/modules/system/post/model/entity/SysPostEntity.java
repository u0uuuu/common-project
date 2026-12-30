package com.g00d.api.sysbase.modules.system.post.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.g00d.api.sysbase.common.model.entity.BaseTenantEntity;
import com.g00d.api.sysbase.modules.system.post.model.vo.SysPostVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 实体类-岗位
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysPostVO.class)
@TableName("sysbase_sys_post")
public class SysPostEntity extends BaseTenantEntity {

    // ======================================================
    // 业务字段

    /**
     * 岗位名称
     */
    private String name;

    /**
     * 岗位编码
     */
    private String code;

    /**
     * 岗位类型
     */
    private String type;

    /**
     * 显示顺序
     */
    private Integer sort;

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
