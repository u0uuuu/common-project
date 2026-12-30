package com.g00d.api.sysbase.modules.category.title.model.dto;

import com.g00d.api.sysbase.modules.category.title.model.entity.SysCategoryTitleEntity;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import jakarta.validation.constraints.*;
import lombok.NoArgsConstructor;

/**
 * 业务类-创建分类标题
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@AutoMapper(target = SysCategoryTitleEntity.class)
public class SysCategoryTitleCreateDTO {

    /** 分类标题名称 */
    @NotBlank @Size(max = 64)
    private String name;

    /** 分类标题编码 */
    @NotBlank @Size(max = 64)
    private String code;

    /** 分类标题图标，可填写 Iconify 图标名称。 */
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
