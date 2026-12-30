package com.g00d.api.sysextend.ai.prompt.model.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import com.g00d.api.sysbase.common.model.entity.BaseEntity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@TableName("ai_prompt_tag")
public class AiPromptTagDO extends BaseEntity {

  /**
   * 分类id
   */
  private Long promptId;

  /**
   * 标签id
   */
  private Long tagId;

}
