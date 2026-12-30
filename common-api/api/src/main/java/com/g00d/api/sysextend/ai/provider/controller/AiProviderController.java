package com.g00d.api.sysextend.ai.provider.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysextend.ai.provider.model.dto.AiProviderCreateDTO;
import com.g00d.api.sysextend.ai.provider.model.dto.AiProviderUpdateDTO;
import com.g00d.api.sysextend.ai.provider.model.vo.AiProviderVO;
import com.g00d.api.sysextend.ai.provider.model.query.AiProviderQO;
import com.g00d.api.sysextend.ai.provider.service.IAiProviderService;

/**
 * 控制器类-AI厂商
 */

@ApiController(value = "/ai/provider")
public class AiProviderController
                extends
                BaseController<AiProviderCreateDTO, AiProviderUpdateDTO, AiProviderVO, AiProviderQO, IAiProviderService> {

}