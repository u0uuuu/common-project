package com.g00d.api.sysextend.ai.conversation.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysextend.ai.conversation.model.dto.AiConversationCreateDTO;
import com.g00d.api.sysextend.ai.conversation.model.dto.AiConversationUpdateDTO;
import com.g00d.api.sysextend.ai.conversation.model.vo.AiConversationVO;
import com.g00d.api.sysextend.ai.conversation.model.query.AiConversationQO;

/**
 * 服务接口-AI会话
 */

public interface IAiConversationService
                extends IBaseService<AiConversationCreateDTO, AiConversationUpdateDTO, AiConversationVO, AiConversationQO> {

}