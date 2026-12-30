package com.g00d.api.sysbase.modules.tag.title.model.dto;

import com.g00d.api.sysbase.modules.tag.title.model.entity.SysTagTitleEntity;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import jakarta.validation.constraints.*;
import lombok.NoArgsConstructor;

/**
 * 业务类-创建标签标题
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@AutoMapper(target = SysTagTitleEntity.class)
public class SysTagTitleCreateDTO {

    /** 标签标题名称 */
    @NotBlank @Size(max = 64)
    private String name;

    /** 标签标题编码 */
    @NotBlank @Size(max = 64)
    private String code;

    /** 标签标题图标，可填写 Iconify 图标名称。 */
    @Size(max = 128)
    private String icon;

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
