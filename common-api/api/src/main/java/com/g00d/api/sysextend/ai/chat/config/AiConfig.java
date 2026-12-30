package com.g00d.api.sysextend.ai.chat.config;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.lang.NonNull;

@Configuration
public class AiConfig {

  @Bean
  ChatClient chatClient(@NonNull ChatModel chatModel) {
    return ChatClient.builder(chatModel).build();
  }

}
