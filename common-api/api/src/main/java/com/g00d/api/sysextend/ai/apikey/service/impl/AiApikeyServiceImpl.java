package com.g00d.api.sysextend.ai.apikey.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysextend.ai.apikey.model.dto.AiApikeyCreateDTO;
import com.g00d.api.sysextend.ai.apikey.model.dto.AiApikeyUpdateDTO;
import com.g00d.api.sysextend.ai.apikey.model.entity.AiApikeyEntity;
import com.g00d.api.sysextend.ai.apikey.model.vo.AiApikeyVO;
import com.g00d.api.sysextend.ai.apikey.model.query.AiApikeyQO;
import com.g00d.api.sysextend.ai.apikey.mapper.AiApikeyMapper;
import com.g00d.api.sysextend.ai.apikey.service.IAiApikeyService;
import org.springframework.stereotype.Service;

/**
 * 服务实现类-AI密钥
 */

@Service
public class AiApikeyServiceImpl extends
                BaseService<AiApikeyCreateDTO, AiApikeyUpdateDTO, AiApikeyVO, AiApikeyQO, AiApikeyEntity, AiApikeyMapper>
                implements IAiApikeyService {

}