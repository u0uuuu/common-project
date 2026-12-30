package com.g00d.api.sysextend.ai.provider.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysextend.ai.provider.model.dto.AiProviderCreateDTO;
import com.g00d.api.sysextend.ai.provider.model.dto.AiProviderUpdateDTO;
import com.g00d.api.sysextend.ai.provider.model.vo.AiProviderVO;
import com.g00d.api.sysextend.ai.provider.model.query.AiProviderQO;

/**
 * 服务接口-AI厂商
 */

public interface IAiProviderService extends IBaseService<AiProviderCreateDTO, AiProviderUpdateDTO, AiProviderVO, AiProviderQO> {

}