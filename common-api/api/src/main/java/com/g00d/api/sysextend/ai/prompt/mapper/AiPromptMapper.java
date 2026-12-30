package com.g00d.api.sysextend.ai.prompt.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.g00d.api.sysextend.ai.prompt.model.entity.AiPromptEntity;
import org.apache.ibatis.annotations.Mapper;

/**
 * Mapper类-AI提示词
 */
@Mapper
public interface AiPromptMapper extends BaseMapper<AiPromptEntity> {
}
