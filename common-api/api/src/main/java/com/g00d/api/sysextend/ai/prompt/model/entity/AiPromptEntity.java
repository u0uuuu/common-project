package com.g00d.api.sysextend.ai.prompt.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.common.model.entity.BaseEntity;
import com.g00d.api.sysextend.ai.prompt.model.vo.AiPromptVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 实体类-AI提示词
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = AiPromptVO.class)
@TableName("ai_prompt")
public class AiPromptEntity extends BaseEntity {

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

    // ======================================================
    // 附加字段

    /**
     * 租户id
     */
    @JsonSerialize(using = ToStringSerializer.class)
    private Long tenantId;
    // ======================================================

}
