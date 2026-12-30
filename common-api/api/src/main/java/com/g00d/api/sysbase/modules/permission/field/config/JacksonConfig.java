package com.g00d.api.sysbase.modules.permission.field.config;

// import java.time.format.DateTimeFormatter;
// import com.fasterxml.jackson.datatype.jsr310.deser.LocalDateTimeDeserializer;
// import com.fasterxml.jackson.datatype.jsr310.ser.LocalDateTimeSerializer;
import org.springframework.boot.autoconfigure.jackson.Jackson2ObjectMapperBuilderCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class JacksonConfig {

  @Bean
  public Jackson2ObjectMapperBuilderCustomizer customizer(SysFieldPermissionSerializerModifier modifier) {
    return builder -> {
      builder.postConfigurer(
          objectMapper -> {
            objectMapper.setSerializerFactory(objectMapper.getSerializerFactory().withSerializerModifier(modifier));
          });
    };
  }

}