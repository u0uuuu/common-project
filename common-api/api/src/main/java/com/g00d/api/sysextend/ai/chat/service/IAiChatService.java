package com.g00d.api.sysextend.ai.chat.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysextend.ai.chat.model.dto.AiChatCreateDTO;
import com.g00d.api.sysextend.ai.chat.model.dto.AiChatUpdateDTO;
import com.g00d.api.sysextend.ai.chat.model.dto.AiRequestMessageBO;
import com.g00d.api.sysextend.ai.chat.model.vo.AiChatVO;
import com.g00d.api.sysextend.ai.chat.model.query.AiChatQO;
import com.g00d.api.sysextend.ai.chat.model.vo.AiResponseMessage;
import reactor.core.publisher.Flux;

/**
 * 服务接口-AI对话
 */

public interface IAiChatService extends IBaseService<AiChatCreateDTO, AiChatUpdateDTO, AiChatVO, AiChatQO> {

  /**
   * 流式对话
   */
  Flux<AiResponseMessage> chatStream(AiRequestMessageBO msg);

}