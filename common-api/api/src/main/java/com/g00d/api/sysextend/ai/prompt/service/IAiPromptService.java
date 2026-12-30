package com.g00d.api.sysextend.ai.prompt.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysextend.ai.prompt.model.dto.AiPromptCreateDTO;
import com.g00d.api.sysextend.ai.prompt.model.dto.AiPromptUpdateDTO;
import com.g00d.api.sysextend.ai.prompt.model.vo.AiPromptVO;
import com.g00d.api.sysextend.ai.prompt.model.query.AiPromptQO;

/**
 * 服务接口-AI提示词
 */

public interface IAiPromptService extends IBaseService<AiPromptCreateDTO, AiPromptUpdateDTO, AiPromptVO, AiPromptQO> {

}