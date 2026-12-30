package com.g00d.api.sysextend.ai.chat.controller;

import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysextend.ai.chat.model.dto.AiChatCreateDTO;
import com.g00d.api.sysextend.ai.chat.model.dto.AiChatUpdateDTO;
import com.g00d.api.sysextend.ai.chat.model.dto.AiRequestMessageBO;
import com.g00d.api.sysextend.ai.chat.model.vo.AiChatVO;
import com.g00d.api.sysextend.ai.chat.model.query.AiChatQO;
import com.g00d.api.sysextend.ai.chat.model.vo.AiResponseMessage;
import com.g00d.api.sysextend.ai.chat.service.IAiChatService;
import lombok.RequiredArgsConstructor;
import reactor.core.publisher.Flux;

/**
 * 控制器类-AI对话
 */

@RequiredArgsConstructor
@ApiController(value = "/ai/chat")
public class AiChatController
                extends BaseController<AiChatCreateDTO, AiChatUpdateDTO, AiChatVO, AiChatQO, IAiChatService> {

        /*
         * 流式对话
         */
        @PostMapping(value = "", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
        public Flux<AiResponseMessage> chatStream(@RequestBody AiRequestMessageBO msg) {
                return service.chatStream(msg);
        }

}