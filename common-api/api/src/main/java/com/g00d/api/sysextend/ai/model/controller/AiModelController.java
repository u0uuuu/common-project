package com.g00d.api.sysextend.ai.model.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysextend.ai.model.model.dto.AiModelCreateDTO;
import com.g00d.api.sysextend.ai.model.model.dto.AiModelUpdateDTO;
import com.g00d.api.sysextend.ai.model.model.vo.AiModelVO;
import com.g00d.api.sysextend.ai.model.model.query.AiModelQO;
import com.g00d.api.sysextend.ai.model.service.IAiModelService;

/**
 * 控制器类-AI模型
 */

@ApiController(value = "/ai/model")
public class AiModelController
                extends BaseController<AiModelCreateDTO, AiModelUpdateDTO, AiModelVO, AiModelQO, IAiModelService> {

}