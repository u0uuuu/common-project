package com.g00d.api.sysbase.modules.tag.content.model.dto;

import com.g00d.api.sysbase.modules.tag.content.model.entity.SysTagContentEntity;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import jakarta.validation.constraints.*;
import lombok.NoArgsConstructor;

/**
 * 业务类-创建标签内容
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@AutoMapper(target = SysTagContentEntity.class)
public class SysTagContentCreateDTO {

    /** 所属标签标题编码 */
    @NotBlank @Size(max = 64)
    private String titleCode;

    /** 上级内容主键，0 表示顶级标签。 */
    @Min(0)
    private Long parentId;

    /** 标签内容名称 */
    @NotBlank @Size(max = 64)
    private String name;

    /** 标签内容编码 */
    @NotBlank @Size(max = 64)
    private String code;

    /** 标签内容图标，可填写 Iconify 图标名称。 */
    @Size(max = 128)
    private String icon;

    /** 标签颜色，使用六位十六进制 RGB 值。 */
    @Pattern(regexp = "#[0-9a-fA-F]{6}", message = "标签颜色应为 #RRGGBB")
    private String color;

    /** 显示顺序 */
    @NotNull @Min(0)
    private Integer sort;

    /** 状态（1 启用，0 停用） */
    @NotNull @Min(0) @Max(1)
    private Integer status;

    /** 备注 */
    @Size(max = 255)
    private String remark;
}
