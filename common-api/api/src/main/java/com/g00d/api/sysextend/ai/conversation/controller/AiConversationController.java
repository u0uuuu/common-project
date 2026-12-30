package com.g00d.api.sysextend.ai.conversation.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysextend.ai.conversation.model.dto.AiConversationCreateDTO;
import com.g00d.api.sysextend.ai.conversation.model.dto.AiConversationUpdateDTO;
import com.g00d.api.sysextend.ai.conversation.model.vo.AiConversationVO;
import com.g00d.api.sysextend.ai.conversation.model.query.AiConversationQO;
import com.g00d.api.sysextend.ai.conversation.service.IAiConversationService;

/**
 * 控制器类-AI会话
 */

@ApiController(value = "/ai/conversation")
public class AiConversationController
    extends
    BaseController<AiConversationCreateDTO, AiConversationUpdateDTO, AiConversationVO, AiConversationQO, IAiConversationService> {

  // private final AiConversationManager aiConversationManager;
  // private final AiChatManager aiChatManager;

  // /**
  // * 建立新会话
  // */
  // @PostMapping("/createNew")
  // public ApiResult<AiRequestMessageBO> createNew(@RequestBody(required = false)
  // AiRequestMessageBO aiRequestMessageBO) {

  // // DeepSeek——深度求索
  // ChatClient modelChatClient = aiChatManager.createChatClient(
  // "https://api.deepseek.com/chat/completions",
  // "YOUR_DEEPSEEK_API_KEY",
  // "deepseek-chat",
  // aiRequestMessageBO.getReasoningEffort());

  // String str = aiConversationManager.generateChatTitle(modelChatClient,
  // aiRequestMessageBO.getPrompt());

  // // String str = aiRequestMessageBO.getPrompt();
  // // if (str == null || str.codePointCount(0, str.length()) <= 15) {

  // // } else {
  // // int endIndex = str.offsetByCodePoints(0, 15);
  // // str = str.substring(0, endIndex);
  // // }

  // AiConversationCreateDTO aiConversationCreateDTO = new
  // AiConversationCreateDTO();
  // aiConversationCreateDTO.setTitle(str);

  // AiConversationEntity aiConversationDO =
  // aiConversationManager.create(aiConversationCreateDTO);

  // aiRequestMessageBO.setPrompt(str);
  // aiRequestMessageBO.setConversationId(aiConversationDO.getId());

  // return ApiResult.success(aiRequestMessageBO);
  // }

}