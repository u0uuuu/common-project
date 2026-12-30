package com.g00d.api.sysextend.ai.model.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysextend.ai.model.model.dto.AiModelCreateDTO;
import com.g00d.api.sysextend.ai.model.model.dto.AiModelUpdateDTO;
import com.g00d.api.sysextend.ai.model.model.entity.AiModelEntity;
import com.g00d.api.sysextend.ai.model.model.vo.AiModelVO;
import com.g00d.api.sysextend.ai.model.model.query.AiModelQO;
import com.g00d.api.sysextend.ai.model.mapper.AiModelMapper;
import com.g00d.api.sysextend.ai.model.service.IAiModelService;
import org.springframework.stereotype.Service;

/**
 * 服务实现类-AI模型
 */

@Service
public class AiModelServiceImpl extends
                BaseService<AiModelCreateDTO, AiModelUpdateDTO, AiModelVO, AiModelQO, AiModelEntity, AiModelMapper>
                implements IAiModelService {

}