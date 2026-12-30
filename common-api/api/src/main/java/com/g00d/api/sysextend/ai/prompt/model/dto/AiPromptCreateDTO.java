package com.g00d.api.sysextend.ai.prompt.model.dto;

import java.util.List;

import com.g00d.api.sysextend.ai.prompt.model.entity.AiPromptEntity;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 业务类-创建AI提示词
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = AiPromptEntity.class)
public class AiPromptCreateDTO {

    // ======================================================
    // 业务字段

    /**
     * 名称
     */
    private String name;

    /**
     * 编码
     */
    private String code;

    /**
     * 分类id
     */
    private Long categoryId;

    /**
     * 类型
     */
    private String type;

    /**
     * 内容
     */
    private String content;

    /**
     * 描述
     */
    private String description;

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

    /**
     * 关联的标签id列表
     */
    private List<Long> tagIds;

    // ======================================================
    // 附加字段

    // ======================================================

}
