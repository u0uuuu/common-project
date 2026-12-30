package com.g00d.api.sysextend.ai.provider.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysextend.ai.provider.model.dto.AiProviderCreateDTO;
import com.g00d.api.sysextend.ai.provider.model.dto.AiProviderUpdateDTO;
import com.g00d.api.sysextend.ai.provider.model.entity.AiProviderEntity;
import com.g00d.api.sysextend.ai.provider.model.vo.AiProviderVO;
import com.g00d.api.sysextend.ai.provider.model.query.AiProviderQO;
import com.g00d.api.sysextend.ai.provider.mapper.AiProviderMapper;
import com.g00d.api.sysextend.ai.provider.service.IAiProviderService;
import org.springframework.stereotype.Service;

/**
 * 服务实现类-AI厂商
 */

@Service
public class AiProviderServiceImpl extends
                BaseService<AiProviderCreateDTO, AiProviderUpdateDTO, AiProviderVO, AiProviderQO, AiProviderEntity, AiProviderMapper>
                implements IAiProviderService {

}