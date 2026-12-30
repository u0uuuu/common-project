package com.g00d.api.sysextend.ai.conversation.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysextend.ai.conversation.model.dto.AiConversationCreateDTO;
import com.g00d.api.sysextend.ai.conversation.model.dto.AiConversationUpdateDTO;
import com.g00d.api.sysextend.ai.conversation.model.entity.AiConversationEntity;
import com.g00d.api.sysextend.ai.conversation.model.vo.AiConversationVO;
import com.g00d.api.sysextend.ai.conversation.model.query.AiConversationQO;
import com.g00d.api.sysextend.ai.conversation.mapper.AiConversationMapper;
import com.g00d.api.sysextend.ai.conversation.service.IAiConversationService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

/**
 * 服务实现类-AI会话
 */

@Service
@AllArgsConstructor
public class AiConversationServiceImpl extends
                BaseService<AiConversationCreateDTO, AiConversationUpdateDTO, AiConversationVO, AiConversationQO, AiConversationEntity, AiConversationMapper>
                implements IAiConversationService {

}