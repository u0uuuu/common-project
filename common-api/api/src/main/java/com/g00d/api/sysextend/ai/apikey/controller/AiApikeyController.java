package com.g00d.api.sysextend.ai.apikey.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysextend.ai.apikey.model.dto.AiApikeyCreateDTO;
import com.g00d.api.sysextend.ai.apikey.model.dto.AiApikeyUpdateDTO;
import com.g00d.api.sysextend.ai.apikey.model.vo.AiApikeyVO;
import com.g00d.api.sysextend.ai.apikey.model.query.AiApikeyQO;
import com.g00d.api.sysextend.ai.apikey.service.IAiApikeyService;

/**
 * 控制器类-AI密钥
 */

@ApiController(value = "/ai/apikey")
public class AiApikeyController
                extends BaseController<AiApikeyCreateDTO, AiApikeyUpdateDTO, AiApikeyVO, AiApikeyQO, IAiApikeyService> {

}