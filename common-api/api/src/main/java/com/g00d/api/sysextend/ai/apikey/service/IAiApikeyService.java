package com.g00d.api.sysextend.ai.apikey.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysextend.ai.apikey.model.dto.AiApikeyCreateDTO;
import com.g00d.api.sysextend.ai.apikey.model.dto.AiApikeyUpdateDTO;
import com.g00d.api.sysextend.ai.apikey.model.vo.AiApikeyVO;
import com.g00d.api.sysextend.ai.apikey.model.query.AiApikeyQO;

/**
 * 服务接口-AI密钥
 */

public interface IAiApikeyService extends IBaseService<AiApikeyCreateDTO, AiApikeyUpdateDTO, AiApikeyVO, AiApikeyQO> {

}