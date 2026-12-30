package com.g00d.api.sysextend.ai.prompt.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysextend.ai.prompt.model.dto.AiPromptCreateDTO;
import com.g00d.api.sysextend.ai.prompt.model.dto.AiPromptUpdateDTO;
import com.g00d.api.sysextend.ai.prompt.model.entity.AiPromptEntity;
import com.g00d.api.sysextend.ai.prompt.model.vo.AiPromptVO;
import com.g00d.api.sysextend.ai.prompt.model.query.AiPromptQO;
import com.g00d.api.sysextend.ai.prompt.mapper.AiPromptMapper;
import com.g00d.api.sysextend.ai.prompt.service.IAiPromptService;
import org.springframework.stereotype.Service;

/**
 * 服务实现类-AI提示词
 */

@Service
public class AiPromptServiceImpl extends
                BaseService<AiPromptCreateDTO, AiPromptUpdateDTO, AiPromptVO, AiPromptQO, AiPromptEntity, AiPromptMapper>
                implements IAiPromptService {

}