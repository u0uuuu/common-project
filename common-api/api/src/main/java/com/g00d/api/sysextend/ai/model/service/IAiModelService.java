package com.g00d.api.sysextend.ai.model.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysextend.ai.model.model.dto.AiModelCreateDTO;
import com.g00d.api.sysextend.ai.model.model.dto.AiModelUpdateDTO;
import com.g00d.api.sysextend.ai.model.model.vo.AiModelVO;
import com.g00d.api.sysextend.ai.model.model.query.AiModelQO;

/**
 * 服务接口-AI模型
 */

public interface IAiModelService extends IBaseService<AiModelCreateDTO, AiModelUpdateDTO, AiModelVO, AiModelQO> {

}