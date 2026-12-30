package com.g00d.api.sysextend.ai.prompt.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysextend.ai.prompt.model.dto.AiPromptCreateDTO;
import com.g00d.api.sysextend.ai.prompt.model.dto.AiPromptUpdateDTO;
import com.g00d.api.sysextend.ai.prompt.model.vo.AiPromptVO;
import com.g00d.api.sysextend.ai.prompt.model.query.AiPromptQO;
import com.g00d.api.sysextend.ai.prompt.service.IAiPromptService;

/**
 * 控制器类-AI提示词
 */

@ApiController(value = "/ai/prompt")
public class AiPromptController
                extends BaseController<AiPromptCreateDTO, AiPromptUpdateDTO, AiPromptVO, AiPromptQO, IAiPromptService> {

}