package com.g00d.api.sysbase.modules.tag.content.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.g00d.api.sysbase.common.model.entity.BaseTenantEntity;
import com.g00d.api.sysbase.modules.tag.content.model.vo.SysTagContentVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 实体类-标签内容
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysTagContentVO.class)
@TableName("sysbase_sys_tag_content")
public class SysTagContentEntity extends BaseTenantEntity {

    /** 所属标签标题编码 */
    private String titleCode;

    /** 上级内容主键，0 表示顶级标签。 */
    private Long parentId;

    /** 标签内容名称 */
    private String name;

    /** 标签内容编码 */
    private String code;

    /** 标签内容图标，可填写 Iconify 图标名称。 */
    private String icon;

    /** 标签颜色，使用六位十六进制 RGB 值。 */
    private String color;

    /** 显示顺序 */
    private Integer sort;

    /** 状态（1 启用，0 停用） */
    private Integer status;

    /** 备注 */
    private String remark;
}
