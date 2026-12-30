package com.g00d.api.sysextend.ai.chat.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysextend.ai.chat.model.dto.AiChatCreateDTO;
import com.g00d.api.sysextend.ai.chat.model.dto.AiChatUpdateDTO;
import com.g00d.api.sysextend.ai.chat.model.dto.AiRequestMessageBO;
import com.g00d.api.sysextend.ai.chat.model.entity.AiChatEntity;
import com.g00d.api.sysextend.ai.chat.model.vo.AiChatVO;
import com.g00d.api.sysextend.ai.chat.model.query.AiChatQO;
import com.g00d.api.sysextend.ai.chat.model.vo.AiResponseMessage;
import com.g00d.api.sysextend.ai.chat.mapper.AiChatMapper;
import com.g00d.api.sysextend.ai.chat.service.IAiChatService;
import reactor.core.publisher.Flux;
import org.springframework.stereotype.Service;

/**
 * 服务实现类-AI对话
 */

@Service
public class AiChatServiceImpl extends
                BaseService<AiChatCreateDTO, AiChatUpdateDTO, AiChatVO, AiChatQO, AiChatEntity, AiChatMapper>
                implements IAiChatService {

        /*
         * 流式对话
         */
        @Override
        public Flux<AiResponseMessage> chatStream(AiRequestMessageBO msg) {
                return null;
                // return manager.chatStream(msg);
        }

}